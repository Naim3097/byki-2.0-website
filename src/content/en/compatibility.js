// Words for the compatibility route (English). Owner: the page builder; meta by the foundation. Shape: 07 §6.2 and docs/revamp/build/contracts.md.
// Plain data only. {fact:id} is filled at build time from src/content/facts.js; {name} at run time.
// Lines marked [NR] need a native Malay speaker (03b §8).
// Meta source: 03 §6.2 (ruling C8); ogLine and ogLit: request assets-002.
// Page words: the owner's compatibility file (BYKI_WEBSITE_COMPATIBILITY_AND_PROTOCOLS.md, 1 January 2027), which
// replaced the petrol-only rules: BYKI works with petrol, diesel and hybrid cars that support OBD2 and have the
// standard 16-pin port (the owner: BYKI is tested on the majority of car brands). Kept from the site's own rules:
// - "every car" and "works with all cars" are banned (03b §2.5), so the lines say "every OBD2 car" or "cars that
//   support OBD2"; "BYKI only reads data" is banned (the adapter takes commands from other apps), so the damage
//   answer says "The BYKI app only reads data";
// - the iPhone lines keep the tester programme (the owner, 1 January 2027, item 11) through app.ios and app.iphone,
//   never "not supported yet" (banned);
// - voltages and Android versions only through facts (07 §6.5 item 6); titles within 60 and 155 characters;
// - no picture caption (R3, the owner's item 4) and no buttons in the opening: the checker is right under it.
export default {
  meta: {
    title: 'Is my car compatible with BYKI? OBD2 check | BYKI',
    description: 'BYKI works with petrol, diesel and hybrid cars that support OBD2. Check your car in three steps: the 16-pin port, the engine type and the year.',
    ogAlt: 'BYKI. Is my car compatible with BYKI? A dark car with a vertical green line of light.',
    ogLine: 'Is my car compatible with BYKI?',
    ogLit: 'compatible',
    updated: '2027-01-01',
  },

  // 1. The opening on the stage.
  head: {
    title: 'Is my car compatible with BYKI?',
    lead: 'BYKI works with petrol, diesel and hybrid cars that support the OBD2 standard. Cars made from about {fact:cars.expectedFrom} are the most likely to support it. You can check your car in three steps before you buy, or send us your car’s make, model and year and we will check for you.',
  },

  // 2. The checker: three questions.
  form: {
    title: 'Your car', // [new] the checker's hidden heading
    q1: 'What car do you have?',
    q2: 'What year is your car?',
    q3: 'What fuel does it use?',
    make: 'Make',
    model: 'Model',
    year: 'Year',
    choose: 'Choose',
    otherMake: 'Other make',
    // The owner's item 9 (1 January 2027): why the make list does not decide the answer.
    makeNote: 'BYKI reads the standard OBD2 system, not one made for a single brand. So the make does not change the answer: your car’s fuel and year do.',
    otherModel: 'Other model',
    unknownYear: 'I don’t know',
    origin: 'Where was it first sold?',
    origins: {
      new: 'Bought new in Malaysia',
      recond: 'Imported used (recond)',
      unsure: 'Not sure',
    },
    // The owner's file: petrol, diesel and hybrid cars work (a hybrid: the engine only); fully electric cars do not.
    // Plug-in hybrids are hybrids here: they have an engine and support OBD2.
    fuels: {
      petrol: 'Petrol',
      diesel: 'Diesel',
      hybrid: 'Hybrid, including plug-in',
      ev: 'Fully electric',
    },
    vehicles: '{fact:cars.other}', // under the fuel question
    submit: 'Show the result',
    noscript: 'The checker needs JavaScript. You can still check the port, the engine type and the year below.', // [new] shown only without JavaScript
    errors: {
      heading: 'Check these details', // 02 §9.14
      fuel: 'Choose the fuel your car uses.',
      year: 'Choose the year of your car, or I don’t know.',
      load: 'The checker could not load. Check your internet connection, then try again.', // [new] the checker data did not arrive
    },
  },

  // The verdict (src/pages/compatibility/verdict.js decides it; the owner's file gives the rules).
  verdict: {
    // How the car line orders its parts ("2016 Perodua Myvi"); the Malay puts the year last.
    carOrder: 'year make model',
    words: {
      tested: 'Tested',
      expected: 'Expected to work',
      ask: 'Check with us first',
      no: 'Not supported',
    },
    why: {
      tested: 'We tested BYKI on a {car} on {date}. BYKI connected and read the fault codes.',
      expected: 'Cars made from about {fact:cars.expectedFrom} are the most likely to support OBD2, which BYKI reads. Check that your car has the 16-pin OBD2 port before you buy.',
      older: 'Many cars from {year} support OBD2 through the earlier OBD2 protocols, which BYKI also supports. Support varies by model.',
      oldest: 'A car from {year} may be older than OBD2, or have the 16-pin port but use only the manufacturer’s own protocol, which BYKI cannot read.',
      recond: 'Japan required OBD2 on new cars from about 2008. An import from {year} may have the port and still not respond.',
      unknown: 'Cars made from about {fact:cars.expectedFrom} are the most likely to support OBD2. Without the year we cannot say more. The year is on your car’s ownership certificate (geran).',
      model: 'Some cars of this model use only the manufacturer’s own protocol.', // a model the data marks
      ev: 'BYKI does not support fully electric cars. They do not have an engine computer that OBD2 can read.',
    },
    hybrid: '{fact:cars.hybrid}', // under every hybrid verdict but Not supported
    testedNote: 'Cars of the same model can differ, for example after an engine or computer change.',
    askFirst: 'Ask us before you buy.', // under every Check with us first verdict, so the reasons above do not repeat it
    noNext: 'BYKI OBD is not for this car. A workshop with the right scan tool can check it.',
    // Shown with every verdict: the platforms (ruling C37), then a pointer to #phone.
    phone: 'The BYKI app works with {fact:app.platforms}. See the phone requirements below.',
    links: {
      port: 'How to find the OBD2 port',
      ask: 'Not sure? Ask us',
      change: 'Change your answers',
    },
    proof: {
      title: 'OBD2 port with pins 4, 5 and 16 highlighted', // the drawing's accessible name (not shown)
    },
    // The buy action (03 §1.3 and §4.8; rulings C29 and C30; src/pages/compatibility/order.js). {time} and {date}
    // come from /api/store, written as the buy module and /community write them (checkout.js buy.opening).
    order: {
      soon: 'Orders open soon.', // C29
      when: 'Orders open at {time}\u00A0MYT on {date}.', // C29 "Orders open {when}", as checkout.js buy.opening.when
      early: 'BYKI Community members can order from {time}\u00A0MYT on {date}, with the code shared in the group.', // C30, before_open while early access is on
      now: 'Members can order now with the code shared in the group.', // C30, early_access
      everyone: 'Everyone can order from {time}\u00A0MYT on {date}.', // C30, early_access, with opensAt
      paused: 'Ordering is paused.', // 02 §9.10 paused
      soldOut: 'BYKI OBD is sold out for now.', // 02 §9.10 sold_out, its first sentence
      reserved: 'All units are in checkout.', // 02 §9.10 all_reserved
      join: 'Join the BYKI Community', // C29
      code: 'Order with your code', // C30, early_access
      // Open state only, never with Not supported (03b §6.3 item 3). Hidden until Q16 sets the window.
      refund: 'If BYKI OBD does not work with your car, you can return it within {fact:refund.window} of delivery for a full refund. [Returns and refunds](/returns)',
    },
  },

  // The quick guide (the owner's file, block 2): what to expect, by the kind of car.
  guide: {
    title: 'What to expect from your car',
    rows: [
      { k: 'Petrol, diesel or hybrid car made from about {fact:cars.expectedFrom}', v: 'Most likely to support OBD2. These cars use CAN, the current OBD2 protocol' },
      { k: 'Car made between about 2000 and {fact:cars.expectedFrom}', v: 'Many support OBD2 through the earlier protocols. Support varies by model, so ask us before you buy' },
      { k: 'Older or smaller model with a 16-pin port', v: 'Some use only the manufacturer’s own protocol and do not respond to OBD2. Ask us before you buy' },
      { k: 'Japanese-market import', v: 'Japan required OBD2 on new cars from about 2008. An older import may not respond. Ask us before you buy' },
      { k: 'Fully electric car, motorcycle, lorry or bus', v: 'Not supported' },
    ],
  },

  // 3. Step 1: the OBD2 port (the owner's file, block 3).
  port: {
    step: 'Step 1',
    title: 'Check that your car has an OBD2 port',
    lead: 'Look under the dashboard on the driver’s side, above the pedals or behind a small cover. The OBD2 port has 16 pins in two rows and has the same shape in every OBD2 car.',
    text: 'If your car has a round plug or a smaller plug instead, it does not support OBD2. A 16-pin port is the first sign of OBD2 support, and steps 2 and 3 complete the check.',
    alt: 'The OBD2 port under the dashboard on the driver’s side, beside the steering column and above the pedals',
  },

  // 4. Step 2: the engine type (block 4).
  vehicles: {
    step: 'Step 2',
    title: 'Check your engine type',
    rows: [
      { k: 'Petrol cars', v: 'Yes', note: 'If the car supports OBD2' },
      { k: 'Diesel cars', v: 'Yes', note: 'If the car supports OBD2' },
      { k: 'Hybrid cars', v: 'Yes', note: 'Engine data only. BYKI does not read the hybrid battery system' },
      { k: 'Fully electric cars', v: 'No', note: 'They do not have an engine computer that OBD2 can read' },
      { k: 'Motorcycles', v: 'No', note: 'They use a different connector' },
      { k: 'Lorries and buses', v: 'No', note: 'Heavy vehicles use a different standard' },
    ],
  },

  // 5. Step 3: the year (block 5).
  year: {
    step: 'Step 3',
    title: 'Check the year of your car',
    lead: 'OBD2 became compulsory in different years in different markets. In Malaysia it depends on the make and model, and a newer car is more likely to support it.',
    market: 'Market',
    since: 'OBD2 required since about',
    rows: [
      { market: 'United States', since: '1996' },
      { market: 'Europe, petrol cars', since: '2001' },
      { market: 'Europe, diesel cars', since: '2004' },
      { market: 'Japan', since: '2008' },
      { market: 'Thailand', since: '2013' },
      { market: 'Malaysia', since: 'Depends on the make and model' },
    ],
    text: 'Some cars have an OBD2 port but use only the manufacturer’s own protocol. This is more common in older and smaller models. If BYKI connects to the adapter but the car does not respond, the app tells you.',
  },

  // 6. The makes in the BYKI app (block 6). The page lists them from verdict.js (FIRST_MAKES), the checker's list.
  makes: {
    title: 'Choose your car in the app',
    text: 'In the BYKI app you enter your car’s make, model and year. BYKI uses these details to connect in the way your car communicates and to show fault code meanings for your make. The app lists these makes:',
    note: 'If your make is not in the list, choose Other.', // the rest of the file's note is the checker's make line and Step 2
  },

  // 7. Phone requirements (block 7). The first three rows are the requirement block of ruling C37; a row whose fact
  // is empty is left out. The permission value names no platform's own word for it (ruling C37); the note keeps
  // Android's names, and the Android version is a fact (07 §6.5 item 6).
  phone: {
    title: 'Phone requirements',
    rows: [
      { k: 'Works with', v: '{fact:app.platforms}' },
      { k: 'Android', v: '{fact:app.android}' },
      { k: 'iPhone', v: '{fact:app.ios}' },
      { k: 'Bluetooth', v: 'Bluetooth Low Energy (Bluetooth LE)', note: '{fact:app.bluetooth}' },
      { k: 'Permission', v: 'Permission to find the adapter', note: 'Android calls it Nearby devices. On {fact:app.locationAndroid}, Android also asks for Location to search for Bluetooth devices. BYKI does not read your location.' },
      { k: 'Internet', v: '{fact:app.offline}' },
    ],
  },

  // 8. What BYKI can read (block 8): the VIN line is gone, the check-engine light depends on the car.
  reads: {
    title: 'What BYKI can read from your car',
    allLabel: 'On every OBD2 car',
    all: [
      'Fault codes from the engine and emissions computers',
      'Clearing those fault codes, with the engine off',
    ],
    someLabel: 'Depends on your car',
    some: [
      'Whether the check-engine light is on',
      'Live Data readings. Each car reports a different set, and BYKI shows up to 23',
      'Emission self-tests',
      'Freeze frame data',
    ],
    note: 'Anything your car does not report is shown in BYKI as Not checked.',
  },

  // 9. Supported OBD2 protocols (block 9): the protocols, the OBD2 services BYKI uses and the connection.
  protocols: {
    title: 'Supported OBD2 protocols',
    lead: 'Every OBD2 car uses one of five communication protocols. BYKI supports all five and finds your car’s protocol automatically when it connects, so you do not need to know which one your car uses.',
    rows: [
      { k: 'CAN', v: 'Most cars made from about 2008' },
      { k: 'KWP2000', v: 'Many cars made from about 2000 to 2010' },
      { k: 'ISO 9141-2', v: 'Many Asian and European cars made up to about 2005' },
      { k: 'J1850 PWM', v: 'Ford group cars made up to about 2007' },
      { k: 'J1850 VPW', v: 'GM and Chrysler cars made up to about 2007' },
    ],
    // The file's two smaller tables (the OBD2 services BYKI uses, and the connection) and each protocol's standard
    // are on /obd2 and /adapter, where the same facts are: this page stays within its JavaScript budget (07 §14).
    more: 'See which [OBD2 services BYKI uses](/obd2#services).',
  },

  // 10. What BYKI does not support (block 10), as one list. The iPhone line is the phone table's row and the last
  // question (item 11: the iPhone app is in testing, not unsupported). Fully electric cars, motorcycles, lorries and
  // buses are Step 2's rows, with their reasons, so they are not listed again (the JavaScript budget, 07 §14).
  limits: {
    title: 'What BYKI does not support',
    items: [
      'ABS, airbag, immobiliser, gearbox and body computers. These systems use each manufacturer’s own diagnostics and need a workshop scan tool.',
      'Coding, programming, service resets and actuator tests.',
      'Cars made before OBD2, and cars that have a 16-pin port but use only the manufacturer’s own protocol.',
    ],
  },

  // 11. Questions and answers (block 11). An answer whose fact is empty hides its question. Three of the file's ten
  // are left out because the page already says them word for word (the protocols lead, the first line of what BYKI
  // does not support, the quick guide's import row): the page stays within its JavaScript budget (07 §14).
  faq: {
    title: 'Questions and answers',
    items: [
      { id: 'faq-port', q: 'My car has the 16-pin port. Will BYKI work?', a: 'The port is the first sign, and cars made from about {fact:cars.expectedFrom} are the most likely to support OBD2. Some older and smaller models have the port but use only the manufacturer’s own protocol. Send us your car’s make, model and year and we will check for you.' },
      { id: 'faq-hybrid', q: 'Does BYKI work on hybrid cars?', a: 'Yes, for the engine. BYKI does not read the hybrid battery system.' },
      { id: 'faq-diesel', q: 'Does BYKI work on diesel cars, pickup trucks and vans?', a: 'Yes, if the vehicle supports OBD2 and has {fact:cars.system}. Lorries and buses are not supported.' },
      { id: 'faq-silent', q: 'What happens if my car does not respond?', a: 'The app tells you that the adapter is connected and the car did not answer. [Contact us](/support#contact) and we will help you.' },
      { id: 'faq-cars', q: 'Can I use BYKI on more than one car?', a: 'Yes. You can move the adapter from one car to another. Update your car’s details in Settings when you do.' },
      { id: 'faq-damage', q: 'Can BYKI damage my car?', a: 'The BYKI app only reads data from your car. The only change it can make is to clear fault codes, and only when you choose to.' },
      { id: 'faq-iphone', q: 'Does BYKI work with iPhone?', a: '{fact:app.iphone}' },
    ],
  },

  // 12. Not sure? Shown only when a contact is set (block 12).
  help: {
    title: 'Not sure about your car?',
    text: 'Send us the make, model and year of your car and we will check for you.',
    whatsapp: 'Ask on WhatsApp',
    message: 'Hi BYKI, will BYKI work with my car?',
    messageCar: 'Hi BYKI, will BYKI work with my car? It is a {car}, {fuel}.',
    support: 'Go to Support',
    obd2: 'About OBD2',
  },
};
