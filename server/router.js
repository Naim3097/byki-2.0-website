// The API router (05-commerce-architecture.md §9.1). One Vercel function, api/index.js,
// hands every /api request here. Every response is JSON with Cache-Control: no-store,
// except /api/store and the CSV export; every response carries X-Request-Id; no CORS
// headers are ever sent. One log line per request: request id, route pattern, status,
// duration and the order number when known. Never a query string, body or header value.
//
// Nothing happens on import: the app is built on the first request.

import { createApp } from './app.js';
import { HttpError, StoreUnavailable } from './lib/errors.js';
import { describeError, createLogger } from './lib/log.js';
import {
  json, errorResponse, newRequestId, readBody, parseJson, requireJson, clientIp, deviceClass, methodNotAllowed,
} from './http.js';
import { checkOrigin } from './commerce/origin.js';
import { storefront } from './commerce/store-state.js';
import { storeBody, orderStatusBody } from './commerce/view.js';
import { placeOrder, loadByToken, readOrder, retryOrder, cancelByBuyer, expireIfDue, expireDue, hashedIp } from './commerce/orders.js';
import { unlockEarlyAccess } from './commerce/early-access.js';
import { consume, LIMITS } from './commerce/ratelimit.js';
import { isUuidV4, PUBLIC_ID_RE } from './commerce/tokens.js';
import { leanxCallback } from './commerce/callback.js';
import { requireAdmin } from './admin/auth.js';
import { listOrders, orderDetail, orderAction } from './admin/orders.js';
import { getStore, postStore } from './admin/store.js';
import { health } from './admin/health.js';
import { exportCsv } from './admin/export.js';
import { runChecks } from './admin/checks.js';
import { packingSlips } from './admin/slips.js';
import { summary } from './admin/summary.js';
import { requireCron, reconcile, daily } from './cron/jobs.js';
import { checkSameSite, saveIosTester } from './testers/ios.js';

const STORE_CACHE = 'public, max-age=0, s-maxage=15, stale-while-revalidate=15';
const ORDER_BODY_MAX = 8 * 1024;
const SMALL_BODY_MAX = 1024;

/** The route path: the URL path, or for a rewrite to /api, the `path` query parameter(s). */
export function routePath(url) {
  let p = url.pathname;
  if (['/api', '/api/', '/api/index', '/api/index.js'].includes(p)) {
    const parts = url.searchParams.getAll('path').flatMap((s) => s.split('/')).filter(Boolean);
    p = parts.length ? `/api/${parts.join('/')}` : '/api';
  }
  return p.length > 1 ? p.replace(/\/+$/, '') : p;
}

function idempotencyKey(request) {
  const key = request.headers.get('idempotency-key');
  if (!isUuidV4(key)) throw new HttpError(400, 'invalid', { fields: { 'Idempotency-Key': 'required' } });
  return key.toLowerCase();
}

async function jsonBody(request, max) {
  requireJson(request);
  const text = await readBody(request, max);
  return text.trim() ? parseJson(text) : {};
}

// ---- Buyer routes ------------------------------------------------------------------

async function getStoreRoute(ctx, request, url) {
  const locale = url.searchParams.get('locale') === 'ms' ? 'ms' : 'en';
  let sf = await storefront(ctx);
  if (sf.state === 'all_reserved') {
    // Free reservations whose time has passed, so a full store does not wait for cron.
    await expireDue(ctx, { limit: 3, checkProvider: false }).catch(() => {});
    sf = await storefront(ctx);
  }
  return json(200, storeBody(ctx, sf, locale), { 'cache-control': STORE_CACHE });
}

async function postOrders(ctx, request) {
  checkOrigin(request, ctx.env, { required: true });
  const body = await jsonBody(request, ORDER_BODY_MAX);
  const key = idempotencyKey(request);
  const r = await placeOrder(ctx, {
    body, idempotencyKey: key, ip: clientIp(request), deviceClass: deviceClass(request.headers.get('user-agent')),
  });
  return json(r.status, r.body);
}

// Ruling C30: the same checks as POST /api/orders (Origin, JSON, body size); every answer no-store.
async function postEarlyAccess(ctx, request) {
  checkOrigin(request, ctx.env, { required: true });
  const body = await jsonBody(request, SMALL_BODY_MAX);
  const r = await unlockEarlyAccess(ctx, { body, ipKey: hashedIp(ctx.env, clientIp(request)) });
  return json(r.status, r.body);
}

// iPhone tester sign-ups (the owner, 1 January 2027, item 11): from a page of this site, JSON, a small body; the
// answer is 200 only once the owner's Google Sheet has the row (server/testers/ios.js).
async function postIosTesters(ctx, request) {
  checkSameSite(request, ctx.env);
  const body = await jsonBody(request, SMALL_BODY_MAX);
  const r = await saveIosTester(ctx, body, { ip: clientIp(request) });
  return json(r.status, r.body);
}

function orderToken(request, url) {
  // The status page sends the token in X-Order-Token (05 §7.3); ?t= is accepted as a fallback.
  return request.headers.get('x-order-token') ?? url.searchParams.get('t');
}

