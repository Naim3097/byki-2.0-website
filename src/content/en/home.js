// Home words (English). Owner: the Home page builder. Shape: 07 §6.2 and docs/revamp/build/contracts.md.
// Plain data only. {fact:id} is filled at build time from src/content/facts.js; a line whose fact is empty
// arrives as null and is hidden (ruling 16).
// Source: 03b §6.1 ("The reveal"), with rulings 14 and 15, C5 (claims without a fact stay out), C10 and C20
// (the quick check prints no year threshold and invents no cars), C16 (the band line), C19 and C21.
// The old site's lines kept by 03 §5 (772ca36 src/content/en.js): home.check, home.codes, home.close.h,
// home.start.link, app.scope (patched), obd2.light.h, adapter.fitting.link, connector.plain and support.car's
// question.
// [new] marks an interface string no document supplies (ruling C21).
// Ruling C37 (iOS is ready, 31 December 2026): phones are named only through {fact:app.platforms} and
// {fact:app.android}, so a change of store state (the two-store rule, plan §2.8) never touches this file. The
// title names no platform for the same reason. The hero's iPhone limit and the ledger's iPhone row are gone.
export default {
  meta: {
    title: 'BYKI OBD | OBD2 car scanner and free app',
    description: 'Plug BYKI OBD into your petrol, diesel or hybrid car’s OBD2 port. The free BYKI app reads engine fault codes and explains them in plain English or Malay.',
    ogAlt: 'BYKI. Kereta anda ada suara. (Your car has a voice.) A green light arrow on black.',
    ogLine: 'Kereta anda ada suara.',
    ogLit: 'ada suara.',
    updated: '2026-12-31',
  },

  // 1. Hero (R1+ launch hero, plan §4.1 §1; the visual pass of 31 December 2026: the owner's photo of the hand
  // holding BYKI OBD). The promise stays Malay on both versions (ruling 14); the page sets lang="ms" on it. The
  // line is plan §4.1's 20 words; the requirement line is C37's; no limit line follows it. alt: the photo's
  // (assets-src/home/hero-hand.json). The phone and its app.screens note moved to #why with the app screen.
  hero: {
    title: 'Kereta anda ada suara',
    lit: 'ada suara',
    lead: 'Plug in BYKI OBD and the free app explains what the check-engine light means, in plain English or Bahasa Malaysia.',
    req: '{fact:adapter.cars}\u00A0· Works with {fact:app.platforms}\u00A0· {fact:app.languages}', // a no-break space keeps each dot at the end of its line
    alt: 'A hand holding up the BYKI OBD adapter',
  },

  // 2. #why (graphite, plan §4.1 §2): an H2 and one line, answer first; the angle is arriving at the workshop
  // knowing what the engine's codes say, never that workshops are dishonest. pins: the four systems a check
  // covers, as HTML. What the light means (and the flashing light) stays on /obd2#light. screen: the one phone's
  // alt (the results-open design screen, C23, C53; it keeps C23's prefix). The design-image note under it is gone.
  why: {
    title: 'Arrive knowing what your engine’s codes say',
    text: 'The light gives no reason. BYKI reads the codes and explains common ones.',
    pins: '{fact:check.systems}',
    screen: 'Design image of the BYKI app: the Check Results screen, cooling and battery opened',
  },

  // 3. The story (paper, plan §4.1 §3): the method line as three columns (headings English on both versions until
  // N-1 is approved, 03b §3), each with one line of at most 15 words and its proof. The page keeps the old ids.
  // The check's duration comes only from {fact:check.time} (C57); the code card's limit line is codes.limit.
  story: [
    {
      title: 'Plug in',
      text: 'BYKI OBD fits the OBD2 port under your dashboard.',
      port: 'OBD2 port with pins 4, 5 and 16 highlighted',
    },
    {
      title: 'Scan',
      text: 'A check takes {fact:check.time}.',
    },
    {
      title: 'Understand',
      text: 'Common fault codes in plain words.',
      limit: '{fact:codes.limit}',
    },
  ],

  // 4. Ask a mechanic: the page's one band (plan §4.1 §4). Ruling C5: not "a partner workshop", not "free".
  // screen: the alt text of the app's Ask a mechanic design screen in the band's phone (assets-src/app/
  // screen-ask.json, C23's prefix). It replaced the MessageCard (owner feedback, 31 December 2026); the card's
  // words (To, A mechanic, the sample question) are on the screen itself.
  // The ledger (what you get, what BYKI reads) is gone (C51): its content lives on /adapter#reads and
  // /how-it-works#limits, and #get keeps the two limits in every state.
  ask: {
    line: 'Know before you go',
    title: 'Take your check to your mechanic',
    text: 'Ask a mechanic in the BYKI app writes a WhatsApp message with your check attached, if you choose. {fact:ask.send}',
    screen: 'Design image of the BYKI app: Ask a mechanic, a WhatsApp message to a mechanic with this check attached',
  },

  // 5. Will it work (#fits, mist), with the quick check. Fields and verdicts from 03b §6.3. The quick check answers
  // only what fuel and an unknown year decide; a petrol car with a year gets its answer on /compatibility,
  // where the threshold year and the tested cars live (rulings C10 and C20).
  fit: {
    title: 'Will BYKI work with my car?',
    // The phone sentences follow C37's requirement block; the iPhone line ({fact:app.ios}) is never inside it.
    // R1+ (plan §4.1 §5, about 35 words): the rule only. The fuels that are not supported and the hybrid line are the
    // quick check's verdicts and /compatibility's; the phone requirements are the hero's line, #get's and /adapter's.
    text: 'BYKI works with petrol, diesel and hybrid cars that support OBD2.', // the owner's compatibility file, 1 January 2027
    guide: 'Read the full guide', // the old site's home.start.link, kept by 03 §5.2 (ruling 4)
    form: {
      make: 'Make',
      year: 'Year',
      fuel: 'Fuel',
      choose: 'Choose',
      makes: ['Perodua', 'Proton', 'Audi', 'BMW', 'BYD', 'Chery', 'Ford', 'GWM', 'Honda', 'Hyundai', 'Isuzu', 'Kia', 'Lexus', 'Mazda', 'Mercedes-Benz', 'MINI', 'Mitsubishi', 'Nissan', 'Peugeot', 'Subaru', 'Suzuki', 'Toyota', 'Volkswagen', 'Volvo'], // the owner's item 9 (1 January 2027): the same names as verdict.js FIRST_MAKES
      otherMake: 'Other make',
      unknownYear: 'I don’t know',
      fuels: {
        petrol: 'Petrol',
        diesel: 'Diesel',
        hybrid: 'Hybrid, including plug-in',
        ev: 'Fully electric',
      },
      // R3 (the owner, 1 January 2027, item 4): the form's "Nothing you choose here is saved or sent." note is gone.
    },
    verdict: {
      notSupported: 'Not supported',
      ask: 'Check with us first', // the checker's word for a car to ask about (compatibility.js verdict.words.ask)
      ev: 'Fully electric cars have no engine computer for BYKI to read.',
      unknown: 'Without the year, we cannot tell. The year is on your car’s ownership certificate (geran).',
      next: 'A workshop with the right scan tool can check this car.',
    },
  },
};
