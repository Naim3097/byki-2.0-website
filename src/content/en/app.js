// Words for /app: the BYKI app, "The tour" (English). Owner: the app page builder. Shape: 07 §6.2 and
// docs/revamp/build/contracts.md §8. Plain data only. {fact:id} is filled at build time from src/content/facts.js;
// an empty fact makes its whole line null, and the page leaves that line or row out (03b §4.1 rule 2; ruling C10).
//
// Sources: 03b §6.5 (sections and changes), the old site 772ca36 src/content/en.js:200-355 (kept wording, 03 §5.2),
// 03 §6.2 (title and description; ruling C8), request assets-002 (ogLine, ogLit), 06 §3.6 and ruling C23 (the
// screens: alt prefix and caption). Ruling C37 (iOS is ready, R1 wave 1): phones only through {fact:app.platforms}
// and {fact:app.android}, the iPhone version only through {fact:app.ios}; the head's iPhone limit and the scope's
// Android-only row are gone; the store line is ruling C55's.
// [new] marks a line no document gives word for word (ruling C21).
// Ruling C5 keeps out: "no subscription" (app.price instead), "No account needed" and "without signing in or being
// online" (app.account and app.offline stay empty, so their rows hide), and Ask a mechanic as "a partner workshop"
// or "free" (ask.free stays empty, so its row hides). Brief gate 8: nothing about IM Readiness or Freeze Frame,
// so #tests is not on the page (the alias sends it to /obd2#tests). Gate 7: no readings count.
export default {
  // The iPhone tester state (the owner, 1 January 2027, item 11): the iPhone app is in testing, so the title and the
  // share card name no platform (as Home's title), and the description says where each phone stands. The card cannot
  // read a fact, so public/og/{en,ms}/app.jpg was made again from ogLine (npm run og app); /iphone shares it.
  meta: {
    title: 'BYKI app: your car’s fault codes explained | BYKI',
    description: 'The free BYKI app works with the BYKI OBD adapter to explain your car’s fault codes in English or Malay. For {fact:app.platforms}, with iPhone in testing.',
    ogAlt: 'BYKI. The free BYKI app for your car. Bykie, the BYKI mascot, lit in green.',
    ogLine: 'The free BYKI app for your car',
    ogLit: 'for your car',
    updated: '2027-01-01',
  },

  // 1. Head (R1+, plan §4.3): the H1, one line, the store links, the demo, then one phone with results-open and
  // the app.screens note. The store links (R1.1): the App Store badge once site.appStore is set, the Google Play
  // link once site.playStore is set, each on its own; ruling C55's store line only while neither is set.
  head: {
    title: 'The BYKI app', // plan §4.3: the H1 names no platform; the phones come from {fact:app.platforms} below
    // The head's picture (the owner's, 31 December 2026), with the C23 prefix.
    alt: 'Design image of the BYKI app: the Check Results screen on a phone, one fault code found, P0171 system too lean, bank 1', // [new]
    // Plan §4.3's line: the platforms only through the fact (C37), "free, with nothing locked" as app.price says, and
    // 03 §4.7's adapter requirement in the first screen. The Android and iPhone lines are rows of #specifications.
    lead: 'For {fact:app.platforms}. Free, with nothing locked. Works with the [BYKI OBD adapter](/adapter).',
    // Ruling C55's store line, shown only while neither store link is set: an action, never "soon" alone. R1+: the
    // H1 above names the app. Google Play only: the iPhone app is in testing (the owner, 1 January 2027, item 11).
    soon: 'Coming to Google Play.',
    updates: 'Join the [BYKI Community](/community) to hear first.', // ruling C55 (C29: interest goes to the community until launch)
    // The tester call, under the store line while site.appStore is empty (the owner, 1 January 2027, item 11):
    // what is true for iPhone now, then the button to /iphone.
    ios: {
      text: 'On iPhone? The iPhone app is in testing before its App Store release.',
      action: 'Join as a tester',
    },
  },

  // StoreLinks' words (badges.md §4): the App Store badge's own words (its alt) and the Google Play link's text.
  stores: { appStore: 'Download on the App Store', playStore: 'Google Play', playBadge: 'Get it on Google Play' },

  // 2. Try the app without an adapter (03b §6.5 row 2, P, Q8). gate is never shown: the section renders only
  // while the provisional fact app.sample is set, so the owner's go-live list covers it. R1+ words; Bykie waits for R2.
  sample: {
    gate: '{fact:app.sample}',
    title: 'Try the app without an adapter',
    text: 'A sample car shows you every screen first.',
  },

  // The screens (ruling C23): eight design images, four per language. Alt prefix from 06 A13. No caption: the owner
  // removed the design-image note (31 December 2026, about 23:05).
  screens: {
    checking: 'Design image of the BYKI app: checking a car, with 28 seconds left',
    results: 'Design image of the BYKI app: the Check Results screen, with no fault codes found and the cooling, battery and fuel readings',
    resultsOpen: 'Design image of the BYKI app: the Check Results screen, with the cooling and battery readings opened',
    service: 'Design image of the BYKI app: the Service screen, showing the distance to the next service',
    // The owner's item 7 (1 January 2027): the old site's alt text for each screen (772ca36 en.js screens), with the prefix.
    code: 'Design image of the BYKI app: fault code P0171, System Too Lean Bank 1, with its symptoms and common causes',
    live: 'Design image of the BYKI app: the Live Data screen, coolant temperature on its scale, with battery, fuel trim and engine readings',
    reading: 'Design image of the BYKI app: the coolant temperature reading, with a graph of the last two minutes',
    drive: 'Design image of the BYKI app: the Drive Mode screen, showing speed, engine load, engine speed and coolant temperature',
    ask: 'Design image of the BYKI app: the Ask a mechanic screen, with a WhatsApp message to a mechanic and the check attached',
    other: 'Design image of the BYKI app: the Check Results screen in Bahasa Malaysia',
  },

  // 3 to 12. The tour, in the order you use the app. Each feature: its name in the app (the H2), what it is and
  // its facts as label and value rows. R1+ word cuts (plan §4.3, toward 480 words): the how-it-works paragraphs
  // went (each screen shows them), and so did the rows that repeat another section; every honesty line stays.
  check: {
    title: 'Check my car',
    lead: 'A full check of fault codes, cooling, battery and fuel.',
    facts: [
      { k: 'Time', v: 'A check takes {fact:check.time}.' },
      { k: 'Engine off', v: '{fact:check.engineOff}' },
    ],
  },
  // why (the owner's item 7, 1 January 2027): what each feature is for, under what it does, from what its screen shows.
  results: {
    title: 'Check Results',
    lead: 'Every part of the check on one screen: engine, cooling, battery and fuel.',
    why: 'You see in seconds whether the car is fine, and what to look at first if it is not.',
    facts: [
      { k: 'Normal', v: 'No action is needed.' },
      { k: 'Needs a look', v: 'Shown first, and opened for you' },
      { k: 'Not checked', v: '{fact:check.notChecked}' },
    ],
  },
  codes: {
    title: 'Fault codes',
    lead: 'Fault code meanings, symptoms and causes.',
    why: 'Know what the check-engine light means and how soon to act, before you talk to a mechanic.',
    facts: [
      { k: 'Clear codes', v: '{fact:codes.clear}' },
    ],
    limit: '{fact:codes.limit}',
    link: 'How to read a fault code',
  },
  live: {
    title: 'Live Data',
    lead: 'Engine readings shown against their normal range.',
    why: 'Useful when the car feels off but no fault code has appeared: you watch the engine while it runs.',
    facts: [
      { k: 'At the top', v: 'Any reading outside its normal range' },
      { k: 'Tap a reading', v: 'A graph of its last two minutes' },
    ],
  },
  drive: {
    title: 'Drive Mode',
    lead: 'Speed, engine load and coolant temperature in large type.',
    why: 'Keep an eye on the engine over a real drive, not only while the car is parked.',
    facts: [
      { k: 'Driving style', v: 'Eco, Normal or Power' },
    ],
    note: 'Mount your phone and keep your eyes on the road.',
  },
  ask: {
    title: 'Ask a mechanic',
    lead: 'Send your results to a mechanic on WhatsApp.',
    why: 'Your mechanic sees what the car reported before you arrive, so you both start from the same facts.',
    facts: [
      { k: 'What is sent', v: 'Your question, your name, and your check if you attach it' },
      { k: 'Sending', v: '{fact:ask.send}' },
      { k: 'Cost', v: '{fact:ask.free}' }, // [new] hidden until the owner confirms ask.free (ruling C5; 03b §6.5 row 8)
      { k: 'Your details', v: '{fact:ask.details}' }, // [new] label
    ],
  },
  service: {
    title: 'Service and History',
    lead: 'Service reminder and check history.',
    facts: [
      { k: 'Service interval', v: '{fact:service.interval}' },
    ],
  },
  language: {
    title: 'Languages',
    lead: 'Available in {fact:app.languages}.',
    facts: [
      { k: 'Fault codes', v: '{fact:app.bmCodes}' },
    ],
  },
  privacy: {
    title: 'Privacy',
    lead: '{fact:app.storage}.',
    facts: [
      { k: 'Account', v: '{fact:app.account}' }, // hidden until the owner confirms app.account (ruling C5)
      { k: 'Deleting', v: '{fact:app.delete}' },
    ],
    link: 'Privacy policy', // shown once /privacy is published
  },

  // 13. Specifications (03b §6.5 row 13): no protocols row, no freeze frame, no counts. R1+: no lead (the Not checked
  // line is #results'), and no row that repeats the head (price, adapter) or a feature (languages, readings, checks).
  spec: {
    title: 'BYKI app specifications',
    rows: [
      // C37's requirement block as rows, labelled as on /compatibility: the iPhone row hides while app.ios is
      // empty (owner input 9).
      { k: 'Works with', v: '{fact:app.platforms}' },
      { k: 'Android', v: '{fact:app.android}' },
      { k: 'iPhone', v: '{fact:app.ios}' },
      // C37's neutral permission line (plan §4.3): no button label, because the iPhone's prompt may not say "Allow".
      { k: 'Connection', v: 'Bluetooth Low Energy', note: 'The first time you connect, allow BYKI to find the adapter when your phone asks.' },
      { k: 'Fault codes', v: '{fact:codes.types}', note: 'Check-engine light status · Clear codes' },
      { k: 'Account', v: '{fact:app.account}' },
      { k: 'Internet', v: '{fact:app.offline}' },
    ],
  },

  // 14. What BYKI reads and what it does not (03b §6.1 section 7 patches). R1+ words: the car types are /adapter's and
  // /compatibility's line, the readings #live's.
  scope: {
    title: 'What BYKI reads',
    yesTitle: 'BYKI reads',
    yes: [
      'The engine and emissions systems of petrol, diesel and hybrid OBD2 cars', // the code types are a row of #specifications
    ],
    noTitle: 'BYKI does not read',
    no: [
      '{fact:scope.notRead}',
      'Coding, programming and service resets',
    ],
  },

  // The store band (02 §12): only once a store link is set, with the links that are set (R1.1).
  band: {
    line: 'Get the BYKI app', // [new] R1.1: it names no store, so it is true with either link
    text: '{fact:app.price}',
  },
};
