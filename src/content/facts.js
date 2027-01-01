// Every product fact and number the site may state (03b §4). Words files never type a fact: they write
// {fact:<id>}, and tools/vite/content.mjs fills it at build time in the file's language. The browser
// never downloads this file.
//
// Shape: { en, ms, source, status, checked, shown }
//   status: 'confirmed' | 'provisional' | 'owner' | 'never'
//   - owner facts stay EMPTY until the owner supplies them; an empty fact hides every line that uses
//     it ("empty hides", 03b §4.1 rule 2). Never put a placeholder here.
//   - provisional facts render only where 03b allows; the check lists them for the owner before go-live.
//   - never: the site does not state it, whatever the value.
//   site: the value is read from src/site.config.js (one place for company details; the server reads
//   the same file). en and ms are then left out.
//   proposed: wording the planning documents give but the site may not say yet (ruling C5: claims
//   without the owner's confirmation stay out). Never rendered; the owner confirms it, then it moves to
//   en and ms with its source.
// Every change records its source and date in `checked`.
// Commerce numbers (prices, dates, fees, stock, limits) are not facts: they live in
// server/config/commerce.js and reach pages from /api/store (05 §5.1). The rows of 03b §4.8 that are
// rules or wording, not numbers, are kept below.

const C = 'confirmed';
const P = 'provisional';
const O = 'owner';
const N = 'never';
const D = '2026-12-29';
const D31 = '2026-12-31'; // ruling C37: iOS is ready
const D1 = '2027-01-01'; // the owner, 1 January 2027, item 11: the iPhone app is in testing, with a tester programme

// The Android requirement (task facts; D25), shared by app.android and its R1 alias app.phone (ruling C37).
const ANDROID = {
  en: 'Android 7.0 or newer, with Google Play and Bluetooth LE',
  ms: 'Android 7.0 ke atas, dengan Google Play dan Bluetooth LE', // [NR] R3 Malay rewrite (13-malay-voice): "ke atas", as Malaysians state a minimum
};

