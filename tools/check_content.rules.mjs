// The content check's rules (07 §6.5), kept apart from the check so writers can read them.
// Sources: 03b §2.5 "Never say" (banned phrases and the context rules), 03b §2.3 (punctuation), 03b §2.4
// (one name per thing: its avoid lists live in src/content/glossary.js, beside the terms, and
// glossaryRules() turns them into rules), 07 §6.5 hard failures 3 and 6 to 8 (dashes, typed facts,
// placeholders, characters).
//
// Matching: phrases are case-insensitive and whole-word unless an entry says caseSensitive. A rule never
// gets looser to let a line through: exceptions go in tools/check_content.allow.mjs, by file and key, with a
// reason (07 §6.5; ruling C3).

const words = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/'/g, "['\u2019]").replace(/\s+/g, '\\s+');

/** A phrase as a whole-word pattern ("AI" never matches "AIR"; "100%" works without a trailing boundary). */
export function phrasePattern(phrase, caseSensitive = false) {
  const start = /^\w/.test(phrase) ? '\\b' : '';
  const end = /\w$/.test(phrase) ? '\\b' : '';
  return new RegExp(`${start}${words(phrase)}${end}`, caseSensitive ? 'u' : 'iu');
}

const why = {
  pocket: 'Retired line (decision 8); it also contradicts "Does BYKI replace a mechanic? No."',
  origin: 'Not true: Trade Descriptions Act s.6(1) (06 C48, C49). Say "We sell the BYKI OBD adapter and make the BYKI app."',
  overclaim: 'Overclaim (kit p5, p20). Say "where your car saw a problem".',
  allCars: 'False: fully electric cars, motorcycles, lorries, buses and cars without OBD2 are not supported. Say "petrol, diesel and hybrid cars that support OBD2".',
  scope: 'BYKI reads the engine and emissions systems only.',
  health: 'The app has no health score (kit p25). Use the four system results.',
  scan: 'Buttons and body copy say "check"; "scan" lives only in the method line (03b §3.2).',
  price: 'Prices are config, never typed (CPA s.12, s.15). Use the dated launch-price wording.',
  cert: 'No certification claim before certification (Trade Descriptions Act s.16).',
  workshops: 'Owner rule: workshops are partners. Say "Know before you go."',
  hype: 'Hype (kit p5). Say what it does.',
  proof: 'Cannot be shown. Use a fact from facts.js.',
  drive: 'Drive Mode has no warnings (D12).',
  reads: 'The adapter accepts ELM327 commands from other apps (06 C39). Say "The BYKI app only reads data".',
  refund: 'Unlawful for faulty goods (08 F4). Use the Returns page wording.',
  iphone: 'The iPhone app exists and is in testing before its App Store release (the owner, 1 January 2027, item 11): say what is true now and point to the tester programme (/iphone); versions and dates only through facts (ruling C37).',
  platforms: 'Platform claims go only through {fact:app.platforms}, never an Android-only line (ruling C37).',
  rivals: 'Owner rule: no competitors, clones or cheap scanners.',
};

