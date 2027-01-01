// POST /api/ios-testers (server/testers/ios.js; the owner, 1 January 2027, item 11): the checks, the same-site rule,
// the configuration gate, and that the answer is 200 only when the Apps Script web app says the row is in the sheet.
// Google is a fake here: the web app's answers are tools/tester-sheet.test.mjs's business.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import { readEnv } from '../config/env.js';
import { silentLogger } from '../lib/log.js';
import { parseTester, checkSameSite, createLimiter, saveIosTester, TIMEOUT_MS } from '../testers/ios.js';
import { makeApp, ORIGIN } from './helpers/setup.js';

const URL_OK = 'https://script.google.com/macros/s/AKfycbTESTtesterDeploymentId_123-abc/exec';
const SECRET = crypto.randomBytes(32).toString('hex');
const GOOD = { name: 'Aisyah binti Ali', email: 'Aisyah@Example.com', phone: '012-345 6789', lang: 'ms' };

/** A fake fetch that records each call and answers with `reply(call)`: a value to send as JSON, a Response, or an Error to throw. */
function fakeFetch(reply) {
  const calls = [];
  const fn = async (url, init) => {
    const call = { url, init, body: JSON.parse(init.body) };
    calls.push(call);
    const r = typeof reply === 'function' ? reply(call) : reply;
    if (r instanceof Error) throw r;
    if (r instanceof Response) return r;
    return new Response(JSON.stringify(r), { status: 200, headers: { 'content-type': 'application/json' } });
  };
  fn.calls = calls;
  return fn;
}

const ctxWith = (env = {}) => ({
  env: readEnv({ IOS_TESTERS_URL: URL_OK, IOS_TESTERS_SECRET: SECRET, ...env }),
  log: silentLogger,
});

test('env: the web app address and the secret, checked; the secret is redacted and scrubbed', () => {
  const env = readEnv({ IOS_TESTERS_URL: URL_OK, IOS_TESTERS_SECRET: SECRET });
  assert.equal(env.iosTesters.url, URL_OK);
  assert.equal(env.iosTesters.secret.reveal(), SECRET);
  assert.equal(String(env.iosTesters.secret), '[redacted]');
  assert.ok(env.secretValues.includes(SECRET));
  assert.deepEqual(env.problems, []);
  const ws = readEnv({ IOS_TESTERS_URL: 'https://script.google.com/a/macros/byki.example/s/AKfy-cb_1/exec' });
  assert.equal(ws.iosTesters.url, 'https://script.google.com/a/macros/byki.example/s/AKfy-cb_1/exec');
  for (const bad of ['http://script.google.com/macros/s/x/exec', 'https://script.google.com/macros/s/x/dev',
    'https://evil.example/macros/s/x/exec', 'https://script.google.com.evil.example/macros/s/x/exec']) {
    const e = readEnv({ IOS_TESTERS_URL: bad, IOS_TESTERS_SECRET: 'short' });
    assert.equal(e.iosTesters.url, null, bad);
    assert.equal(e.iosTesters.secret, null);
    assert.deepEqual(e.problems.map((p) => p.name).sort(), ['IOS_TESTERS_SECRET', 'IOS_TESTERS_URL']);
  }
  const none = readEnv({});
  assert.deepEqual(none.iosTesters, { url: null, secret: null });
  assert.deepEqual(none.problems, []);
});

