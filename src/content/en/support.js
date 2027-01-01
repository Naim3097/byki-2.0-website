// Words for the support route (English). Owner: the page builder; meta by the foundation. Shape: 07 §6.2 and docs/revamp/build/contracts.md.
// Plain data only. {fact:id} is filled at build time from src/content/facts.js; {name} at run time.
// Lines marked [NR] need a native Malay speaker (03b §8).
// Meta source: 03 §6.2 (ruling C8); ogLine and ogLit: request assets-002.
// Page words: 03b §6.9 and the key screen direction/final/support.html, keeping the meaning of the old support
// content (772ca36 src/content/en.js:841-915) with launch fixes §3, §5, §7 and §17 and 03b §5 rows 21 to 24.
// Marked here:
// - [new]: a line no document gives word for word (ruling C21);
// - [C5]: the key screen's line held back until the owner confirms it (ruling C5), so the answer is trimmed or
//   hidden behind its empty fact;
// - [open]: shown only while /api/store says orders are being taken (03b §6.9; rulings C29 and C30). {price},
//   {until}, {next}, {methods}, {west}, {east}, {westDays}, {eastDays} and {max} come from /api/store at run
//   time, never from words (brief gate 14).
// An answer whose fact is empty is null, and the page leaves the whole question out (ruling 16).
// iOS (ruling C37, R1 wave 1, 31 December 2026): the app runs on Android phones and iPhone. Platforms are named
// only through facts ({fact:app.platforms}, {fact:app.android}, {fact:app.iphone}), so a change of store state is
// a change of facts (plan 2.8). The iPhone version line ({fact:app.ios}) always sits on its own line, hidden while
// the fact is empty. The store line follows ruling C55 until a store link exists.
// R1 wave 2 (31 December 2026, rulings C47 and C55): #contact's status panel (contact.status) replaces the "will be
// listed here" line; once a store link is set, the download answer shows the links as text (setup.app.items[0]
// .stores: the badges' own words), because the store badges appear only in the footer and the /app head.
export default {
  meta: {
    title: 'BYKI support: help, troubleshooting and contact | BYKI',
    description: 'Answers before you buy, help setting up BYKI OBD, connection fixes, warranty claims and how to contact BYKI Auto Tech Sdn Bhd.',
    ogAlt: 'BYKI. BYKI support.',
    ogLine: 'BYKI support',
    ogLit: 'support',
    updated: '2026-12-31',
  },

  head: {
    h: 'BYKI support',
    lead: 'Answers for before you buy, after you buy and when something goes wrong. For step-by-step instructions, see the [user guide](/guide).',
    tasks: 'Help topics',
  },

  // The task rows under the head, one per section (the key screen). Contact only once a contact detail is set.
  tasks: {
    buying: 'Before you buy',
    orders: 'Ordering and delivery', // [open]
    setup: 'Setting up',
    connection: 'Connection problems',
    results: 'Reading results',
    warranty: 'Warranty',
    contact: 'Contact us',
  },

  buying: {
    h: 'Before you buy',
    paths: {
      compatibility: 'Check compatibility',
      demo: 'Try the demo', // [new] 03 §4.8: Support holds the demo in #buying
    },
    items: [
      {
        id: 'works',
        q: 'Will BYKI work with my car?',
        a: 'BYKI works with petrol, diesel and hybrid cars that support OBD2. On a hybrid, BYKI reads the engine, not the hybrid battery system. Fully electric cars are not supported. You can check your car in three steps.',
        link: 'Check compatibility',
      },
      {
        id: 'phones',
        q: 'Which phones can run the BYKI app?',
        a: 'The BYKI app works with {fact:app.platforms}. Android: {fact:app.android}.', // C37: the requirement block's first two lines, in running text (contracts.md 14.3)
        ios: 'iPhone: {fact:app.ios}.', // C37: the block's iPhone line; Support.jsx renders it on its own line, hidden while app.ios is empty
      },
      {
        id: 'iphone', // the #iphone anchor stays (Support.jsx)
        q: 'Is there an iPhone app?',
        a: '{fact:app.iphone}', // C37: answered from the facts, so it follows the store case (plan 2.8; contracts.md 14.3). R3 (the owner's item 4): no link to /app; "Which phones" above gives the requirements
      },
      {
        id: 'free',
        q: 'Is the BYKI app free?',
        a: 'Yes. {fact:app.open}', // [C5] the key screen's "no subscription and no in-app purchases" is held back
      },
      {
        id: 'why-adapter',
        q: 'Why buy BYKI OBD if the app is free?',
        a: 'The app reads your car through an OBD2 adapter, and BYKI OBD is the adapter we sell for it. You connect to it inside the BYKI app, with no PIN, and it comes with a [lifetime warranty](/warranty).', // [C5] [new] without "the adapter we test the app with" and "handled by us in Malaysia"
        help: 'You can get help from us in Bahasa Malaysia or English.', // 03b §6.9: only once a contact is set
      },
      {
        id: 'other-adapter',
        q: 'Can I use the BYKI app with another adapter?',
        a: 'Yes. Nothing in the app is locked to BYKI OBD. BYKI OBD is the adapter we support and cover with the [warranty](/warranty). Other adapters may connect, but we cannot say how well they will work.', // [C5] without "We test the app with BYKI OBD"
      },
      {
        id: 'other-apps',
        q: 'Can I use BYKI OBD with other apps?',
        a: 'BYKI OBD is {fact:adapter.commandSet}, so many OBD2 apps can connect to it. We only provide support for use with the BYKI app.', // adapter.commandSet: the owner's compatibility file, 1 January 2027
      },
      {
        id: 'car-warranty',
        q: 'Does BYKI affect my car’s warranty?',
        a: 'BYKI OBD plugs into the standard OBD2 port, and the BYKI app only reads data unless you choose to clear fault codes. Your car’s warranty terms come from the car maker or dealer, so if you are unsure, ask them before you use any OBD2 adapter.',
      },
      {
        id: 'damage',
        q: 'Can BYKI damage my car?',
        a: 'The BYKI app only reads data from the car. The only change it can make is to clear fault codes, and only when you choose to.',
      },
      {
        id: 'abs',
        q: 'Can BYKI read ABS and airbag faults?',
        a: 'No. BYKI reads the engine and emissions computers, which are the systems OBD2 covers. {fact:scope.notRead}',
      },
      {
        id: 'mechanic',
        q: 'Does BYKI replace a mechanic?',
        a: 'No. BYKI shows you what your car has reported and explains it. A mechanic is still needed to find the cause and repair it.',
      },
      {
        id: 'certified',
        q: 'Is BYKI OBD certified?',
        a: '{fact:adapter.certification}', // hidden until Q1 is true
      },
    ],
    // Until orders are taken, the way to buy is the BYKI Community (ruling C29). [new]
    order: {
      id: 'order',
      q: 'How do I order BYKI OBD?',
      a: 'Orders open soon. Until then, join the [BYKI Community](/community) on WhatsApp for faster updates.',
      before: 'Orders open at {time}\u00A0MYT on {date}. Until then, join the [BYKI Community](/community) on WhatsApp for faster updates.', // [new] before_open, {time} and {date} from opensAt, as /community writes them
    },
    // [open] The price from /api/store; the launch wording follows 03b §2.5 (dated, never a struck-through price).
    price: {
      id: 'price',
      q: 'How much does BYKI OBD cost?',
      a: 'BYKI OBD costs {price}.',
      launch: 'BYKI OBD costs {price}, the launch price, until {until}. After that it costs {next}.',
      when: '{date}, {time}\u00A0MYT', // [new] {until}, in Malaysia time, as 03b §2.5 writes it; a no-break space keeps MYT with the time
    },
  },

  // [open] 03b §6.9 "Ordering and delivery", shown while orders are being taken.
  orders: {
    h: 'Ordering and delivery',
    items: {
      how: {
        q: 'How do I order?',
        a: 'Fill in the [order form](/order) with your delivery address, then pay online by FPX online banking or e-wallet. Your receipt is sent by email.',
      },
      methods: {
        q: 'Which payment methods can I use?',
        a: 'You can pay by {methods}. {fact:payment.credentials}',
      },
      delivery: {
        q: 'How much does delivery cost?',
        a: 'Delivery costs {west} in Peninsular Malaysia and {east} to Sabah, Sarawak and Labuan, for one order. We deliver across Malaysia.',
      },
      receipt: {
        q: 'Will I get a receipt?',
        a: 'Yes. We email your receipt as soon as your payment is confirmed. Keep it: it is your proof for warranty claims.',
      },
      failed: {
        q: 'My payment failed, or I am not sure it went through.',
        a: 'We email your receipt as soon as your payment is confirmed. If money left your account and no receipt has arrived, do not pay again: [contact us](/support#contact) with your order number.',
      },
      cancel: {
        q: 'Can I cancel my order?',
        a: 'Yes, until we dispatch it, for a full refund.',
        link: 'Returns and refunds',
      },
      workshop: {
        q: 'Can a workshop order here?',
        a: 'This website sells to drivers, up to {max} per order. Workshops, please [contact us](/support#contact).',
      },
    },
    // Payment methods as /api/store names them. [new]
    methods: {
      FPX: 'FPX online banking',
      ewallet: 'e-wallet', // [new] the developer's payment service (src/commerce/ordering.js storeAnswer)
      bank_transfer: 'bank transfer',
      duitnow: 'DuitNow',
    },
    or: ' or ', // [new] joins the last two payment methods
    days: '{from} to {to}', // [new] a range of working days
  },

  setup: {
    h: 'Setting up',
    paths: {
      start: 'Getting started',
      connect: 'Connecting to the adapter',
    },
    app: {
      h: 'The BYKI app',
      items: [
        {
          id: 'download',
          q: 'Where can I download the app?',
          a: 'The BYKI app is coming to Google Play. Join the [BYKI Community](/community) to hear first.', // C55's store line, with its action, while no store link is set; Google Play only (the owner, 1 January 2027, item 11)
          iphone: 'On iPhone? The iPhone app is in testing before its App Store release: [join as a tester](/iphone).', // the tester line (item 11): under the answer or the links while site.appStore is empty
          // Once a store link is set (site.appStore, site.playStore), the answer is the links that are set, as text,
          // App Store first, in the badges' own words (docs/revamp/build/badges.md §4 and §8). C47: no badge here.
          stores: {
            appStore: 'Download on the App Store',
            playStore: 'Get it on Google Play',
          },
        },
        {
          id: 'account',
          q: 'Do I need an account or an internet connection?',
          a: '{fact:app.account}. {fact:app.offline}. You only need internet to send a question on WhatsApp.', // [C5] hidden until both are confirmed (Q8)
        },
        {
          id: 'languages',
          q: 'Which languages does the app support?',
          a: '{fact:app.languages}. You can change the language in Settings.',
        },
        {
          id: 'storage',
          q: 'Where are my check results stored?',
          a: '{fact:app.storage}. {fact:app.delete}.',
        },
      ],
    },
    adapter: {
      h: 'The BYKI OBD adapter',
      items: [
        {
          id: 'plugged-in',
          q: 'Can I leave the adapter plugged in?',
          a: 'The OBD2 port has power even when the engine is off, so the adapter uses a little battery power while the car is parked. If the car will be parked for more than a few days, unplug it.',
        },
        {
          id: 'two-phones',
          q: 'Can two phones use the adapter at the same time?',
          a: 'No. The adapter connects to one phone at a time. Disconnect the first phone before you connect another.',
        },
      ],
    },
  },

  connection: {
    h: 'Connection problems',
    paths: {
      'not-found': '{fact:adapter.bluetoothName} does not appear in the list',
      pin: 'My phone asks for a PIN', // [new] the guide's item (launch fixes §7)
      'no-response': 'BYKI connects, but the car does not respond',
      drops: 'The connection drops while driving',
    },
    items: [
      {
        id: 'not-found',
        q: 'My phone cannot find the adapter. What should I do?',
        a: 'Unplug the adapter, plug it in again, wait five seconds and search again in the BYKI app, not in your phone’s Bluetooth settings. The adapter appears there as {fact:adapter.bluetoothName}.',
        link: 'Troubleshooting',
      },
    ],
  },

  results: {
    h: 'Reading results',
    paths: {
      results: 'Understanding the results',
      'not-checked': 'Some systems show Not checked',
      'code-returns': 'A fault code came back after I cleared it',
      'light-no-code': 'The check-engine light is on but BYKI finds no fault code',
      codes: 'Type your own code',
    },
    items: [
      {
        id: 'clearing',
        q: 'Will clearing a fault code fix my car?',
        a: 'No. Clearing removes the code and turns off the check-engine light. If the fault is still present, both will return.',
      },
    ],
  },

  warranty: {
    h: 'Lifetime warranty on BYKI OBD',
    lead: 'BYKI OBD comes with a lifetime warranty. The [warranty page](/warranty) gives our promise and how to make a claim.', // request legal-002
    returns: 'Returns and refunds',
  },

  // #contact is always on the page: the footer and /contact lead here. Each row hides while its fact is empty;
  // with neither email nor phone set, the status panel says so, with one action (rulings 16 and C55; plan 3.5).
  // WhatsApp later (03b §6.9).
  contact: {
    h: 'Contact us',
    lead: 'For help with the app, your adapter or an order.',
    email: 'Email', // [new] row label
    phone: 'Phone', // [new] row label
    whatsapp: 'WhatsApp', // the link's hidden name before the number (site.whatsapp; the owner, 1 January 2027); the mark shows it
    hours: 'Support hours', // [new] row label
    emailValue: '{fact:company.email}',
    phoneValue: '{fact:company.phone}',
    hoursValue: '{fact:company.hours}',
    status: {
      // R3 (the owner's item 4, 1 January 2027): the heading "Support contact details are not published yet." is gone.
      action: 'Join the BYKI Community', // C55: the panel's one action, to /community
    },
  },
};