export const facts = {
  // 4.2 Company
  'company.name': { site: 'company', source: 'src/site.config.js (company); task facts', status: C, checked: D, shown: 'Footer, About, legal pages, receipts' },
  'company.role': {
    en: 'We sell the BYKI OBD adapter and make the BYKI app.',
    ms: 'Kami menjual adapter BYKI OBD dan membina app BYKI.', // [NR] R3 Malay rewrite: the owner's terms (13-malay-voice §3 line 48)
    source: 'Owner (D5); launch fixes §9', status: C, checked: D, shown: 'About, meta descriptions',
  },
  'company.country': {
    en: 'BYKI Auto Tech Sdn Bhd is a Malaysian company.',
    ms: 'BYKI Auto Tech Sdn Bhd ialah syarikat Malaysia.',
    source: 'Company registration', status: C, checked: D, shown: 'About',
  },
  'company.origin': { en: '', ms: '', source: 'Task facts; Trade Descriptions Act s.6(1)', status: N, checked: D, shown: 'Nowhere. If the owner asks, only the exact place printed on the packaging' },
  'company.registration': { site: 'registration', source: 'Q2', status: O, checked: D, shown: 'Footer, About, Terms, receipts. Required before any sale' },
  'company.address': { site: 'address', source: 'Q2', status: O, checked: D, shown: 'Footer, About, Terms, Contact. Required before any sale' },
  'company.email': { site: 'email', source: 'Q2; D20', status: O, checked: D, shown: 'Contact, footer, legal pages, emails' },
  'company.phone': { site: 'phone', source: 'Q2', status: O, checked: D, shown: 'Contact, footer, legal pages' },
  'company.hours': { en: '', ms: '', source: 'Owner', status: O, checked: D, shown: 'Contact. The line reads "Support hours: ..." once set' },
  'company.whatsapp': { site: 'whatsapp', source: 'The owner, 1 January 2027 (016-333 6301)', status: C, checked: '2027-01-01', shown: 'Contact only, never ordering' },
  'company.dpo': { en: '', ms: '', source: 'D29; 08 F8', status: O, checked: D, shown: 'Privacy. "Data protection officer: name or role, email" once set' },

  // 4.3 BYKI OBD, the adapter
  'adapter.name': { en: 'BYKI OBD', ms: 'BYKI OBD', source: 'Owner', status: C, checked: D, shown: 'Everywhere' },
  'adapter.type': { en: 'Bluetooth OBD2 adapter', ms: 'adapter OBD2 Bluetooth', source: 'en.js:364', status: C, checked: D, shown: 'Product H1, meta' }, // [NR] R3 Malay rewrite: the owner's word (13-malay-voice §3 line 11)
  'adapter.cars': { en: 'For petrol, diesel and hybrid cars that support OBD2', ms: 'Untuk kereta petrol, diesel dan hibrid yang menyokong OBD2', source: "The owner's compatibility file (BYKI_WEBSITE_COMPATIBILITY_AND_PROTOCOLS.md), 1 January 2027: BYKI works with cars that support OBD2 and have the standard 16-pin port. Before: petrol cars only (task facts; the printed manual)", status: C, checked: D1, shown: 'Product, buy module, checker, partner pages' }, // [NR]
  'adapter.connector': { en: 'OBD2, 16-pin (SAE J1962)', ms: 'OBD2, 16 pin (SAE J1962)', source: 'en.js:395; the OBD2 standard', status: C, checked: D, shown: 'Spec table' },
  // Ruling C5: "No battery and no cable" stays out until confirmed; the old site's line is used.
  'adapter.power': {
    en: 'It takes power from the car.',
    ms: 'Adapter ini mendapat kuasa daripada kereta.', // [NR] R3: no sentence starts with "Ia"
    proposed: { en: 'From the car’s OBD2 port. No battery and no cable', ms: 'Daripada port OBD2 kereta. Tiada bateri dan tiada kabel' },
    source: '772ca36 src/content/en.js:172 and ms.js:171 (ruling C5); 03b §4.3 wording proposed', status: C, checked: D, shown: 'Product, spec table',
  },
  'adapter.voltage': { en: '9 to 24 V DC', ms: '9 hingga 24 V DC', source: 'Manual: DC 9 to 24 V', status: C, checked: D, shown: 'Spec table only' },
  'adapter.radio': {
    en: 'Bluetooth LE and Classic Bluetooth, 2402 to 2480 MHz',
    ms: 'Bluetooth LE dan Bluetooth Klasik, 2402 hingga 2480 MHz',
    source: 'Manual; task facts', status: C, checked: D, shown: 'Spec table only, with the note "The BYKI app connects by Bluetooth LE"',
  },
  'adapter.appName': {
    en: 'Shows as OBDBLE in the BYKI app',
    ms: 'Muncul sebagai OBDBLE dalam app BYKI', // [NR] R3
    source: 'Task facts', status: C, checked: D, shown: "Fitting, Guide, Support, spec. Recheck the release app's connect list (Q8)",
  },
  'adapter.bluetoothName': { en: 'OBDBLE', ms: 'OBDBLE', source: 'Task facts (as adapter.appName)', status: C, checked: D, shown: "The demo's connect list and connect steps. Recheck the release app's connect list (Q8)" },
  'adapter.pin': { en: 'No PIN needed in the BYKI app', ms: 'Tiada PIN diperlukan dalam app BYKI', source: 'Task facts', status: C, checked: D, shown: 'Home chapter 1, fitting' }, // [NR] R3
  'adapter.classic': {
    en: 'Classic Bluetooth name OBDII, PIN 1234 or 0000',
    ms: 'Nama Bluetooth Klasik OBDII, PIN 1234 atau 0000',
    source: 'Task facts', status: C, checked: D, shown: 'Troubleshooting only (Guide, Support). Never a setup step',
  },
  'adapter.lights': { en: 'Three lights: Power, OBD and Link', ms: 'Tiga lampu: Power, OBD dan Link', source: 'en.js:36, 372-376', status: P, checked: D, shown: 'Product "lights" section, Support. The retail unit is unconfirmed (Q7)' },
  'adapter.commandSet': { en: 'ELM327 compatible', ms: 'serasi dengan ELM327', source: "The owner's compatibility file (BYKI_WEBSITE_COMPATIBILITY_AND_PROTOCOLS.md), 1 January 2027, block 9 (Connection: \"BYKI OBD, ELM327 compatible command set\"). Before: en.js:401; 06 C7, held back by ruling C5", status: C, checked: D1, shown: 'Spec table and the Support answer about other apps' }, // [NR] lower case: it sits inside the Support sentence
  'adapter.protocols': { en: 'CAN (ISO 15765-4), KWP2000 (ISO 14230-4), ISO 9141-2, SAE J1850 PWM and VPW, selected automatically', ms: 'CAN (ISO 15765-4), KWP2000 (ISO 14230-4), ISO 9141-2, SAE J1850 PWM dan VPW, dipilih secara automatik', source: "The owner's compatibility file (BYKI_WEBSITE_COMPATIBILITY_AND_PROTOCOLS.md), 1 January 2027, block 9: all five OBD2 protocols, found automatically when BYKI connects. Before: 06 C6; launch fixes §8", status: C, checked: D1, shown: 'Spec table' }, // [NR]
  'adapter.size': { en: '', ms: '', source: 'Q7 (moved from site.config.js)', status: O, checked: D, shown: 'Spec table (hidden while empty)' },
  'adapter.weight': { en: '', ms: '', source: 'Q7 (moved from site.config.js)', status: O, checked: D, shown: 'Spec table (hidden while empty)' },
  'adapter.temperature': { en: '', ms: '', source: 'Q7 (moved from site.config.js)', status: O, checked: D, shown: 'Spec table (hidden while empty)' },
  'adapter.box': { en: '', ms: '', source: "Q7. The kit's box and quick-start card are a design, not a confirmed contents list", status: O, checked: D, shown: 'Buy module, spec table' },
  'adapter.variant': { en: '', ms: '', source: 'Q7; D3', status: O, checked: D, shown: 'No colour or variant named in copy' },
  'adapter.certification': { en: '', ms: '', source: 'Q1; 08 F6, F7', status: O, checked: D, shown: 'Buy module, spec table, Support. Never before issue, and no marks' },
  'adapter.warranty': {
    en: 'Lifetime warranty on the adapter',
    ms: 'Waranti seumur hidup untuk adapter', // [NR] R3
    source: 'Owner decision, 29 December 2026; D6', status: C, checked: D, shown: 'Every mention links to /warranty. Terms are the owner\'s (Q4)',
  },
  // The launch offer (the owner, 1 January 2027, Order page items 1 and 4): the first 1,000 orders get a lifetime
  // warranty, 1-to-1 replacement, and a refund if BYKI is not compatible with the car. Every offer line carries this
  // fact, so emptying it takes the offer off every page at once (src/commerce/LaunchOffer.jsx).
  'launch.orders': {
    en: '1,000',
    ms: '1,000',
    source: 'The owner, 1 January 2027 (Order page, items 1 and 4): the first 1,000 orders get a lifetime warranty, 1-to-1 replacement, and a refund if BYKI is not compatible with the customer car',
    status: C, checked: D1,
    shown: 'The launch offer block: the Order page (with the order counter) and the purchase sections (Home, /adapter, /community)',
  },
  'adapter.parked': {
    en: 'The OBD2 port has power even when the engine is off.',
    ms: 'Port OBD2 tetap ada kuasa walaupun enjin mati.', // [NR] R3 (13-malay-voice §3 line 27)
    source: 'en.js:417, 674', status: C, checked: D, shown: 'Care, Support',
  },
  'adapter.standby': { en: '', ms: '', source: '06 C9; Q10', status: O, checked: D, shown: 'Support. Needs a measurement of the current drawn while parked' },

  // 4.4 BYKI app
  // Ruling C5: "no subscription and no in-app purchases" stays out until the owner confirms it.
  'app.price': {
    en: 'Free. Nothing is locked.',
    ms: 'Percuma. Tiada apa-apa yang dikunci.',
    proposed: { en: 'Free, with no subscription and no in-app purchases', ms: 'Percuma, tanpa langganan dan tanpa pembelian dalam app' }, // [NR] R3: proposed only, never rendered
    source: 'Ruling C5 (the wording); app.open (task facts). Malay is new [NR]', status: C, checked: D, shown: 'Home, App, product',
  },
  'app.open': {
    en: 'Free for everyone. Nothing in the app is locked to BYKI OBD.',
    ms: 'Percuma untuk semua. Tiada apa-apa dalam app yang dikunci kepada BYKI OBD.', // [NR] R3
    source: 'Task facts', status: C, checked: D, shown: 'Product "Why", Support',
  },
  // Ruling C37: the site claims a platform only through these facts. A change of store state (the two-store
  // rule, plan §2.8) is a change of app.platforms and app.iphone (and app.iosDate), never of the words files.
  // The iPhone tester state (the owner, 1 January 2027, item 11): "BYKI is not yet fully ready for public iOS
  // release", so iPhone users join a tester programme on /iphone. The phones the app works with today are Android
  // phones; app.ios and app.iphone carry the iPhone line, each with its link to /iphone. At the App Store launch:
  // app.platforms and app.iphone go back to the "both" values of plan §2.8 case 1, app.ios becomes the minimum
  // version (owner input 9), and site.appStore is set (the badges, and the tester calls on /app hide).
  'app.platforms': {
    en: 'Android phones',
    ms: 'telefon Android', // [NR] lower case inside a sentence; the tables label it "Works with", so the cell reads as a value
    source: 'The owner, 1 January 2027, item 11: the iPhone app is in testing, "not yet fully ready for public iOS release", so the app works with Android phones today (plan §2.8: the platforms line names only what can be installed). Before: "Android phones and iPhone" (owner input 3, 31 December 2026; ruling C37). Malay [NR]',
    status: C, checked: D1, shown: 'The requirement block "Works with {fact:app.platforms}.": the purchase section, checkout, the checker, the App page and How It Works',
  },
  'app.android': {
    ...ANDROID,
    source: 'Task facts; D25 (the value of app.phone before ruling C37)', status: C, checked: D31,
    shown: 'The requirement block "Android: {fact:app.android}." (ruling C37)',
  },
  'app.ios': {
    en: 'In testing before its App Store release. [Join as a tester](/iphone)',
    ms: 'Sedang diuji sebelum dilancarkan di App Store. [Sertai sebagai penguji](/iphone)', // [NR]
    source: 'While the iPhone app is in testing (the owner, 1 January 2027, item 11): the tester line, with its link to the tester programme on /iphone. At the App Store launch: the minimum iOS version (owner input 9; ruling C37), written like app.android ("iOS <version> or newer"). Never typed in words: check_content fails on an iOS version. Malay [NR]',
    status: C, checked: D1,
    shown: 'The requirement block "iPhone: {fact:app.ios}.", always on its own line, never inside a required line, and the "iPhone" rows of the spec tables (Spec.jsx renders links)',
  },
  // Kept in R1 as working facts, removed in R2 once no file uses them (ruling C37): every {fact:app.phone} and
  // {fact:app.iphone} token in the words files and src/demo/sample-data.json stays true, and a page restored to
  // checkpoint A or B still builds (ruling C58).
  'app.phone': {
    ...ANDROID,
    source: 'Alias of app.android, with the same value (ruling C37). Task facts; D25', status: C, checked: D31,
    shown: 'Lines not yet rewritten to the requirement block, and the demo\'s phone row (check_demo) until R2',
  },
  'app.bluetooth': { en: 'Bluetooth 4.0 or newer', ms: 'Bluetooth 4.0 ke atas', source: '772ca36 en.js:478 and ms.js:477 (phone requirements, the Bluetooth row); request compatibility-004', status: C, checked: D, shown: 'Checker phone requirements (/compatibility#phone)' }, // [NR] R3: "ke atas", as app.android
  'app.iphone': {
    en: 'The iPhone app is almost ready: it is in testing before its App Store release. [Join as a tester](/iphone) to try it early.',
    ms: 'App iPhone hampir siap: ia sedang diuji sebelum dilancarkan di App Store. [Sertai sebagai penguji](/iphone) untuk mencubanya lebih awal.', // [NR]
    source: 'The owner, 1 January 2027, item 11: "clearly communicate that the iOS version is currently preparing for release", "avoid making it sound permanently unavailable", and invite iPhone users to the tester programme (/iphone). The answer to "Is there an iPhone app?". Before: "The BYKI app also works on iPhone." (plan §2.8 case 1, ruling C37), which goes back at the App Store launch. Malay [NR]',
    status: C, checked: D1,
    shown: 'The answer to "Is there an iPhone app?" (/adapter#iphone, /support#iphone), and the demo\'s phone row after {fact:app.phone} (check_demo)',
  },
  'app.languages': { en: 'English and Bahasa Malaysia', ms: 'Bahasa Malaysia dan Bahasa Inggeris', source: 'en.js:324', status: C, checked: D, shown: 'Everywhere' }, // [NR] R3: Bahasa Malaysia first on Malay pages (13-malay-voice §2.2 rule 12)
  'app.bmCodes': {
    en: 'The most common fault codes are explained in Bahasa Malaysia. Some less common codes are shown in English.',
    ms: 'Kod kerosakan yang paling biasa diterangkan dalam Bahasa Malaysia. Sesetengah kod yang kurang biasa dipaparkan dalam Bahasa Inggeris.',
    source: 'en.js:302; ms.js:301', status: P, checked: D, shown: 'App, Languages section. Release coverage (Q8)',
  },
  'app.account': { en: '', ms: '', proposed: { en: 'No account needed', ms: 'Tiada akaun diperlukan' }, source: 'en.js:333. Ruling C5: "without signing in" stays out until the owner confirms (Q8)', status: P, checked: D, shown: 'App, About, once confirmed' },
  'app.offline': { en: 'No internet needed to check your car', ms: 'Tiada internet diperlukan untuk menyemak kereta anda', source: "The owner's compatibility file (BYKI_WEBSITE_COMPATIBILITY_AND_PROTOCOLS.md), 1 January 2027, block 7 (Internet: \"Not needed to check your car\"). Before: en.js:334, held back by ruling C5 (Q8)", status: C, checked: D1, shown: 'App spec, the compatibility phone table, and the Support answer with app.account once that is confirmed' }, // [NR]
  // The Android versions that also ask for Location to find Bluetooth devices (Android 12 brought Nearby devices).
  'app.locationAndroid': { en: 'Android 11 and older', ms: 'Android 11 dan ke bawah', source: "The owner's compatibility file (BYKI_WEBSITE_COMPATIBILITY_AND_PROTOCOLS.md), 1 January 2027, block 7 (Permission)", status: C, checked: D1, shown: 'The compatibility phone table, the Permission row' }, // [NR]
  'app.storage': {
    en: 'Check results stay on your phone unless you send them',
    ms: 'Keputusan semakan kekal dalam telefon, melainkan anda menghantarnya', // [NR] R3: one "anda" per sentence
    source: 'en.js:310-311', status: P, checked: D, shown: 'App, Privacy. Must match the Play Data safety form',
  },
  'app.delete': { en: 'One button in Settings deletes all BYKI data', ms: 'Satu butang dalam Tetapan memadam semua data BYKI', source: 'en.js:312', status: P, checked: D, shown: 'App, Privacy (Q8)' },
  'app.sample': { en: 'Sample car: try the app without an adapter', ms: 'Kereta contoh: cuba app tanpa adapter', source: '02 N_HomeSample; D14', status: P, checked: D, shown: 'App, Guide (Q8)' }, // [NR] R3
  'app.play': { site: 'playStore', source: 'Q3', status: O, checked: D, shown: 'App, header after launch. No sales until the app is on Google Play (D21)' },
  'app.appStore': { site: 'appStore', source: 'Owner input 3 (ruling C37)', status: O, checked: D31, shown: 'The App Store badge and links (footer, the App page), each hidden while empty. D21 covers both stores (plan §2.8)' },
  'app.iosDate': {
    en: '', ms: '',
    source: 'Owner input 3 (ruling C37; plan §2.8): the date the iPhone app arrives in the App Store, used only when Google Play alone has the app',
    status: O, checked: D31, shown: 'One-store case only: "The iPhone app arrives in the App Store on {fact:app.iosDate}." Hidden while empty',
  },

  // 4.5 The check and its results
  'check.time': { en: 'about one minute, with the engine running', ms: 'kira-kira seminit, dengan enjin hidup', source: 'App screens (02:236); en.js:219', status: C, checked: D, shown: 'Home, App, Guide, demo. Recheck on the release build (Q8)' }, // [NR] R3: "seminit"
  'check.engineOff': { en: 'With the engine off, BYKI reads fault codes only.', ms: 'Semasa enjin mati, BYKI hanya membaca kod kerosakan.', source: 'en.js:222, 547', status: C, checked: D, shown: 'App, Guide, demo' }, // [NR] R3
  'check.count': { en: 'eight checks', ms: 'lapan semakan', source: 'App results group eight named checks (02:80)', status: C, checked: D, shown: 'App spec. Do not list the eight by name until Q8' },
  'check.systems': { en: 'Engine · Cooling · Battery · Fuel', ms: 'Enjin · Penyejukan · Bateri · Bahan api', source: 'en.js:110-115, 555', status: C, checked: D, shown: 'Home, App, Guide' },
  'check.status': { en: 'Normal · Needs a look · Not checked', ms: 'Biasa · Perlu diperiksa · Tidak diperiksa', source: 'en.js:230-232', status: C, checked: D, shown: 'App, Guide, demo' },
  'check.notChecked': {
    en: 'If BYKI could not check something, it says why and does not guess.',
    ms: 'Jika ada yang tidak dapat diperiksa, BYKI memberitahu sebabnya dan tidak meneka.', // [NR] R3: no "sesuatu", names BYKI
    source: 'en.js:232, 940', status: C, checked: D, shown: 'App, About, Technology',
  },
  'codes.types': { en: 'Confirmed · Pending · Permanent', ms: 'Disahkan · Belum pasti · Kekal', source: 'en.js:240-242', status: C, checked: D, shown: 'App, Guide, OBD2' },
  'codes.limit': {
    en: 'A fault code shows where the car saw a problem, not which part failed. A mechanic finds the cause.',
    ms: 'Kod kerosakan menunjukkan di mana kereta mengesan masalah, bukan bahagian yang rosak. Mekanik yang mencari puncanya.',
    source: 'en.js:562; 10 F7', status: C, checked: D, shown: 'Home chapter 3, demo step 5, Guide, About',
  },
  'codes.makes': {
    en: 'What the code means on your make of car, if the app covers that make',
    ms: 'Maksud kod itu untuk jenama kereta anda, jika app meliputi jenama itu', // [NR] R3
    source: '06 C23; launch fixes §13', status: P, checked: D, shown: 'Home chapter 3',
  },
  'codes.library': {
    en: 'Standard and manufacturer-specific fault codes, stored in the app',
    ms: 'Kod kerosakan standard dan khusus pengeluar, disimpan dalam app', // [NR] R3
    source: 'Launch fixes §11', status: C, checked: D, shown: 'App spec, Technology (no count)',
  },
  'codes.counts': { en: '', ms: '', source: 'No source (06 C22, C25; D15). Publish only with a source (Q11)', status: O, checked: D, shown: 'Nowhere' },
  'codes.clear': {
    en: 'BYKI clears fault codes only with the engine off. Clearing does not repair the fault.',
    ms: 'BYKI hanya memadam kod kerosakan semasa enjin mati. Memadam kod tidak membaiki kerosakan.', // [NR] R3
    source: 'Launch fixes §16; en.js:243', status: C, checked: D, shown: 'App, Guide, demo',
  },
  'live.readings': { en: 'The readings your car reports', ms: 'Bacaan yang dilaporkan kereta anda', source: 'Launch fixes §11', status: C, checked: D, shown: 'App (no count)' }, // [NR] R3: no "oleh"
  'live.coolant': { en: '75 to 110 °C when warm', ms: '75 hingga 110 °C apabila panas', source: 'en.js:69, 786', status: P, checked: D, shown: "Instrument, OBD2. Match the app's range table" },
  'live.voltage': { en: '12.8 to 15.0 V with the engine running', ms: '12.8 hingga 15.0 V dengan enjin hidup', source: 'en.js:797', status: P, checked: D, shown: 'OBD2' },
  'live.idle': { en: '600 to 1,000 rpm at idle', ms: '600 hingga 1,000 rpm semasa idle', source: 'en.js:787; request obd2-001', status: P, checked: D, shown: 'OBD2' }, // [NR] R3: "idle", not "melahu"
  'live.trim': { en: 'within ±20 %', ms: 'dalam lingkungan ±20 %', source: 'en.js:791-792', status: P, checked: D, shown: 'OBD2' },
  'service.interval': {
    en: 'Every 10,000 km or 6 months. Your service book comes first.',
    ms: 'Setiap 10,000 km atau 6 bulan. Ikut buku servis kereta anda dahulu.',
    source: '02 N_Service; en.js:283', status: C, checked: D, shown: 'App, Guide',
  },
  'features.gated': { en: '', ms: '', source: 'Summary §4; Q8. IM Readiness and Freeze Frame stay behind a flag until confirmed', status: O, checked: D, shown: 'Nowhere until confirmed in the release app' },
  'features.never': { en: '', ms: '', source: 'Summary §4; D12. Drive Mode warnings, accounts, a health score, a notification bell, more than one car', status: N, checked: D, shown: 'Nowhere' },

  // 4.6 Your car: what BYKI covers
  'cars.yes': { en: 'Petrol, diesel and hybrid cars that support OBD2', ms: 'Kereta petrol, diesel dan hibrid yang menyokong OBD2', source: "The owner's compatibility file (BYKI_WEBSITE_COMPATIBILITY_AND_PROTOCOLS.md), 1 January 2027. Before: petrol cars only (task facts)", status: C, checked: D1, shown: 'Checker, product' }, // [NR]
  'cars.no': {
    en: 'Fully electric cars are not supported.',
    ms: 'Kereta elektrik sepenuhnya tidak disokong.',
    source: "The owner's compatibility file (BYKI_WEBSITE_COMPATIBILITY_AND_PROTOCOLS.md), 1 January 2027, block 4. Before: diesel cars, plug-in hybrids and electric cars (task facts; launch fixes §1)", status: C, checked: D1, shown: 'Checker, product, Home, How it works',
  },
  'cars.hybrid': {
    en: 'On a hybrid, BYKI reads the engine. It does not read the hybrid battery system.',
    ms: 'Pada kereta hibrid, BYKI membaca enjin. BYKI tidak membaca sistem bateri hibrid.',
    source: "The owner's compatibility file (BYKI_WEBSITE_COMPATIBILITY_AND_PROTOCOLS.md), 1 January 2027, blocks 4 and 11 (plug-in hybrids included: they have an engine). Before: hybrids not tested yet (task facts)", status: C, checked: D1, shown: 'Checker (every hybrid verdict but Not supported), product',
  },
  // The vehicle's electrical system BYKI needs (the answer about diesel cars, pickup trucks and vans).
  'cars.system': { en: 'a 12 V electrical system', ms: 'sistem elektrik 12 V', source: "The owner's compatibility file (BYKI_WEBSITE_COMPATIBILITY_AND_PROTOCOLS.md), 1 January 2027, block 11", status: C, checked: D1, shown: 'The compatibility answers' }, // [NR]
  'cars.other': { en: 'Motorcycles, lorries and buses are not supported.', ms: 'Motosikal, lori dan bas tidak disokong.', source: 'en.js:456-457', status: C, checked: D, shown: 'Checker' },
  // The year from which cars are the most likely to support OBD2 (the owner's "about 2008"). The checker routes a car
  // of a supported fuel from this year to "Expected to work", and an older one to "Check with us first".
  // src/data/tested-cars.js keeps its own copy (expectedFrom; the checker's chunk must not load this module), so both
  // change together (verdict.test.js checks they match).
  'cars.expectedFrom': { en: '2008', ms: '2008', source: "The owner's compatibility file (BYKI_WEBSITE_COMPATIBILITY_AND_PROTOCOLS.md), 1 January 2027, blocks 1 and 2. Before: 2010, provisional (03b §6.3; rulings C10, C20)", status: C, checked: D1, shown: 'The compatibility page: the lead, the verdicts, the quick guide and the answers' },
  'cars.older': { en: '', ms: '', source: '15 §3.1; 06 C6. Threshold year from test data (Q10)', status: P, checked: D, shown: 'Checker, once the year is known' },
  'scope.reads': { en: 'Engine and emissions systems only', ms: 'Sistem enjin dan emisi sahaja', source: 'Task facts; en.js:342', status: C, checked: D, shown: 'Product, buy module, Home' },
  'scope.notRead': {
    en: 'ABS, airbag, immobiliser, gearbox and body faults are not read. These need a workshop scan tool.',
    ms: 'Kerosakan ABS, beg udara, immobiliser, gearbox dan badan kereta tidak dibaca. Ini memerlukan scanner bengkel.', // [NR] R3: "scanner bengkel" (13-malay-voice §4.2 step 1), "gearbox" as mechanics say it
    source: 'Task facts; en.js:349', status: C, checked: D, shown: 'How it works, product, Home',
  },
  'cars.tested': { en: '', ms: '', source: 'Q10. src/data/tested-cars.js holds the list', status: O, checked: D, shown: 'Checker. Empty at launch, so no "Tested" verdicts until data exists' },

  // 4.7 Ask a mechanic
  // Ruling C5: Ask a mechanic is not described as "a partner workshop" or as "free" until the owner confirms.
  'ask.what': {
    en: '', ms: '',
    proposed: { en: 'BYKI writes a WhatsApp message to a partner workshop, with your check attached if you choose.', ms: 'BYKI menyediakan mesej WhatsApp kepada bengkel rakan kongsi, siap dengan semakan anda jika mahu.' }, // [NR] R3: proposed only, as home ask.text
    source: 'en.js:270; 02 N_Ask. Ruling C5: stays out until the owner confirms', status: P, checked: D, shown: 'Home, App, once confirmed',
  },
  'ask.send': {
    en: 'Nothing is sent until you press Send in WhatsApp.',
    ms: 'Tiada apa-apa dihantar sehingga anda menekan Hantar dalam WhatsApp.',
    source: 'en.js:275; ms.js:607, extended', status: C, checked: D, shown: 'Home, App',
  },
  'ask.free': { en: '', ms: '', proposed: { en: 'Free', ms: 'Percuma' }, source: 'en.js:153. Who answers, and on what conditions, is unconfirmed (06 C31; CPA s.14). Ruling C5: stays out', status: P, checked: D, shown: 'Home, App, once confirmed' },
  'ask.details': { en: 'BYKI never sells your details.', ms: 'BYKI tidak pernah menjual butiran anda.', source: 'Summary §4 default; owner rule', status: C, checked: D, shown: 'App, About, Privacy' },
  'ask.who': { en: '', ms: '', proposed: { en: 'a partner workshop', ms: 'bengkel rakan kongsi' }, source: 'D13. No workshop names and no opening hours. Ruling C5: stays out until the owner confirms', status: P, checked: D, shown: 'Home, App, once confirmed' },

  // 4.8 Commerce. Prices, windows, limits, stock and fees are numbers from server/config/commerce.js,
  // read by pages from /api/store: the ids below exist so the owner list is complete, and stay empty.
  'price.launch': { en: '', ms: '', source: 'Owner proposal (05b: server/config/commerce.js holds the proposal, not a decision)', status: O, checked: D, shown: 'Buy module and checkout, from /api/store only' },
  'price.regular': { en: '', ms: '', source: 'Owner proposal', status: O, checked: D, shown: 'Buy module and checkout, from /api/store only' },
  'price.window': { en: '', ms: '', rule: 'Price windows are computed in Asia/Kuala_Lumpur time (server/commerce/config.js checks the +08:00 offsets)', source: 'Phase 5 default (summary §8.5)', status: C, checked: D, shown: 'A rule, not copy' },
  // 03b gives "Up to [3] per order": the number is a placeholder, so the line stays hidden until the limit
  // in server/config/commerce.js is confirmed.
  'order.max': { en: '', ms: '', source: 'Phase 5 default', status: P, checked: D, shown: 'Buy module (open state), once confirmed' },
  'stock': { en: '', ms: '', rule: 'A number from /api/store. 0 shows "Sold out"', source: 'Config', status: O, checked: D, shown: 'Buy module, from /api/store only' },
  'delivery.zones': {
    en: 'Peninsular Malaysia · Sabah, Sarawak and Labuan',
    ms: 'Semenanjung Malaysia · Sabah, Sarawak dan Labuan',
    source: 'D23; 08 E3', status: P, checked: D, shown: 'Shipping, checkout. Owner confirms Labuan',
  },
  'delivery.fee': { en: '', ms: '', source: 'Q13', status: O, checked: D, shown: 'Shipping, checkout, from /api/store only' },
  'delivery.time': { en: '', ms: '', source: '08 F11 (market norms). Owner and courier', status: O, checked: D, shown: 'Shipping, buy module (open state)' },
  'delivery.dispatch': { en: '', ms: '', source: 'Q13', status: O, checked: D, shown: 'Shipping' },
  'payment.methods': { en: '', ms: '', source: 'Phase 5 default; Q9. List only what the gateway account has', status: O, checked: D, shown: 'Buy module (open state), checkout, Terms' },
  'payment.credentials': {
    en: 'We never receive your banking password or card details.',
    ms: 'Kami tidak pernah menerima kata laluan perbankan atau butiran kad anda.',
    source: 'en.js:999 (kept)', status: C, checked: D, shown: 'Checkout, buy module (open state)',
  },
  'refund.window': { en: '', ms: '', source: 'Q16; D22', status: O, checked: D, shown: 'Returns, checker refund line (hidden until set)' },
  'pioneer': { en: '', ms: '', source: 'D19; Q17', status: O, checked: D, shown: 'Nowhere. Off until the lawyer approves' },
  'launch.date': { en: 'Friday 1 January 2027', ms: 'Jumaat, 1 Januari 2027', source: 'Owner', status: C, checked: D, shown: 'As a plan only. Sales stay gated by Q1 and D21' },

  // The BYKI Community (ruling C29): until the store opens, every buy-intent action leads to /community,
  // which asks visitors to join the group on WhatsApp. A link, not a claim: it is the same in both languages.
  'community.whatsappUrl': {
    en: 'https://chat.whatsapp.com/IJhptBFO4LGBnS1jneTr3m',
    ms: 'https://chat.whatsapp.com/IJhptBFO4LGBnS1jneTr3m',
    source: 'Owner, 29 December 2026 (ruling C29): the group invite link, without the share-tracking parameters WhatsApp appended',
    status: C, checked: D, shown: '/community only: the "Join on WhatsApp" button',
  },
};