test('parseTester: cleaned values, or the first wrong field in the form order', () => {
  assert.deepEqual(parseTester(GOOD), {
    ok: true, tester: { name: 'Aisyah binti Ali', email: 'aisyah@example.com', phone: '+60123456789', lang: 'ms' },
  });
  assert.equal(parseTester({ ...GOOD, lang: 'fr' }).tester.lang, 'en');
  assert.deepEqual(parseTester({}), { ok: false, field: 'name' });
  assert.deepEqual(parseTester(null), { ok: false, field: 'name' });
  assert.deepEqual(parseTester([GOOD]), { ok: false, field: 'name' });
  assert.deepEqual(parseTester({ ...GOOD, name: 'www.spam.example' }), { ok: false, field: 'name' });
  assert.deepEqual(parseTester({ ...GOOD, name: '12345' }), { ok: false, field: 'name' });
  assert.deepEqual(parseTester({ ...GOOD, name: 'A\u0000li' }), { ok: false, field: 'name' });
  assert.deepEqual(parseTester({ ...GOOD, name: 'x'.repeat(81) }), { ok: false, field: 'name' });
  assert.deepEqual(parseTester({ ...GOOD, email: 'not-an-email' }), { ok: false, field: 'email' });
  assert.deepEqual(parseTester({ ...GOOD, phone: '12345' }), { ok: false, field: 'phone' });
  assert.deepEqual(parseTester({ ...GOOD, phone: '+44 20 7946 0958' }), { ok: false, field: 'phone' });
  assert.equal(parseTester({ ...GOOD, phone: '+60 11-2345 6789' }).tester.phone, '+601123456789');
});

test('saveIosTester: 200 only when the script says added or duplicate; the secret goes to the script only', async () => {
  for (const status of ['added', 'duplicate']) {
    const f = fakeFetch({ ok: true, status });
    const r = await saveIosTester(ctxWith(), GOOD, { fetch: f, limiter: () => true });
    assert.deepEqual(r, { status: 200, body: { ok: true, status } });
    assert.equal(f.calls.length, 1);
    assert.equal(f.calls[0].url, URL_OK);
    assert.equal(f.calls[0].init.method, 'POST');
    assert.equal(f.calls[0].init.redirect, 'follow');
    assert.deepEqual(f.calls[0].body, { secret: SECRET, name: 'Aisyah binti Ali', email: 'aisyah@example.com', phone: '+60123456789', lang: 'ms' });
    assert.ok(!JSON.stringify(r).includes(SECRET));
  }
});

test('saveIosTester: every other answer is an error, never a success', async () => {
  const cases = [
    [{ ok: false, error: 'busy' }, 503, 'busy'],
    [{ ok: false, error: 'unauthorized' }, 502, 'save_failed'],
    [{ ok: false, error: 'save_failed' }, 502, 'save_failed'],
    [{ ok: true, status: 'maybe' }, 502, 'save_failed'],
    [{ ok: 'true', status: 'added' }, 502, 'save_failed'],
    [new Response('<!doctype html><title>Sign in - Google Accounts</title>', { status: 200 }), 502, 'save_failed'],
    [new Response('Script function not found: doPost', { status: 200 }), 502, 'save_failed'],
    [new Response('', { status: 500 }), 502, 'save_failed'],
    [new TypeError('fetch failed'), 502, 'save_failed'],
    [Object.assign(new Error('timed out'), { name: 'TimeoutError' }), 502, 'save_failed'],
  ];
  for (const [answer, status, error] of cases) {
    const r = await saveIosTester(ctxWith(), GOOD, { fetch: fakeFetch(answer), limiter: () => true });
    assert.deepEqual(r, { status, body: { error } }, JSON.stringify(String(answer?.message ?? answer?.error ?? answer)));
  }
  assert.equal(TIMEOUT_MS, 15_000); // under vercel.json maxDuration (20 s)
});

test('saveIosTester: nothing is sent while it is not configured, or when the sign-up is wrong', async () => {
  const f = fakeFetch({ ok: true, status: 'added' });
  assert.deepEqual(await saveIosTester(ctxWith({ IOS_TESTERS_URL: '' }), GOOD, { fetch: f, limiter: () => true }), { status: 503, body: { error: 'not_configured' } });
  assert.deepEqual(await saveIosTester(ctxWith({ IOS_TESTERS_SECRET: '' }), GOOD, { fetch: f, limiter: () => true }), { status: 503, body: { error: 'not_configured' } });
  assert.deepEqual(await saveIosTester(ctxWith(), { ...GOOD, email: 'x' }, { fetch: f, limiter: () => true }), { status: 400, body: { error: 'invalid', field: 'email' } });
  assert.equal(f.calls.length, 0);
});