/** 03b §2.5, the literal list. en and ms apply to that language; both to either. */
export const banned = {
  en: [
    { phrase: 'Mechanic, in your pocket', why: why.pocket },
    { phrase: 'Designed in Malaysia', why: why.origin },
    { phrase: 'Made in Malaysia', why: why.origin },
    { phrase: 'Malaysian-made', why: why.origin },
    { phrase: 'what is wrong with your car', why: why.overclaim },
    { phrase: "what's wrong with your car", why: why.overclaim },
    { phrase: 'works with all cars', why: why.allCars },
    { phrase: 'every car', why: why.allCars },
    { phrase: 'any car', why: why.allCars },
    { phrase: 'full system scan', why: why.scope },
    { phrase: 'all systems', why: why.scope },
    { phrase: 'complete diagnosis', why: why.scope },
    { phrase: 'health score', why: why.health },
    { phrase: 'vehicle health', why: why.health },
    { pattern: /\bhealth\b[^.]{0,30}\d+\s?%|\d+\s?%[^.]{0,30}\bhealth\b/iu, label: 'a health number or percentage', why: why.health },
    { phrase: 'Scan now', why: why.scan },
    { phrase: 'was RM', why: why.price },
    { phrase: 'save RM', why: why.price },
    { pattern: /\bonly \d+ left\b/iu, label: 'only X left', why: why.price },
    { phrase: 'SIRIM certified', why: why.cert },
    { phrase: 'SIRIM-certified', why: why.cert },
    { phrase: 'MCMC approved', why: why.cert },
    { phrase: 'avoid being overcharged', why: why.workshops },
    { phrase: "don't get cheated", why: why.workshops },
    { phrase: 'honest mechanic', why: why.workshops },
    { phrase: 'workshop tricks', why: why.workshops },
    { phrase: 'AI mechanic', why: why.hype },
    { phrase: 'smart diagnosis', why: why.hype },
    { phrase: 'instant', why: why.hype },
    { phrase: 'real-time diagnosis', why: why.hype },
    { phrase: 'professional-grade', why: why.hype },
    { phrase: 'dealer-level', why: why.hype },
    { phrase: 'guaranteed', why: why.proof },
    { phrase: 'never fails', why: why.proof },
    { phrase: 'the best', why: why.proof },
    { phrase: 'warns you if', why: why.drive },
    { phrase: 'Shown immediately', why: why.drive },
    { phrase: 'BYKI only reads data', why: why.reads },
    { phrase: 'No refund', why: why.refund },
    { phrase: 'All sales final', why: why.refund },
    { phrase: 'clone adapters', why: why.rivals },
    { phrase: 'cheap scanners', why: why.rivals },
  ],
  ms: [
    { phrase: 'Mekanik, dalam poket anda', why: why.pocket },
    { phrase: 'Direka di Malaysia', why: why.origin },
    { phrase: 'Buatan Malaysia', why: why.origin },
    { phrase: 'apa yang rosak', why: why.overclaim },
    { phrase: 'Tahu masalah sebenar', why: why.overclaim },
    { phrase: 'semua kereta', why: why.allCars },
    { phrase: 'Scan sekarang', why: why.scan },
    { phrase: 'Satu scan, satu jawapan yang jelas.', why: why.scan },
  ],
  both: [
    { phrase: 'AI', caseSensitive: true, why: why.hype },
    { phrase: '100%', why: why.proof },
    { phrase: 'No. 1', why: why.proof },
    { phrase: 'iPhone coming soon', why: why.iphone },
    { pattern: /\biPhone\b[^.]{0,40}\b20\d\d\b/u, label: 'a date for iPhone', why: why.iphone },
    // Ruling C37, added on 31 December once a grep of the words, legal text and demo data found none: the
    // iPhone app exists, so these lines are false. Store states change through the facts (plan §2.8).
    { phrase: 'iPhone is not supported', why: why.iphone },
    { phrase: 'iPhone belum disokong', why: why.iphone },
    { phrase: 'Android phones only', why: why.platforms },
  ],
};

/**
 * 03b §2.4 as rules: every avoid phrase of src/content/glossary.js, per language. allowIn names the words
 * modules (route ids) where the phrase may stay, such as "DTC" on /obd2.
 */
export function glossaryRules(glossary) {
  const out = [];
  for (const entry of glossary ?? []) {
    for (const lang of ['en', 'ms']) {
      for (const phrase of entry.avoid?.[lang] ?? []) {
        out.push({
          lang,
          phrase,
          pattern: phrasePattern(phrase, Boolean(entry.caseSensitive)),
          allowIn: entry.allowIn ?? [],
          why: `Say "${entry[lang]}"${entry.note ? ` (${entry.note.replace(/^\[NR\]\s*/, '')})` : ''}.`,
        });
      }
    }
  }
  return out;
}

/**
 * Typed facts (07 §6.5 item 6): values that live in facts.js or the server config, never typed into words,
 * legal pages, demo data or emails. Each was caught in the prototype: a Malay "30 V" edit failed twice.
 */