async function getOrder(ctx, request, url, [publicId]) {
  if (!PUBLIC_ID_RE.test(publicId)) throw new HttpError(404, 'not_found');
  await consume(ctx.store(), `status:ip:${hashedIp(ctx.env, clientIp(request))}`, LIMITS.statusIpMinute, ctx.now);
  const view = await loadByToken(ctx, publicId, orderToken(request, url));
  const current = await readOrder(ctx, view);
  return json(200, orderStatusBody(ctx, current));
}

async function postRetry(ctx, request, url, [publicId]) {
  checkOrigin(request, ctx.env, { required: true });
  await jsonBody(request, SMALL_BODY_MAX);
  const key = idempotencyKey(request);
  const view = await loadByToken(ctx, publicId, orderToken(request, url));
  await consume(ctx.store(), `order-actions:${view.publicId}`, LIMITS.orderActionsHour, ctx.now);
  const current = await expireIfDue(ctx, view);
  const r = await retryOrder(ctx, current, key);
  return json(r.status, r.body);
}

async function postCancel(ctx, request, url, [publicId]) {
  checkOrigin(request, ctx.env, { required: true });
  await jsonBody(request, SMALL_BODY_MAX);
  const view = await loadByToken(ctx, publicId, orderToken(request, url));
  await consume(ctx.store(), `order-actions:${view.publicId}`, LIMITS.orderActionsHour, ctx.now);
  const current = await expireIfDue(ctx, view);
  const after = await cancelByBuyer(ctx, current);
  return json(200, orderStatusBody(ctx, after));
}

async function postCallback(ctx, request, url) {
  return json(200, await leanxCallback(ctx, request, url));
}

// ---- Cron routes -------------------------------------------------------------------

async function cronReconcile(ctx, request) {
  requireCron(ctx, request);
  return json(200, await reconcile(ctx));
}

async function cronDaily(ctx, request) {
  requireCron(ctx, request);
  return json(200, await daily(ctx));
}

// ---- Admin routes ------------------------------------------------------------------

async function adminList(ctx, request, url) {
  await requireAdmin(ctx, request);
  return json(200, await listOrders(ctx, url));
}

async function adminOrder(ctx, request, url, [orderNo]) {
  await requireAdmin(ctx, request);
  return json(200, await orderDetail(ctx, decodeURIComponent(orderNo)));
}

async function adminAction(ctx, request, url, [orderNo, action]) {
  const auth = await requireAdmin(ctx, request, { write: true });
  const body = await jsonBody(request, ORDER_BODY_MAX);
  return json(200, await orderAction(ctx, decodeURIComponent(orderNo), action, body, auth));
}

async function adminExport(ctx, request, url) {
  await requireAdmin(ctx, request);
  return exportCsv(ctx, url);
}

async function adminStoreGet(ctx, request) {
  await requireAdmin(ctx, request);
  return json(200, await getStore(ctx));
}

async function adminStorePost(ctx, request) {
  const auth = await requireAdmin(ctx, request, { write: true });
  const body = await jsonBody(request, SMALL_BODY_MAX);
  return json(200, await postStore(ctx, body, auth));
}

async function adminHealth(ctx, request, url) {
  await requireAdmin(ctx, request);
  return json(200, await health(ctx, url));
}

// The payment checks from the admin page (plan build P0-B): a write, so Origin and X-Action-Id as for the Store.
async function adminRunChecks(ctx, request) {
  const auth = await requireAdmin(ctx, request, { write: true });
  await jsonBody(request, SMALL_BODY_MAX);
  return json(200, await runChecks(ctx, auth));
}

async function adminSlips(ctx, request, url) {
  await requireAdmin(ctx, request);
  return json(200, await packingSlips(ctx, url));
}

async function adminSummary(ctx, request) {
  await requireAdmin(ctx, request);
  return json(200, await summary(ctx));
}

// ---- Retired V10 endpoints (07-tech-foundation.md §11.2) -----------------------------

async function gone() {
  return json(410, { error: 'gone' });
}

const ACTIONS = 'mark-paid|mark-shipped|correct-details|cancel|refund|resolve|recheck|resend-email|note';

