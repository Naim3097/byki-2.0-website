// iPhone tester sign-ups (the owner, 1 January 2027, item 11). POST /api/ios-testers saves the sign-up from /iphone
// in the owner's Google Sheet, through the Apps Script web app that lives in that sheet
// (integrations/google-sheets/ios-testers.gs, set up as integrations/google-sheets/README.md says). The browser never
// talks to Google and never sees the web app's address or its secret: they are IOS_TESTERS_URL and IOS_TESTERS_SECRET
// (server/config/env.js), and this module adds the secret on the way.
//
// The checks are src/lib/tester.js's, which the form runs first. They are written again here because server code
// imports only its own files (07 §11.2; ruling C3); ios.test.js runs both on the same inputs so they stay the same.
//
// Answers (every one no-store, as every /api answer):
//   200 { ok: true, status: 'added' | 'duplicate' }  only once the script has said the row is in the sheet, or that
//       the sheet already has that email or phone (the owner: "users should never see a success message if the data
//       was not saved")
//   400 { error: 'invalid', field }   field: name | email | phone, the first wrong one in the form's order
//   403 { error: 'origin' }           the request did not come from a page of this site
//   429 { error: 'rate_limited' }     more than 10 sign-ups from one address in 10 minutes (per server instance)
//   503 { error: 'not_configured' }   IOS_TESTERS_URL or IOS_TESTERS_SECRET is missing or invalid
//   503 { error: 'busy' }             the sheet stayed busy for 10 s
//   502 { error: 'save_failed' }      anything else: no answer in 15 s, a secret the script refuses, an answer that is
//                                     not the script's (a Google sign-in page, an error page)
// Log lines name the outcome only, never the name, email or phone.

import { createHash } from 'node:crypto';
import { HttpError } from '../lib/errors.js';
import { originAllowed } from '../commerce/origin.js';

export const LIMITS = Object.freeze({ name: 80, email: 120, phone: 20 });
export const FIELDS = Object.freeze(['name', 'email', 'phone']);
// Under the 20 s Vercel gives api/index.js (vercel.json maxDuration), so a slow sheet still gets this answer and a
// log line instead of Vercel ending the function.
export const TIMEOUT_MS = 15_000;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const LINK = /https?:|www\./i;
const CONTROL = /[\u0000-\u001f\u007f-\u009f]/;

/** The text with its spaces tidied, or null when it is missing, empty, too long or holds a control character. */
function text(value, max) {
  if (typeof value !== 'string') return null;
  const trimmed = value.replace(/\s+/g, ' ').trim();
  return trimmed && trimmed.length <= max && !CONTROL.test(trimmed) ? trimmed : null;
}

function name(value) {
  const n = text(value, LIMITS.name);
  return n && /\p{L}/u.test(n) && !LINK.test(n) ? n : null;
}

function email(value) {
  const e = text(value, LIMITS.email);
  return e && EMAIL.test(e) ? e.toLowerCase() : null;
}

/** A Malaysian number as the sheet keeps it, '+60123456789' (src/lib/order.js phoneDigits). */
function phone(value) {
  if (typeof value !== 'string' || value.length > LIMITS.phone) return null;
  let digits = value.replace(/[\s().-]/g, '');
  if (digits.startsWith('+')) digits = digits.slice(1);
  if (!/^\d+$/.test(digits)) return null;
  if (digits.startsWith('0')) digits = `6${digits}`;
  return /^60\d{8,10}$/.test(digits) ? `+${digits}` : null;
}

/**
 * Checks a sign-up: { ok: true, tester: { name, email, phone, lang } } with the cleaned values, or { ok: false, field }
 * naming the first wrong field in the form's order.
 */
export function parseTester(input) {
  const v = input && typeof input === 'object' && !Array.isArray(input) ? input : {};
  const tester = { name: name(v.name), email: email(v.email), phone: phone(v.phone), lang: v.lang === 'ms' ? 'ms' : 'en' };
  const wrong = FIELDS.find((f) => tester[f] === null);
  return wrong ? { ok: false, field: wrong } : { ok: true, tester };
}