export const typedFacts = [
  { id: 'voltage', pattern: /\b\d+(?:[.,]\d+)?\s?(?:V|VDC|volts?)\b/u, why: 'a voltage: write {fact:adapter.voltage} or the reading\'s fact' },
  { id: 'frequency', pattern: /\b\d+(?:[.,]\d+)?\s?(?:[kMG]?Hz)\b/iu, why: 'a frequency: use its fact' },
  { id: 'android', pattern: /\bAndroid\s+\d+(?:\.\d+)?/iu, why: 'an Android version: write {fact:app.android}' },
  // Ruling C37: an iOS version is written only through {fact:app.ios}.
  { id: 'ios', pattern: /\biOS\s+\d+/u, why: 'an iOS version: write {fact:app.ios}' },
  { id: 'bluetooth-name', pattern: /OBDBLE/iu, why: 'the Bluetooth name: use its fact' },
  { id: 'obdii', pattern: /\bOBD-?II\b/u, why: '"OBDII": the site writes OBD2, and the protocol list is a fact' },
  { id: 'price', pattern: /\bRM\s?\d/u, why: 'a price: prices come from /api/store as {price} (05 §3.1)' },
];

/** 03b §2.3 punctuation and 07 §6.5 item 3: no em dash, en dash, spaced hyphen or double hyphen. */
export const dashes = [
  { id: 'em dash', pattern: /\u2014/u },
  { id: 'en dash', pattern: /\u2013/u },
  { id: 'spaced hyphen', pattern: /(?:^|\s)-\s|\s-(?:\s|$)/u },
  { id: 'double hyphen', pattern: /--/u },
];

/** 07 §6.5 item 8 (decision 2): no HTML, emoji or arrow characters in words. ©, ® and ™ are not emoji here. */
export const characters = [
  { id: 'HTML', pattern: /<\/?[a-z][^>]*>|&(?:[a-z]+|#\d+|#x[0-9a-f]+);/iu },
  { id: 'emoji', pattern: /(?![\u00A9\u00AE\u2122])\p{Extended_Pictographic}/u },
  { id: 'arrow', pattern: /[\u2190-\u21FF\u27F0-\u27FF\u2900-\u297F\u2B00-\u2B2F\u2794\u2798-\u27BF]/u },
];

/** 07 §6.5 item 7; 03b §4.1 rule 6: a placeholder in square brackets. "[label](/path)" is a link, not one. */
export const placeholder = /\[[^\]\n]*\](?!\()/u;

/**
 * Warnings (03b §2.5 context rules): printed, never failing. `unless` lifts the warning; `exceptKeys` skips
 * keys (the method line may say "scan").
 */
export const contextRules = [
  {
    id: 'free-with-condition',
    pattern: { en: /\bfree\b/iu, ms: /\bpercuma\b/iu },
    near: { en: /\b(?:if|when|until|only|first|conditions?|terms apply|subject to|with (?:every|each|any) (?:purchase|order))\b|\*/iu, ms: /\b(?:jika|sekiranya|apabila|sehingga|syarat|tertakluk)\b|\*/iu },
    message: '"free" next to a condition: free is only for the app and Ask a mechanic, with no conditions (CPA s.14)',
  },
  {
    id: 'live-on-examples',
    pattern: { en: /\bLive\b(?!\s+Data)/u, ms: /(?<!\bData\s)\bLangsung\b/u },   // the feature's name (Live Data, Data Langsung) is not a claim
    near: { en: /\b(?:example|sample|reading|readings)\b/iu, ms: /\b(?:contoh|bacaan)\b/iu },
    message: '"Live" on example readings: say "Example"',
  },
  {
    id: 'scan-as-verb',
    pattern: { en: /\bscan(?:s|ned|ning)?\b/iu, ms: /\bscan\b/iu },
    exceptKeys: /(?:^|\.)method(?:Line)?(?:$|\.|\[)/u,
    message: '"scan" as a verb outside the method line: buttons and body copy say "check" (03b §3.2)',
  },
  {
    id: 'limited-without-quantity',
    pattern: { en: /\blimited\b/iu, ms: /\bterhad\b/iu },
    unless: /\d|\{[a-z]+\}/u,
    message: '"limited" without a quantity and dates (CPA s.12, s.15)',
  },
  {
    id: 'lifetime-warranty-link',
    pattern: { en: /\blifetime warranty\b/iu, ms: /\bwaranti seumur hidup\b/iu },
    unless: /\]\(\/(?:ms\/)?warranty/u,
    message: 'the lifetime warranty without a link to /warranty (03b §2.4)',
  },
];

/** Strings at least this long that appear in more than one page's words get a warning (repetition). */
export const repeatedMinLength = 60;