test('createLimiter: at most max sign-ups per address per window', () => {
  const allow = createLimiter({ max: 2, windowMs: 1000 });
  assert.equal(allow('10.0.0.1', 0), true);
  assert.equal(allow('10.0.0.1', 10), true);
  assert.equal(allow('10.0.0.1', 20), false);
  assert.equal(allow('10.0.0.2', 20), true);
  assert.equal(allow('10.0.0.1', 1000), true);
  assert.equal(allow(null, 0), true);
});

test('checkSameSite: SITE_URL, or the host the request came to; never another site', () => {
  const env = readEnv({ VERCEL: '1', VERCEL_ENV: 'production' });
  const req = (origin, extra = {}) => new Request('https://www.byki.example/api?path=ios-testers', {
    method: 'POST', headers: { ...(origin ? { origin } : {}), ...extra },
  });
  assert.doesNotThrow(() => checkSameSite(req('https://www.byki.example'), env));
  assert.doesNotThrow(() => checkSameSite(req('https://www.byki.example', { 'sec-fetch-site': 'same-origin' }), env));
  for (const bad of [req(null), req('https://evil.example'), req('https://www.byki.example.evil.example'), req('http://www.byki.example:8080'),
    req('https://www.byki.example', { 'sec-fetch-site': 'cross-site' }), req('null')]) {
    assert.throws(() => checkSameSite(bad, env), (e) => e.status === 403 && e.code === 'origin');
  }
  const withSite = readEnv({ VERCEL: '1', VERCEL_ENV: 'production', SITE_URL: 'https://byki.example' });
  assert.doesNotThrow(() => checkSameSite(new Request('https://internal.vercel.example/api', { method: 'POST', headers: { origin: 'https://byki.example' } }), withSite));
});

test('the route: POST /api/ios-testers through the router (origin, JSON, size, 405, the answer)', async (tt) => {
  const t = await makeApp({ env: { IOS_TESTERS_URL: URL_OK, IOS_TESTERS_SECRET: SECRET } });
  tt.after(t.cleanup);
  const real = globalThis.fetch;
  const f = fakeFetch({ ok: true, status: 'added' });
  globalThis.fetch = f;
  tt.after(() => { globalThis.fetch = real; });

  const ok = await t.call('POST', '/api/ios-testers', { body: GOOD });
  assert.equal(ok.status, 200);
  assert.deepEqual(ok.json, { ok: true, status: 'added' });
  assert.equal(ok.headers.get('cache-control'), 'no-store');
  assert.deepEqual((await t.call('POST', '/api?path=ios-testers', { body: GOOD })).json, { ok: true, status: 'added' });

  assert.equal((await t.call('POST', '/api/ios-testers', { body: GOOD, origin: 'https://evil.example' })).status, 403);
  assert.equal((await t.call('POST', '/api/ios-testers', { body: GOOD, origin: null })).status, 403);
  assert.equal((await t.call('POST', '/api/ios-testers', { raw: 'name=x', headers: { 'content-type': 'application/x-www-form-urlencoded' } })).status, 415);
  assert.equal((await t.call('POST', '/api/ios-testers', { raw: '{not json' })).status, 400);
  assert.equal((await t.call('POST', '/api/ios-testers', { body: { ...GOOD, name: 'x'.repeat(2000) } })).status, 413);
  const bad = await t.call('POST', '/api/ios-testers', { body: { ...GOOD, phone: '999' } });
  assert.equal(bad.status, 400);
  assert.deepEqual(bad.json, { error: 'invalid', field: 'phone' });
  const get = await t.call('GET', '/api/ios-testers');
  assert.equal(get.status, 405);
  assert.equal(get.headers.get('allow'), 'POST');
  assert.equal(f.calls.length, 2, 'only the two good sign-ups reached the script');

  const off = await makeApp({ env: {} });
  tt.after(off.cleanup);
  assert.deepEqual((await off.call('POST', '/api/ios-testers', { body: GOOD, origin: ORIGIN })).json, { error: 'not_configured' });
  assert.equal(f.calls.length, 2);
});
