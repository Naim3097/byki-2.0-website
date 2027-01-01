// The analytics allow-list (03 §7.2, 04 §12, 07 §12): each event, its parameters and their allowed
// values. track() drops anything not listed here, so personal data cannot slip in through a new call.
// Never sent (03 §7.3): names, emails, phone numbers, addresses, postcodes, order tokens and public ids,
// typed text, precise location.

export const placements = [
  'header', 'menu', 'hero', 'footer', 'buy_module', 'bottom_bar',
  'checker_verdict', 'demo_end', 'guide_start', 'support_contact', 'warranty_claim', 'app_head',
];

const demoSteps = ['connect', 'detect', 'check', 'results', 'understand', 'next'];
const demoActions = [
  'open_row', 'open_code', 'car_state', 'compare', 'problem', 'stop', 'pause', 'skip',
  'clear_sheet', 'clear_confirm', 'ask', 'message', 'copy', 'check_again',
];
const langs = ['en', 'ms'];

// A parameter is an array of allowed values, or one of these kinds.
const kinds = {
  number: (v) => typeof v === 'number' && Number.isFinite(v),
  code: (v) => typeof v === 'string' && /^[a-z0-9_-]{1,40}$/.test(v),
  routeId: (v) => typeof v === 'string' && /^[a-z0-9-]{1,40}$/.test(v),
  name: (v) => typeof v === 'string' && /^[A-Za-z0-9][A-Za-z0-9 .-]{0,39}$/.test(v),
  orderNumber: (v) => typeof v === 'string' && /^[A-Z0-9-]{1,32}$/.test(v),
  faultCode: (v) => typeof v === 'string' && /^[PBCU][0-9A-F]{4}$/.test(v),
  location: (v) => typeof v === 'string' && /^https?:\/\//.test(v),
};

export const events = {
  page_view: { language: langs, page: 'routeId', page_location: 'location' },
  view_item: { item_id: ['byki-obd'], price: 'number', currency: ['MYR'] },
  begin_checkout: { value: 'number', currency: ['MYR'] },
  add_shipping_info: { zone: ['west', 'east'] },
  checkout_redirect: { value: 'number', method: 'code' },
  purchase: { transaction_id: 'orderNumber', value: 'number', currency: ['MYR'] },
  payment_failed: { reason: 'code' },
  payment_pending: { reason: 'code' },
  waitlist_join: { language: langs },
  whatsapp_click: { placement: placements },
  play_store_click: { placement: placements },
  demo_start: { step: demoSteps, scenario: 'code' },
  demo_step: { step: demoSteps, scenario: 'code', via: ['phone', 'next', 'back', 'list', 'restart'] },
  demo_complete: { step: ['next'], scenario: 'code' },
  demo_exit: { step: demoSteps, scenario: 'code', via: ['compatibility', 'buy', 'guide', 'decoder', 'leave'] },
  demo_action: { action: demoActions, step: demoSteps, scenario: 'code', code: ['P0171', 'P0300'] },
  decoder_use: { kind: ['standard', 'maker', 'invalid'] },
  language_switch: { from: langs, to: langs, page: 'routeId' },
  // The checker's verdicts: ask_first replaced not_tested on 1 January 2027 ("Check with us first", the owner's
  // compatibility file); not_tested stays allowed so older reports keep their value.
  compatibility_check: { verdict: ['tested', 'expected', 'ask_first', 'not_tested', 'not_supported'], make: 'name', fuel: 'code' },
  select_content: { content_type: ['fault_code'], item_id: 'faultCode' },
  contact_click: { method: ['email', 'phone', 'whatsapp'], placement: placements },
  // Ruling C30 (request commerce-ui-001): the early access code was accepted. The language only, never the code.
  early_access_unlock: { language: langs },
  // Ruling C29 (request community-002): the WhatsApp group link on /community was followed.
  community_join: { language: langs },
};

/** page_location keeps the origin, the path and utm_* only (03 §7.2). */
export function cleanLocation(href) {
  try {
    const u = new URL(href);
    const keep = new URLSearchParams();
    for (const [k, v] of u.searchParams) if (k.startsWith('utm_')) keep.append(k, v);
    const q = keep.toString();
    return `${u.origin}${u.pathname}${q ? `?${q}` : ''}`;
  } catch {
    return null;
  }
}

/**
 * Returns { event, params, dropped } with only allowed parameters, or null for an unknown event.
 * `dropped` lists what was removed, for the development log.
 */
export function sanitize(event, params = {}) {
  const spec = events[event];
  if (!spec) return null;
  const out = {};
  const dropped = [];
  for (const [key, value] of Object.entries(params ?? {})) {
    const rule = spec[key];
    let v = value;
    if (rule === 'location') v = typeof value === 'string' ? cleanLocation(value) : null;
    const ok = Array.isArray(rule) ? rule.includes(v) : Boolean(rule && kinds[rule]?.(v));
    if (ok) out[key] = v; else dropped.push(key);
  }
  return { event, params: out, dropped };
}
