// Reads and checks the environment. This is the only module that reads process.env
// (07-tech-foundation.md §11.2, rule 4).
//
// Rules (05-commerce-architecture.md §12):
// - Reading never throws. An unset or invalid value fails closed: the store reads as
//   closed and `problems` names the variable for the admin health page.
// - `problems` holds names and short reasons only, never values.
// - Secret values are wrapped in Secret, which prints "[redacted]" everywhere.
// - Nothing here runs on import.

import { Secret } from '../lib/secret.js';
import { addressOf, isEmailAddress, normalizeAccessCode } from '../lib/text.js';
import { parseInstantWithOffset } from '../lib/time.js';

/** Variables whose values must never appear in a log line or a response. */
export const SECRET_NAMES = [
  'DATABASE_URL',
  'TEST_DATABASE_URL',
  'ORDER_TOKEN_SECRET',
  'CALLBACK_SECRET',
  'ADMIN_TOKEN',
  'CRON_SECRET',
  'EMAIL_API_KEY',
  'LEANX_AUTH_TOKEN',
  'LEANX_HASH_KEY',
  'LIVE_CHECK_CODE',
  'EARLY_ACCESS_CODE',
  'VERCEL_AUTOMATION_BYPASS_SECRET',
  'IOS_TESTERS_SECRET',
];

const MIN_SECRET_LENGTH = 32; // ORDER_TOKEN_SECRET, CALLBACK_SECRET, ADMIN_TOKEN: 32 random bytes or more (05 §11.5, §12)
const MIN_CRON_SECRET_LENGTH = 16;
const EARLY_ACCESS_CODE_RE = /^[A-Z0-9]{6,32}$/; // ruling C30, after normalizeAccessCode
// An Apps Script web app's address (iPhone tester sign-ups): script.google.com/macros/s/<id>/exec, or on Google
// Workspace /a/macros/<domain>/s/<id>/exec.
const APPS_SCRIPT_WEB_APP = /^https:\/\/script\.google\.com\/(?:a\/macros\/[\w.-]+|macros)\/s\/[\w-]+\/exec$/;

/**
 * @param {Record<string, string|undefined>} [source] process.env, or a plain object in tests
 */
