// Words for /adapter: BYKI OBD, the product and buy page, "The object study" (English). Owner: the adapter page builder.
// Plain data only. {fact:id} is filled at build time from src/content/facts.js; {name} at run time.
// An empty fact makes its whole line null, and the page leaves that line or row out (03b §4.1 rule 2; ruling C10).
// Sources: 03b §6.2 (sections, the why rows, specifications, questions) and §6.9 (answers shared with Support),
// 03b §5 row 22 (leaving the adapter plugged in), the key screen direction/final/product.html (section order,
// chapter labels, row wording; ruling C7), 03 §6.2 (title and description; ruling C8) and request assets-002
// (ogLine, ogLit). [new] marks a line no document gives word for word (ruling C21).
// Ruling C5 keeps out: "We test the BYKI app with BYKI OBD." (the Tested row), "Handled by us in Malaysia.",
// "no subscription and no in-app purchases" (app.price instead), "No battery and no cable" (adapter.power instead)
// adapter.commandSet ("ELM327 compatible") and adapter.protocols come from the owner's compatibility file (1 January 2027).
// Ruling C37 (iOS is ready, R1 wave 1): phones are named only through {fact:app.platforms} and {fact:app.android},
// and the iPhone version only through {fact:app.ios}, on its own row (hidden while empty). A change of store state
// (the two-store rule, plan §2.8) is a change of facts, never of this file. The hero's iPhone limit and the
// Android-only row of #reads are gone; "Is there an iPhone app?" is answered by {fact:app.iphone}.
export default {
  meta: {
    title: 'BYKI OBD: Bluetooth OBD2 adapter | BYKI',
    // No "Lights" sentence while the page has no #lights (Q7); the same as the Malay (a C8 amendment).
    description: 'BYKI OBD plugs into your car’s OBD2 port, takes power from the car and connects to the free BYKI app by Bluetooth.',
    ogAlt: 'BYKI. BYKI OBD: Bluetooth OBD2 adapter. A black arrow lit in green.',
    ogLine: 'BYKI OBD: Bluetooth OBD2 adapter',
    ogLit: 'Bluetooth OBD2 adapter',
    updated: '2026-12-31',
    // The chapter row (03 §2.6; product.html), in the page's order (the visual pass of 31 December: the darks first,
    // then the lights, with Buy after a light section). #lights is left out until the owner confirms the lights (Q7).
    // short: the phone header's name for a chapter, where the Malay label is too long for it.
    chapters: [
      { id: 'overview', label: 'Overview' },
      { id: 'fitting', label: 'Fits' },
      { id: 'reads', label: 'What it reads', short: 'What it reads' },
      { id: 'order', label: 'Buy' },
      { id: 'specifications', label: 'Specs' },
      { id: 'warranty', label: 'Warranty' },
      { id: 'questions', label: 'Questions' },
    ],
  },

  hero: {
    title: '{fact:adapter.name}: {fact:adapter.type}',
    lead: 'It plugs into the OBD2 port under your dashboard and connects to the BYKI app by Bluetooth.', // R1+ word cut (plan §4.2: head 45); the power line is #fitting's
    req: '{fact:adapter.cars}\u00A0· Works with {fact:app.platforms}\u00A0· {fact:app.languages}', // as on Home; a no-break space keeps each dot at the end of its line
  },

  // R1+ (plan §4.2): #box is gone; "In the box" is the purchase section's line (BUY, every state, hidden while
  // {fact:adapter.box} is empty), and its other rows are in #order, #specifications and #warranty.
  // #reads takes Home's ledger content (ruling C51): the scope from the fact, the four systems of a check (the
  // How It Works rows, word for word) and what BYKI does not read.
  reads: {
    title: 'What BYKI reads and what it does not',
    lead: '{fact:scope.reads}.',
    yesTitle: 'BYKI reads',
    yes: [
      '**Engine:** fault codes and the check-engine light', // [new] R1+, as how-it-works.js reads.rows
      '**Cooling:** coolant temperature and warm-up', // [new] R1+
      '**Battery:** charging voltage while the engine runs', // [new] R1+
      '**Fuel:** fuel mixture and fuel control', // [new] R1+
    ],
    noTitle: 'BYKI does not read',
    // R1+ word cut: the car types are #fitting's and #specifications' line.
    no: [
      '{fact:scope.notRead}',
      'Coding, programming and service resets',
    ],
  },

  // R1+ word cuts (plan §4.2, toward 430 words): the phone sentences go (the head's requirement line, the
  // specifications and the questions carry the platforms through the facts), the port line is shorter, and the
  // caption is plan §4.2's.
  fitting: {
    title: 'Will BYKI OBD work with my car?',
    text: 'BYKI works with petrol, diesel and hybrid cars that support OBD2. Fully electric cars are not supported.', // the owner's compatibility file, 1 January 2027
    port: 'The port is under the dashboard on the driver’s side. BYKI OBD fits one way only and takes its power from the car.',
    portLink: 'How to find the OBD2 port',
    // The A4 picture (06 §3.3; generated/manifest.md §1, adapter-plugged-three-quarter). The alt text is 06 A4's.
    // R3 (the owner's item 4, 1 January 2027, his own example): no caption ("Illustration: a typical position. Ports
    // sit in different places in different cars."); `port` above says where the port is.
    figure: {
      alt: 'BYKI OBD plugged into the OBD2 port under the dashboard, on the driver’s side',
    },
  },

  // Why buy BYKI OBD if the app is free? (03b §1.3, §6.2). No chapter of its own. R1+ word cuts.
  why: {
    title: 'Why buy BYKI OBD if the app is free?',
    lead: 'The app is free, and nothing in it is locked to BYKI OBD. What the adapter adds:',
    connects: {
      title: 'Connects in the app',
      desc: 'It connects by Bluetooth LE inside the app, on {fact:app.platforms}, with no PIN.',
    },
    // [new] 03b's "Handled by us in Malaysia." is out (ruling C5): the promise in the title, with its link (kept in R3:
    // 03b §2.4 puts the terms link beside every lifetime-warranty claim).
    warranty: { title: 'Lifetime warranty', desc: '[Warranty terms](/warranty)' },
    // Shown once a support contact is set in src/site.config.js (03b §6.2).
    help: { title: 'Help in your language', desc: 'Questions go to the people who make the app, in Bahasa Malaysia or English.' },
    // Shown once the owner confirms certification (Q1); never before.
    certified: { title: 'Certified', desc: '{fact:adapter.certification}' },
  },

  // Specifications (02 §9.8). Every value is a fact; a row whose fact is empty is left out (ruling 16, C10).
  // R1+ word cuts (plan §4.2: #specifications 60): no lead, no note that repeats a line above (car types: #fitting;
  // Bluetooth LE and the PIN: the "Connects in the app" row), and no row that does (power: #fitting; the warranty:
  // #why and #warranty, right below; the app's Bluetooth name: the user guide).
  spec: {
    title: 'BYKI OBD specifications',
    rows: [
      { k: 'Connector', v: '{fact:adapter.connector}' },
      { k: 'Cars', v: '{fact:adapter.cars}', note: '{fact:cars.hybrid}' },
      { k: 'Voltage', v: '{fact:adapter.voltage}' },
      { k: 'Radio', v: '{fact:adapter.radio}' },
      // C37's requirement block as rows, labelled as on /compatibility: the iPhone row hides while app.ios is
      // empty (owner input 9).
      { k: 'Works with', v: '{fact:app.platforms}' },
      { k: 'Android', v: '{fact:app.android}' },
      { k: 'iPhone', v: '{fact:app.ios}' },
      { k: 'Command set', v: '{fact:adapter.commandSet}' },
      { k: 'OBD2 protocols', v: '{fact:adapter.protocols}' },
      { k: 'Dimensions', v: '{fact:adapter.size}' },
      { k: 'Weight', v: '{fact:adapter.weight}' },
      { k: 'Operating temperature', v: '{fact:adapter.temperature}' },
      { k: 'In the box', v: '{fact:adapter.box}' },
      { k: 'Certification', v: '{fact:adapter.certification}' },
    ],
  },

  warranty: {
    title: 'Lifetime warranty on BYKI OBD',
    // R3 (the owner's item 4): "The warranty page gives our promise and how to make a claim." is gone: the two links
    // below say the same.
    terms: 'Warranty terms',
    claim: 'Make a warranty claim',
  },

  // Questions before you buy (03b §6.2; answers shared with Support, §6.9). The open-only questions (delivery,
  // payment) and the refund question (Q16) are not written here until the store opens and their facts exist.
  faq: {
    title: 'Questions before you buy',
    car: {
      q: 'Will BYKI work with my car?',
      a: 'BYKI works with petrol, diesel and hybrid cars that support OBD2 and have the standard 16-pin port. On a hybrid, BYKI reads the engine, not the hybrid battery system. Fully electric cars are not supported.',
    },
    // [new] wording (ruling C37): both phones from the facts, then the Android requirement.
    phones: { q: 'Which phones can run the BYKI app?', a: 'The BYKI app works with {fact:app.platforms}. On Android, it needs {fact:app.android}.' },
    // Answered from the facts (plan §4.2): app.iphone says what is true in each store case of plan §2.8.
    iphone: {
      q: 'Is there an iPhone app?',
      a: '{fact:app.iphone}',
    },
    // The old "no subscription and no in-app purchases" stays out (ruling C5); the fact app.open answers.
    free: { q: 'Is the BYKI app free?', a: 'Yes. {fact:app.open}' },
    // R1+ (plan §4.2): at most 6 questions, so "How do I make a warranty claim?" goes; #warranty links to the claim.
    carWarranty: {
      q: 'Does BYKI affect my car’s warranty?',
      a: 'BYKI OBD plugs into the standard OBD2 port, and the app only reads data unless you choose to clear fault codes. Your car’s warranty terms come from the car maker or dealer. If you are unsure, ask them first.', // R1+: at most 40 words
    },
    parked: {
      q: 'Can I leave the adapter plugged in?',
      a: 'The OBD2 port has power even when the engine is off, so the adapter uses a little battery power while the car is parked. If the car will be parked for more than a few days, unplug it.',
    },
    install: 'How to install BYKI OBD',
  },
};
