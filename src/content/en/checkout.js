// Words for the checkout route (English), "The counter". Owner: the commerce UI builder; meta by the foundation. Shape:
// 07 §6.2 and docs/revamp/build/contracts.md.
// Plain data only. {fact:id} is filled at build time from src/content/facts.js; {name} at run time.
// Lines marked [NR] need a native Malay speaker (03b §8); [new] marks a line no document gives word for word (ruling C21).
// Sources: 05 §3.2 (the order of the page, fields, errors and server errors; ruling C11: 05's English wins over 03b for
// checkout), 03b §6.2 (why we ask, correcting details; the buy module's states C to F), 05 §3.1 (the closed page; the
// price block's tax, delivery and payment lines), rulings C29, C30 and C37 (the requirement block before you buy and
// the confirmation; no line depends on the visitor's device). The pre-launch block and the two limits are in
// commerce.js; the buy module's live states, the early access form and the delivery lines are here, at the end.
// Meta source: Title 03 §6.2; description new and the same in every commerce state.
export default {
  meta: {
    title: 'Checkout | BYKI',
    description: 'The BYKI OBD checkout. When ordering is open, you check your order, enter delivery details and pay.', // R1 (ORCH-to-BUY): true for LeanX and for bank transfer
    ogAlt: 'BYKI. Kereta anda ada suara. (Your car has a voice.) A green light arrow on black.',
    updated: '2026-12-29',
  },
  title: 'Checkout',
  // Not open (closed, before_open, waitlist, unknown): 05 §3.1's plain page, then C29's pre-launch lines and actions.
  closed: {
    heading: 'Checkout is not open',
    text: 'You cannot buy BYKI OBD on this website yet. You have not been charged for anything.',
    // C29's two reasons and its secondary action, under the opening line (moved here from commerce.js: only this page uses it).
    note: 'Until then, join the BYKI Community for faster updates, or check whether BYKI works with your car.', // [new]
  },
  // Paused, sold out and all reserved add this to the state's words (05 §3.1: "Same text; no form").
  notCharged: 'You have not been charged for anything.', // [new]
  inProgress: 'You have an order in progress: {orderNo}.',
  inProgressLink: 'See its status',
  sumLine: '{qty} × {name} · Total {total}',
  before: {
    heading: 'Before you buy',
    // The requirement block (ruling C37): the car and the phones, then the Android line and the iPhone line, each on
    // its own line; the iPhone line is hidden while app.ios is empty. The confirmation below refers to these lines.
    text: 'BYKI works with petrol, diesel and hybrid cars that support OBD2, and with {fact:app.platforms}.',
    android: 'Android: {fact:app.android}.',
    iphone: 'iPhone: {fact:app.ios}.',
    link: 'Check your car',
  },
  details: {
    heading: 'Your details',
    name: 'Full name',
    nameHint: 'As it should appear on the parcel',
    email: 'Email',
    emailHint: 'We send your receipt here',
    phone: 'Mobile number',
    phoneHint: 'For the courier, for example 012 345 6789',
  },
  address: {
    heading: 'Delivery address',
    line1: 'Address line 1',
    line2: 'Address line 2',
    postcode: 'Postcode',
    city: 'Town or city',
    state: 'State',
    choose: 'Choose your state',
  },
  // The 16 states and federal territories as ISO 3166-2:MY codes (05 §6.4; server/commerce/shipping.js).
  states: [
    { value: 'MY-01', label: 'Johor' },
    { value: 'MY-02', label: 'Kedah' },
    { value: 'MY-03', label: 'Kelantan' },
    { value: 'MY-14', label: 'Kuala Lumpur' },
    { value: 'MY-15', label: 'Labuan' },
    { value: 'MY-04', label: 'Melaka' },
    { value: 'MY-05', label: 'Negeri Sembilan' },
    { value: 'MY-06', label: 'Pahang' },
    { value: 'MY-08', label: 'Perak' },
    { value: 'MY-09', label: 'Perlis' },
    { value: 'MY-07', label: 'Pulau Pinang' },
    { value: 'MY-16', label: 'Putrajaya' },
    { value: 'MY-12', label: 'Sabah' },
    { value: 'MY-13', label: 'Sarawak' },
    { value: 'MY-10', label: 'Selangor' },
    { value: 'MY-11', label: 'Terengganu' },
  ],
  summary: {
    heading: 'Order summary',
    line: '{name} × {qty}',
    delivery: 'Delivery',
    deliveryTo: 'Delivery to {zone}',
    deliveryLater: 'Shown after your postcode and state', // [new]
    total: 'Total',
    taxes: 'Includes all taxes. You pay exactly this amount.',
  },
  payline: {
    online: 'Payment: {methods}, on the secure page of our payment provider.',
    transfer: 'Payment: {methods}. We show the account details after you place the order.',
  },
  change: {
    online: 'Check your details. You can change them until you press Pay.',
    transfer: 'Check your details. You can change them until you place the order.', // [new] the transfer form's button
  },
  confirm: 'The phone that will run BYKI meets the phone requirements above, and the car is a petrol, diesel or hybrid car that supports OBD2.', // C37; the cars: the owner's compatibility file, 1 January 2027
  agree: {
    online: 'By paying, you agree to the [Terms of sale](/terms). Delivery, returns and the lifetime warranty are explained in [Shipping](/shipping), [Returns](/returns) and [Warranty](/warranty). We use your details only to deliver and support your order: read the [Privacy notice](/privacy).',
    transfer: 'By placing this order, you agree to the [Terms of sale](/terms). Delivery, returns and the lifetime warranty are explained in [Shipping](/shipping), [Returns](/returns) and [Warranty](/warranty). We use your details only to deliver and support your order: read the [Privacy notice](/privacy).',
  },
  pay: {
    online: 'Pay {total}',
    onlineNoTotal: 'Pay', // [new] S5: until the postcode and state give the delivery fee, Pay shows no figure
    transfer: 'Place order',
    busyOnline: 'Opening the secure payment page',
    busyTransfer: 'Placing your order',
  },
  under: 'You will pay on our payment provider’s secure page. BYKI never sees your banking password or card details.',
  why: 'We use these details to deliver your order, send your receipt and handle warranty claims. The courier receives your name, phone number and address. [Privacy policy](/privacy)',
  questions: 'Questions before you buy? Email {fact:company.email}.',
  hp: 'Leave this field empty', // [new] the hidden honeypot's label (05 §9.5)
  errors: {
    heading: 'Check these details',
    qty: 'You can order up to {max} adapters at a time.',
    name: 'Enter your full name.',
    email: 'Enter an email address like name@example.com.',
    phone: 'Enter a Malaysian phone number, for example 012 345 6789.',
    line1: 'Enter the first line of your address.',
    line2: 'Make the second line of your address shorter.', // [new] more than 120 characters
    postcode: 'Enter a 5-digit Malaysian postcode.',
    city: 'Enter your town or city.',
    state: 'Choose your state.',
    zoneEast: 'This postcode is in Sabah, Sarawak or Labuan, but the state you chose is in Peninsular Malaysia. Check the postcode or the state.',
    zoneWest: 'This postcode is in Peninsular Malaysia, but the state you chose is in Sabah, Sarawak or Labuan. Check the postcode or the state.',
    confirm: 'Tick this box to confirm BYKI will work with the phone and the car.',
  },
  // Answers from POST /api/orders (05 §3.2). Each says whether money moved.
  server: {
    priceChanged: {
      heading: 'The price has changed',
      launch: 'The launch price ended at {time}\u00A0MYT on {date}. The adapter is now {price}. Your new total is {total}. Check it before you pay.',
      other: 'The total is now {total}. Check it before you pay.',
    },
    soldOut: {
      heading: 'Sold out',
      text: 'The last units were bought while you were checking out. You have not been charged.',
    },
    fewer: {
      heading: 'Fewer units left',
      text: 'Only {n} adapters are left. Lower the quantity to continue.',
    },
    limit: {
      heading: 'Launch limit reached',
      text: 'During the launch price each customer can buy up to {cap} adapters. Your other orders already include {n}.',
    },
    closed: {
      heading: 'Orders are not open',
      text: 'Orders are not open right now. You have not been charged.',
    },
    zone: {
      heading: 'We cannot deliver there yet',
      text: 'We do not deliver to Sabah, Sarawak or Labuan yet. You have not been charged.',
    },
    provider: {
      heading: 'The payment page did not open',
      text: 'We could not reach the payment provider. You have not been charged. Try again in a minute.',
    },
    // The per-address limits (a 429 without a scope).
    rate: {
      heading: 'Too many attempts',
      text: 'Too many attempts from this connection. Wait {minutes} minutes and try again.',
      textOne: 'Too many attempts from this connection. Wait {minutes} minute and try again.', // [new] when {minutes} is 1
    },
    // The per-email limit (a 429 with scope 'email'): the same connection can still order with another address.
    rateEmail: {
      heading: 'Too many attempts',
      text: 'Too many order attempts with this email address in the last hour. Wait {minutes} minutes and try again.', // [new]
      textOne: 'Too many order attempts with this email address in the last hour. Wait {minutes} minute and try again.', // [new] when {minutes} is 1
    },
    network: {
      heading: 'We could not reach BYKI',
      text: 'Check your connection and try again. Trying again with the same details does not make a second order.', // R1 (ORCH-to-BUY): true for both methods: the same details keep the Idempotency-Key, and the server replays it
    },
    other: {
      heading: 'Something went wrong on our side', // [new]
      text: 'You have not been charged. Try again in a minute.', // [new]
    },
    retry: 'Try again',
  },
  // The buy module's live states, the early access form, and the delivery and payment-method lines (moved from
  // commerce.js so that Home's first load carries only the closed state's words: request home-001). /checkout loads
  // them with the page; the buy module and the next-action bar on Home and /adapter load them after hydration, and
  // only while the commerce hint is open (src/commerce/BuyModule.jsx, useLive).
  buy: {
    // The purchase section's one polite announcement when the state changes on an open page (ruling C38).
    announce: {
      early: 'Early access has started.', // [new] audit 14 §3.9
      open: 'Ordering is open.', // [new]
    },
    // The purchase section when GET /api/store failed (plan 3.5): locked, with Try again.
    locked: {
      error: 'We could not check whether ordering is open.', // [new] audit 14 §3.9
      retry: 'Try again',
    },
    // before_open: the pre-launch block's opening lines (ruling C29; C30 for early). {time} and {date} come from opensAt and
    // earlyAccessAt. Used by the buy module's live chunk and by this page.
    opening: {
      when: 'Orders open at {time}\u00A0MYT on {date}.',
      early: 'BYKI Community members can order from {time}\u00A0MYT on {date}, with the code shared in the group.',
    },
    paused: {
      heading: 'Ordering is paused',
      text: 'We have paused new orders for a short time. Orders that are already paid are not affected.',
      contact: 'Questions about an order? [Contact us](/support#contact)',
    },
    soldOut: {
      heading: 'Sold out',
      text: 'BYKI OBD is sold out for now.', // R1 (ruling of about 12:20): no restock is confirmed, so no promise of one
    },
    allReserved: {
      heading: 'All units are in checkout',
      // 05 §3.1 without its "30 minutes": a bank transfer holds its unit for longer.
      text: 'Every remaining unit is in an order that is being paid. Units from orders that are not paid in time come back here, so check again later.',
    },
    // Paused, sold out and all reserved (03b states E and F).
    stateActions: {
      primary: 'Check compatibility',
      secondary: 'Try the demo',
    },
    // open and early_access: the price block (03b states C and D).
    open: {
      heading: 'Buy BYKI OBD',
      label: 'BYKI OBD',
      launch: 'Launch price until {date}, {time}\u00A0MYT. From {nextDate}: {nextPrice}.',
      launchOnly: 'Launch price until {date}, {time}\u00A0MYT.', // [new] a launch window with no price after it
      ended: 'The launch price ended on {date} at {time}\u00A0MYT.',
      qty: 'Quantity',
      fewer: 'Fewer',
      more: 'More',
      max: 'Up to {max} per order',
      primary: 'Buy BYKI OBD',
      included: 'See what is included',
      bar: 'Buy · {price}',
    },
    rows: {
      total: 'You see the total, with delivery, before you pay.',
      taxes: 'Prices include all taxes.',
      warranty: 'Lifetime warranty on the adapter. [Warranty terms](/warranty)',
      refund: 'Full refund if it does not work with your car: return it within {fact:refund.window} of delivery. [Returns and refunds](/returns)', // [new] shorter than the compatibility page's line
      payOnline: 'Pay by {methods}, on our payment provider’s page. {fact:payment.credentials}',
      payTransfer: 'Pay by {methods}. We show the account details after you place the order.',
    },
  },
  // Early access for the BYKI Community (ruling C30): the code form in the buy module and on /checkout.
  early: {
    heading: 'Early access for the BYKI Community',
    text: 'Members can order now with the code shared in the group. Everyone can order from {time}\u00A0MYT on {date}.',
    field: 'Early access code',
    button: 'Use code',
    busy: 'Checking the code', // [new]
    wrong: 'That code did not work. Check it in the group and try again.',
    tooMany: 'Too many tries. Wait a few minutes, then try again.',
    empty: 'Enter the code shared in the group.', // [new]
    offline: 'We could not check the code. Check your connection and try again.', // [new]
    accepted: 'Code accepted. You can order now.', // [new]
    secondary: 'Join the BYKI Community',
    order: 'Order with your code',
  },
  // Delivery lines from /api/store's shipping (05 §3.1, §3.2); {fee} and {days} are filled at run time.
  delivery: {
    west: 'Delivery to Peninsular Malaysia: {fee}.',
    east: 'Delivery to Sabah, Sarawak and Labuan: {fee}.',
    days: 'Usually {days} working days after dispatch.',
    range: '{min} to {max}',
    noEast: 'We do not deliver to Sabah, Sarawak or Labuan yet.',
    noWest: 'We do not deliver to Peninsular Malaysia yet.', // [new]
    zones: {
      west: 'Peninsular Malaysia',
      east: 'Sabah, Sarawak and Labuan',
    },
  },
  // Payment-method words for the codes /api/store returns, so only what the account has is listed (ruling C11: the
  // gateway is never named; 03b §4.8 payment.methods).
  methods: {
    FPX: 'FPX online banking',
    bank_transfer: 'bank transfer',
    duitnow: 'DuitNow transfer',
    join: '{a} or {b}',
  },
};