export function readEnv(source = process.env) {
  const get = (name) => {
    const value = source?.[name];
    return typeof value === 'string' ? value.trim() : '';
  };
  const problems = [];
  const problem = (name, issue) => problems.push({ name, issue });

  // Where we run. Vercel sets VERCEL=1 and VERCEL_ENV on every deployment.
  const onVercel = get('VERCEL') !== '';
  const vercelEnv = get('VERCEL_ENV');
  const deployment = vercelEnv === 'production' ? 'production' : vercelEnv === 'preview' ? 'preview' : 'development';
  const nodeEnv = get('NODE_ENV');
  const isProduction = deployment === 'production';
  // Local-only features refuse to run on Vercel or with NODE_ENV=production (05 §10.3, §11.2, §12).
  const localOnly = !onVercel && vercelEnv === '' && nodeEnv !== 'production';

  // C1: one switch. The payment environment is derived, not set.
  const modeRaw = get('COMMERCE_MODE');
  let commerceMode = 'closed';
  if (modeRaw === 'open') commerceMode = 'open';
  else if (modeRaw !== '' && modeRaw !== 'closed') problem('COMMERCE_MODE', 'invalid');

  const providerRaw = get('PAYMENT_PROVIDER');
  let paymentProvider = null;
  if (providerRaw === 'manual' || providerRaw === 'leanx') paymentProvider = providerRaw;
  else if (providerRaw !== '') problem('PAYMENT_PROVIDER', 'invalid');

  const siteUrl = parseSiteUrl(get('SITE_URL'), { allowHttpLocal: !isProduction, problem });

  // Storage (05 §10.1): postgres unless file is chosen; file is local only.
  const storageRaw = get('STORE_STORAGE');
  let storageKind = 'postgres';
  if (storageRaw === 'file') storageKind = 'file';
  else if (storageRaw !== '' && storageRaw !== 'postgres') problem('STORE_STORAGE', 'invalid');
  if (storageKind === 'file' && !localOnly) problem('STORE_STORAGE', 'file_is_local_only');
  const dbUrl = (name) => {
    const raw = get(name);
    if (!raw) return null;
    if (/^postgres(ql)?:\/\//.test(raw)) return new Secret(raw);
    problem(name, 'invalid');
    return null;
  };
  const databaseUrl = dbUrl('DATABASE_URL');
  const testDatabaseUrl = dbUrl('TEST_DATABASE_URL');

  const secret = (name, min) => {
    const value = get(name);
    if (!value) return null;
    if (value.length < min) {
      problem(name, 'too_short');
      return null;
    }
    return new Secret(value);
  };

  const emailProviderRaw = get('EMAIL_PROVIDER');
  let emailProvider = null;
  if (emailProviderRaw === 'resend') emailProvider = 'resend';
  else if (emailProviderRaw === 'log') {
    if (localOnly) emailProvider = 'log';
    else problem('EMAIL_PROVIDER', 'log_is_local_only');
  } else if (emailProviderRaw !== '') problem('EMAIL_PROVIDER', 'invalid');

  const emailFromRaw = get('EMAIL_FROM');
  let emailFrom = null;
  if (emailFromRaw) {
    if (isEmailAddress(addressOf(emailFromRaw)) && !/[\r\n]/.test(emailFromRaw)) emailFrom = emailFromRaw;
    else problem('EMAIL_FROM', 'invalid');
  }

  const leanxEnvRaw = get('LEANX_ENV');
  let leanxEnv = 'sandbox';
  if (leanxEnvRaw === 'live') leanxEnv = 'live';
  else if (leanxEnvRaw !== '' && leanxEnvRaw !== 'sandbox') problem('LEANX_ENV', 'invalid');

  const encodingRaw = get('LEANX_HASH_KEY_ENCODING');
  let hashKeyEncoding = 'text';
  if (['text', 'hex', 'base64'].includes(encodingRaw)) hashKeyEncoding = encodingRaw;
  else if (encodingRaw !== '') problem('LEANX_HASH_KEY_ENCODING', 'invalid');

  const hostsRaw = get('LEANX_PAYMENT_HOSTS');
  let paymentHosts = null;
  if (hostsRaw) {
    const hosts = hostsRaw.split(',').map((h) => h.trim().toLowerCase()).filter(Boolean);
    if (hosts.length && hosts.every((h) => /^[a-z0-9]([a-z0-9-]*[a-z0-9])?(\.[a-z0-9]([a-z0-9-]*[a-z0-9])?)+$/.test(h))) paymentHosts = hosts;
    else problem('LEANX_PAYMENT_HOSTS', 'invalid');
  }

  const customerFieldsRaw = get('LEANX_CUSTOMER_FIELDS');
  let customerFields = 'full';
  if (customerFieldsRaw === 'minimal') customerFields = 'minimal';
  else if (customerFieldsRaw !== '' && customerFieldsRaw !== 'full') problem('LEANX_CUSTOMER_FIELDS', 'invalid');

  const liveCheckRaw = get('LIVE_CHECK_CODE');
  let liveCheckCode = null;
  if (liveCheckRaw) {
    if (/^[\x21-\x7e]{12,64}$/.test(liveCheckRaw)) liveCheckCode = new Secret(liveCheckRaw);
    else problem('LIVE_CHECK_CODE', 'invalid');
  }

  // Ruling C30: the BYKI Community's shared code, kept in its normal form (upper case, no spaces or
  // hyphens), because codes are compared that way. Unset or invalid turns early access off; it never
  // closes the store.
  const earlyAccessRaw = get('EARLY_ACCESS_CODE');
  let earlyAccessCode = null;
  if (earlyAccessRaw) {
    const normal = normalizeAccessCode(earlyAccessRaw);
    if (EARLY_ACCESS_CODE_RE.test(normal)) earlyAccessCode = new Secret(normal);
    else problem('EARLY_ACCESS_CODE', 'invalid');
  }

  // The two codes must differ: the early access code is shared in a group, the live check's stays
  // the owner's. When they match ignoring case, spaces and hyphens, the shared code could buy the
  // live-check product, so the live check is off and health names the problem. Early access is
  // not affected.
  if (liveCheckCode && earlyAccessCode && normalizeAccessCode(liveCheckCode.reveal()) === earlyAccessCode.reveal()) {
    problem('LIVE_CHECK_CODE', 'same_as_early_access');
    liveCheckCode = null;
  }

  // iPhone tester sign-ups (the owner, 1 January 2027, item 11; server/testers/ios.js): the Apps Script web app in the
  // owner's Google Sheet and the secret its setup made. Either unset or invalid turns sign-ups off (503
  // not_configured); it never touches the store.
  const testersUrlRaw = get('IOS_TESTERS_URL');
  let iosTestersUrl = null;
  if (testersUrlRaw) {
    if (APPS_SCRIPT_WEB_APP.test(testersUrlRaw)) iosTestersUrl = testersUrlRaw;
    else problem('IOS_TESTERS_URL', 'invalid');
  }

  // A fixed clock and a config override exist for local testing only (05 §12).
  let fakeNow = null;
  const fakeNowRaw = get('COMMERCE_FAKE_NOW');
  if (fakeNowRaw) {
    if (!localOnly) problem('COMMERCE_FAKE_NOW', 'local_only');
    else {
      fakeNow = parseInstantWithOffset(fakeNowRaw);
      if (fakeNow == null) problem('COMMERCE_FAKE_NOW', 'invalid');
    }
  }
  let commerceConfigPath = null;
  const configPathRaw = get('COMMERCE_CONFIG_PATH');
  if (configPathRaw) {
    if (!localOnly) problem('COMMERCE_CONFIG_PATH', 'local_only');
    else commerceConfigPath = configPathRaw;
  }

  const env = {
    deployment,
    isProduction,
    onVercel,
    nodeEnv,
    localOnly,
    paymentEnv: isProduction ? 'live' : 'test',
    commerceMode,
    salesApproved: get('SALES_APPROVED') === 'yes',
    paymentProvider,
    siteUrl,
    vercelUrl: hostOnly(get('VERCEL_URL')),
    vercelBranchUrl: hostOnly(get('VERCEL_BRANCH_URL')),
    storage: {
      kind: storageKind,
      databaseUrl,
      testDatabaseUrl,
      filePath: get('STORE_FILE_PATH') || null,
    },
    secrets: {
      orderToken: secret('ORDER_TOKEN_SECRET', MIN_SECRET_LENGTH),
      callback: secret('CALLBACK_SECRET', MIN_SECRET_LENGTH),
      admin: secret('ADMIN_TOKEN', MIN_SECRET_LENGTH),
      cron: secret('CRON_SECRET', MIN_CRON_SECRET_LENGTH),
      bypass: secret('VERCEL_AUTOMATION_BYPASS_SECRET', 1),
    },
    email: {
      provider: emailProvider,
      apiKey: secret('EMAIL_API_KEY', 1),
      from: emailFrom,
      replyTo: emailList(get('EMAIL_REPLY_TO'), 'EMAIL_REPLY_TO', problem)[0] ?? null,
      ownerEmails: emailList(get('OWNER_EMAIL'), 'OWNER_EMAIL', problem),
      fulfilmentEmails: emailList(get('FULFILMENT_EMAIL'), 'FULFILMENT_EMAIL', problem),
      digestAttachCsv: get('DIGEST_ATTACH_CSV') !== 'no',
    },
    leanx: {
      env: leanxEnv,
      liveAllowed: get('LEANX_LIVE_ALLOWED') === 'yes',
      authToken: secret('LEANX_AUTH_TOKEN', 1),
      hashKey: secret('LEANX_HASH_KEY', 1),
      hashKeyEncoding,
      uuid: get('LEANX_UUID') || null,
      merchantId: get('LEANX_MERCHANT_ID') || null,
      collectionUuid: get('LEANX_COLLECTION_UUID') || null,
      signRequests: get('LEANX_SIGN_REQUESTS') === 'yes',
      paymentHosts,
      customerFields,
    },
    manual: {
      accountName: get('MANUAL_ACCOUNT_NAME') || null,
      bankName: get('MANUAL_BANK_NAME') || null,
      accountNo: get('MANUAL_ACCOUNT_NO') || null,
      duitnowId: get('MANUAL_DUITNOW_ID') || null,
    },
    liveCheckCode,
    earlyAccessCode,
    iosTesters: {
      url: iosTestersUrl,
      secret: secret('IOS_TESTERS_SECRET', MIN_SECRET_LENGTH),
    },
    fakeNow,
    commerceConfigPath,
    problems,
  };

  // Values to scrub from every log line, as a second guard behind Secret: each secret from 8
  // characters (a shorter value would also blank out ordinary text), and a valid early access
  // code at any length it may have (6 or more), as set and in its normal form.
  const earlyAccessForms = earlyAccessCode ? [earlyAccessRaw, earlyAccessCode.reveal()] : [];
  Object.defineProperty(env, 'secretValues', {
    enumerable: false,
    value: [...SECRET_NAMES.map((name) => get(name)).filter((v) => v.length >= 8), ...earlyAccessForms]
      .filter((v, i, all) => v.length > 0 && all.indexOf(v) === i),
  });
  return Object.freeze(env);
}

function parseSiteUrl(raw, { allowHttpLocal, problem }) {
  if (!raw) return null;
  let url;
  try {
    url = new URL(raw);
  } catch {
    problem('SITE_URL', 'invalid');
    return null;
  }
  const local = url.hostname === 'localhost' || url.hostname === '127.0.0.1';
  const schemeOk = url.protocol === 'https:' || (allowHttpLocal && local && url.protocol === 'http:');
  if (!schemeOk || (url.pathname !== '/' && url.pathname !== '') || url.search || url.hash || url.username || url.password) {
    problem('SITE_URL', 'invalid');
    return null;
  }
  return url.origin;
}

function hostOnly(value) {
  if (!value) return null;
  const host = value.replace(/^https?:\/\//, '').replace(/\/.*$/, '');
  return /^[A-Za-z0-9.-]+(:\d+)?$/.test(host) ? host : null;
}

function emailList(raw, name, problem) {
  if (!raw) return [];
  const list = raw.split(',').map((s) => s.trim()).filter(Boolean);
  if (list.length > 5 || !list.every(isEmailAddress)) {
    problem(name, 'invalid');
    return [];
  }
  return list;
}