export const ROUTES = [
  { name: '/api/store', pattern: /^\/api\/store$/, methods: { GET: getStoreRoute } },
  { name: '/api/orders', pattern: /^\/api\/orders$/, methods: { POST: postOrders } },
  { name: '/api/early-access', pattern: /^\/api\/early-access$/, methods: { POST: postEarlyAccess } },
  { name: '/api/ios-testers', pattern: /^\/api\/ios-testers$/, methods: { POST: postIosTesters } },
  { name: '/api/orders/:publicId', pattern: /^\/api\/orders\/([^/]+)$/, methods: { GET: getOrder } },
  { name: '/api/orders/:publicId/retry', pattern: /^\/api\/orders\/([^/]+)\/retry$/, methods: { POST: postRetry } },
  { name: '/api/orders/:publicId/cancel', pattern: /^\/api\/orders\/([^/]+)\/cancel$/, methods: { POST: postCancel } },
  { name: '/api/pay/leanx/callback', pattern: /^\/api\/pay\/leanx\/callback(?:\/[^/]+\/[^/]+)?$/, methods: { POST: postCallback } },
  { name: '/api/cron/reconcile', pattern: /^\/api\/cron\/reconcile$/, methods: { GET: cronReconcile } },
  { name: '/api/cron/daily', pattern: /^\/api\/cron\/daily$/, methods: { GET: cronDaily } },
  { name: '/api/admin/orders', admin: true, pattern: /^\/api\/admin\/orders$/, methods: { GET: adminList } },
  { name: '/api/admin/orders/:orderNo', admin: true, pattern: /^\/api\/admin\/orders\/([^/]+)$/, methods: { GET: adminOrder } },
  { name: '/api/admin/orders/:orderNo/:action', admin: true, pattern: new RegExp(`^\\/api\\/admin\\/orders\\/([^/]+)\\/(${ACTIONS})$`), methods: { POST: adminAction } },
  { name: '/api/admin/export.csv', admin: true, pattern: /^\/api\/admin\/export\.csv$/, methods: { GET: adminExport } },
  { name: '/api/admin/store', admin: true, pattern: /^\/api\/admin\/store$/, methods: { GET: adminStoreGet, POST: adminStorePost } },
  { name: '/api/admin/health', admin: true, pattern: /^\/api\/admin\/health$/, methods: { GET: adminHealth } },
  { name: '/api/admin/run-checks', admin: true, pattern: /^\/api\/admin\/run-checks$/, methods: { POST: adminRunChecks } },
  { name: '/api/admin/slips', admin: true, pattern: /^\/api\/admin\/slips$/, methods: { GET: adminSlips } },
  { name: '/api/admin/summary', admin: true, pattern: /^\/api\/admin\/summary$/, methods: { GET: adminSummary } },
  { name: 'retired', pattern: /^\/api\/(analyze|dtc\/lookup|engine\/meta)$/, any: gone },
];

const UNAVAILABLE_CODES = /^(08|53|57P0)/; // connection, resources, operator intervention (Postgres SQLSTATE)

function isStorageUnavailable(err) {
  if (err instanceof StoreUnavailable) return true;
  if (!err || typeof err !== 'object') return false;
  if (typeof err.code === 'string' && UNAVAILABLE_CODES.test(err.code)) return true;
  const text = `${err.name ?? ''} ${err.message ?? ''} ${err.cause?.code ?? ''}`;
  return /NeonDbError|fetch failed|ECONNREFUSED|ENOTFOUND|ETIMEDOUT|EAI_AGAIN|WebSocket|connection terminated/i.test(text)
    && !(err instanceof HttpError);
}

const fallbackLog = createLogger();

/**
 * @param {Object|Function} [appOrOptions]  an app from createApp(), or options for it
 * @returns {(request: Request) => Promise<Response>}
 */
export function createHandler(appOrOptions) {
  let app = null;
  const getApp = () => {
    app ??= appOrOptions && typeof appOrOptions.context === 'function' ? appOrOptions : createApp(appOrOptions);
    return app;
  };

  return async function handle(request) {
    const started = Date.now();
    const requestId = newRequestId();
    let url;
    try {
      url = new URL(request.url);
    } catch {
      url = new URL('http://invalid/');
    }
    const path = routePath(url);
    let ctx = null;
    let routeName = 'unknown';
    let response;
    try {
      ctx = await getApp().context(request);
      const route = ROUTES.find((r) => r.pattern.test(path));
      if (!route) throw new HttpError(404, 'not_found');
      routeName = route.name;
      if (route.admin && !ctx.env.secrets.admin) throw new HttpError(404, 'not_found');
      const params = route.pattern.exec(path).slice(1);
      const fn = route.any ?? route.methods[request.method];
      if (!fn) throw methodNotAllowed(Object.keys(route.methods).join(', '));
      response = await fn(ctx, request, url, params);
    } catch (err) {
      if (err instanceof HttpError) response = errorResponse(err);
      else if (isStorageUnavailable(err)) {
        (ctx?.log ?? fallbackLog).error({ msg: 'storage_unavailable', requestId, route: routeName, err: describeError(err) });
        response = json(503, { error: 'unavailable' });
      } else {
        (ctx?.log ?? fallbackLog).error({ msg: 'unhandled', requestId, route: routeName, err: describeError(err) });
        response = json(500, { error: 'server', requestId });
      }
    }
    response.headers.set('x-request-id', requestId);
    (ctx?.log ?? fallbackLog).info({
      msg: 'request', requestId, method: request.method, route: routeName, status: response.status,
      ms: Date.now() - started, ...(ctx?.orderNo ? { orderNo: ctx.orderNo } : {}),
    });
    return response;
  };
}

let defaultHandler = null;

/** The handler for api/index.js: one app per serverless instance, built on first use. */
export function handle(request) {
  defaultHandler ??= createHandler();
  return defaultHandler(request);
}