/**
 * The request must come from a page of this site: Sec-Fetch-Site same-origin when the browser sends it, and an
 * Origin that server/commerce/origin.js allows (SITE_URL, the Preview URL, localhost in development) or, where
 * SITE_URL is not set, the host the request came to. A browser always sends the real Origin, so a page on another
 * site never passes either test.
 */
export function checkSameSite(request, env) {
  const site = request.headers.get('sec-fetch-site');
  if (site && site !== 'same-origin') throw new HttpError(403, 'origin');
  const origin = request.headers.get('origin');
  if (!origin) throw new HttpError(403, 'origin');
  if (originAllowed(env, origin)) return;
  let same = false;
  try {
    same = new URL(origin).host === new URL(request.url).host;
  } catch {
    same = false;
  }
  if (!same) throw new HttpError(403, 'origin');
}

/** At most `max` sign-ups from one address per window, counted in this server instance (no database needed). */
export function createLimiter({ max = 10, windowMs = 10 * 60_000 } = {}) {
  const seen = new Map();
  return function allow(ip, now = Date.now()) {
    if (!ip) return true;
    const key = createHash('sha256').update(String(ip)).digest('base64url').slice(0, 22);
    const hit = seen.get(key);
    if (!hit || now - hit.start >= windowMs) {
      if (seen.size >= 10_000) seen.clear();
      seen.set(key, { start: now, count: 1 });
      return true;
    }
    hit.count += 1;
    return hit.count <= max;
  };
}

const defaultLimiter = createLimiter();

/** Sends the sign-up to the web app and reads its answer: the parsed JSON, or null when it is not JSON. */
async function toSheet(fetchImpl, url, secret, tester) {
  // Apps Script answers a POST with a redirect to its result, which fetch follows as a GET, as Google expects.
  const res = await fetchImpl(url, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ secret, ...tester }),
    redirect: 'follow',
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  const body = await res.text();
  try {
    return JSON.parse(body);
  } catch {
    return null;
  }
}

/**
 * @param {Object} ctx        the request context (env, log)
 * @param {*} body            the parsed JSON body
 * @param {Object} [options]
 * @param {string} [options.ip]          the client IP, for the rate limit
 * @param {Function} [options.fetch]     fetch (tests inject a fake)
 * @param {Function} [options.limiter]   createLimiter() result (tests inject their own)
 * @returns {Promise<{ status: number, body: Object }>}
 */
export async function saveIosTester(ctx, body, { ip = null, fetch: fetchImpl = globalThis.fetch, limiter = defaultLimiter } = {}) {
  const parsed = parseTester(body);
  if (!parsed.ok) return { status: 400, body: { error: 'invalid', field: parsed.field } };
  if (!limiter(ip)) return { status: 429, body: { error: 'rate_limited' } };

  const { url, secret } = ctx.env.iosTesters ?? {};
  if (!url || !secret) {
    ctx.log.error({ msg: 'ios_testers_not_configured' });
    return { status: 503, body: { error: 'not_configured' } };
  }

  let answer;
  try {
    answer = await toSheet(fetchImpl, url, secret.reveal(), parsed.tester);
  } catch (err) {
    ctx.log.error({ msg: 'ios_testers_no_answer', reason: err?.name === 'TimeoutError' ? 'timeout' : 'network' });
    return { status: 502, body: { error: 'save_failed' } };
  }
  if (answer?.ok === true && (answer.status === 'added' || answer.status === 'duplicate')) {
    ctx.log.info({ msg: 'ios_testers_saved', status: answer.status });
    return { status: 200, body: { ok: true, status: answer.status } };
  }
  if (answer?.error === 'busy') {
    ctx.log.error({ msg: 'ios_testers_busy' });
    return { status: 503, body: { error: 'busy' } };
  }
  // 'unauthorized': the two secrets differ. Not JSON: the address is not the web app's /exec, or the web app is not
  // shared with "Anyone", so Google answered with a page. Either way nothing was saved.
  const reason = typeof answer?.error === 'string' ? answer.error.slice(0, 40) : 'not_the_script';
  ctx.log.error({ msg: 'ios_testers_save_failed', reason });
  return { status: 502, body: { error: 'save_failed' } };
}
