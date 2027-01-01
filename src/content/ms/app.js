// Words for /app: the BYKI app, "The tour" (Bahasa Malaysia). Owner: the app page builder. Shape: 07 §6.2 and
// docs/revamp/build/contracts.md §8. Plain data only. {fact:id} is filled at build time from src/content/facts.js;
// an empty fact makes its whole line null, and the page leaves that line or row out (03b §4.1 rule 2; ruling C10).
//
// Sources: 03b §6.5, the old site 772ca36 src/content/ms.js:199-356 (kept wording), 03 §6.2 (ruling C8),
// request assets-002, 06 §3.6 and ruling C23. Lines marked [NR] are new or changed and need a native Malay
// speaker (03b §8); lines without it are the old site's Malay, unchanged. See the English file for the rulings
// that keep lines out (C5, gates 7 and 8) and for ruling C37 (iOS is ready, R1 wave 1). R1 keeps the current
// terms (aplikasi, penyesuai; plan §5).
export default {
  // The iPhone tester state (the owner, 1 January 2027, item 11), as the English: no platform in the title or the card.
  meta: {
    title: 'App BYKI: kod kerosakan kereta anda diterangkan | BYKI', // [NR]
    description: 'App BYKI percuma berfungsi dengan adapter BYKI OBD untuk menerangkan kod kerosakan kereta anda. Untuk {fact:app.platforms}; app iPhone sedang diuji.', // [NR]
    ogAlt: 'BYKI. App BYKI percuma untuk kereta anda. Bykie, maskot BYKI, disinari cahaya hijau.', // [NR]
    ogLine: 'App BYKI percuma untuk kereta anda', // [NR]
    ogLit: 'untuk kereta anda', // [NR]
    updated: '2027-01-01',
  },

  head: {
    title: 'App BYKI', // [NR] plan §4.3: the H1 names no platform
    alt: 'Imej reka bentuk aplikasi BYKI: skrin Keputusan Semakan pada telefon, satu kod kerosakan ditemui, P0171 sistem terlalu kurus (lean), bank 1', // [NR] [new] the owner's head picture (31 December 2026), as Home's code card words
    lead: 'Untuk {fact:app.platforms}. Percuma, tiada apa-apa yang dikunci. Berfungsi dengan [adapter BYKI OBD](/adapter).', // [NR] R1+ plan §4.3's line, as the English
    soon: 'Akan tersedia di Google Play.', // [NR] R1+: the H1 names the app (ruling C55's store line); Google Play only (item 11)
    updates: 'Sertai [Komuniti BYKI](/community) untuk tahu lebih awal.', // [NR] R1 wave 1: ruling C55
    ios: {
      text: 'Guna iPhone? App iPhone sedang diuji sebelum dilancarkan di App Store.', // [NR] the tester call (item 11), as the English
      action: 'Sertai sebagai penguji', // [NR]
    },
  },

  // StoreLinks' words (badges.md §4): Apple's Malay badge artwork, and "Google Play" in both languages (R1.1).
  stores: { appStore: 'Muat turun pada App Store', playStore: 'Google Play', playBadge: 'Dapatkan di Google Play' },

  sample: {
    gate: '{fact:app.sample}',
    title: 'Cuba app tanpa adapter', // [NR] 03b §6.5 row 2
    text: 'Guna kereta contoh untuk melihat setiap skrin dahulu.', // [NR] R1+ words, as the English
  },

  screens: {
    checking: 'Imej reka bentuk aplikasi BYKI: sedang memeriksa kereta, 28 saat lagi', // [NR]
    results: 'Imej reka bentuk aplikasi BYKI: skrin Keputusan Semakan, tiada kod kerosakan ditemui, dengan bacaan penyejukan, bateri dan bahan api', // [NR]
    resultsOpen: 'Imej reka bentuk aplikasi BYKI: skrin Keputusan Semakan, dengan bacaan penyejukan dan bateri dibuka', // [NR]
    service: 'Imej reka bentuk aplikasi BYKI: skrin Servis, memaparkan baki jarak ke servis seterusnya', // [NR]
    code: 'Imej reka bentuk aplikasi BYKI: kod kerosakan P0171, Sistem terlalu kurus (lean) Bank 1, dengan tanda-tanda dan punca biasa', // [NR] 772ca36 ms.js screens.code
    live: 'Imej reka bentuk aplikasi BYKI: skrin Data Langsung, suhu penyejuk pada skalanya, dengan bacaan bateri, fuel trim dan enjin', // [NR]
    reading: 'Imej reka bentuk aplikasi BYKI: bacaan suhu penyejuk dengan graf dua minit terakhir', // [NR]
    drive: 'Imej reka bentuk aplikasi BYKI: skrin Mod Pandu, memaparkan kelajuan, beban enjin, kelajuan enjin dan suhu penyejuk', // [NR]
    ask: 'Imej reka bentuk aplikasi BYKI: skrin Tanya mekanik, dengan mesej WhatsApp kepada mekanik dan semakan dilampirkan', // [NR]
    other: 'Imej reka bentuk aplikasi BYKI: skrin Keputusan Semakan dalam Bahasa Inggeris', // [NR]
  },

  // R1+ word cuts, as the English (plan §4.3).
  check: {
    title: 'Semak kereta saya',
    lead: 'Semakan penuh kod kerosakan, penyejukan, bateri dan bahan api.',
    facts: [
      { k: 'Masa', v: 'Semakan mengambil masa {fact:check.time}.' }, // [NR]
      { k: 'Enjin mati', v: '{fact:check.engineOff}' },
    ],
  },
  results: {
    title: 'Keputusan Semakan',
    lead: 'Semua bahagian semakan dalam satu skrin: enjin, penyejukan, bateri dan bahan api.', // [NR] item 7
    why: 'Dalam beberapa saat, anda tahu sama ada kereta dalam keadaan baik, dan apa yang perlu diperiksa dahulu jika tidak.', // [NR] item 7
    facts: [
      { k: 'Biasa', v: 'Tiada tindakan diperlukan.' }, // [NR] R1+
      { k: 'Perlu diperiksa', v: 'Dipaparkan dahulu dan dibuka untuk anda' }, // [NR] R1+
      { k: 'Tidak diperiksa', v: '{fact:check.notChecked}' },
    ],
  },
  codes: {
    title: 'Kod kerosakan',
    lead: 'Maksud, tanda-tanda dan punca kod kerosakan.',
    why: 'Faham maksud lampu check engine dan bila perlu bertindak, sebelum anda berjumpa mekanik.', // [NR] item 7
    facts: [
      { k: 'Padam kod', v: '{fact:codes.clear}' },
    ],
    limit: '{fact:codes.limit}',
    link: 'Cara membaca kod kerosakan',
  },
  live: {
    title: 'Data Langsung',
    lead: 'Bacaan enjin dibandingkan dengan julat normalnya.', // [NR]
    why: 'Berguna apabila kereta terasa tidak kena tetapi tiada kod kerosakan: anda boleh pantau enjin semasa ia hidup.', // [NR] item 7
    facts: [
      { k: 'Di bahagian atas', v: 'Mana-mana bacaan di luar julat normalnya' }, // [NR] R1+
      { k: 'Tekan bacaan', v: 'Graf dua minit terakhirnya' }, // [NR] R1+
    ],
  },
  drive: {
    title: 'Mod Pandu',
    lead: 'Kelajuan, beban enjin dan suhu penyejuk dalam tulisan besar.', // [NR] R1+
    why: 'Pantau enjin sepanjang pemanduan sebenar, bukan hanya semasa kereta diparkir.', // [NR] item 7
    facts: [
      { k: 'Gaya pemanduan', v: 'Eko, Biasa atau Kuasa' }, // [NR] R1+
    ],
    note: 'Lekapkan telefon anda dan tumpukan perhatian pada jalan raya.',
  },
  ask: {
    title: 'Tanya mekanik',
    lead: 'Hantar keputusan anda kepada mekanik melalui WhatsApp.',
    why: 'Mekanik nampak apa yang dilaporkan kereta sebelum anda sampai, jadi anda berdua bermula dengan fakta yang sama.', // [NR] item 7
    facts: [
      { k: 'Apa yang dihantar', v: 'Soalan anda, nama anda, dan keputusan semakan jika anda melampirkannya' },
      { k: 'Penghantaran', v: '{fact:ask.send}' },
      { k: 'Kos', v: '{fact:ask.free}' }, // [NR]
      { k: 'Butiran anda', v: '{fact:ask.details}' }, // [NR]
    ],
  },
  service: {
    title: 'Servis dan Sejarah',
    lead: 'Peringatan servis dan sejarah semakan.',
    facts: [
      { k: 'Selang servis', v: '{fact:service.interval}' },
    ],
  },
  language: {
    title: 'Bahasa',
    lead: 'Tersedia dalam {fact:app.languages}.', // [NR]
    facts: [
      { k: 'Kod kerosakan', v: '{fact:app.bmCodes}' },
    ],
  },
  privacy: {
    title: 'Privasi',
    lead: '{fact:app.storage}.',
    facts: [
      { k: 'Akaun', v: '{fact:app.account}' },
      { k: 'Pemadaman', v: '{fact:app.delete}' },
    ],
    link: 'Dasar privasi',
  },

  spec: {
    title: 'Spesifikasi app BYKI',
    rows: [
      // C37's requirement block as rows, labelled as on /compatibility: the iPhone row hides while app.ios is
      // empty (owner input 9).
      { k: 'Berfungsi dengan', v: '{fact:app.platforms}' }, // [NR] R1 wave 1
      { k: 'Android', v: '{fact:app.android}' },
      { k: 'iPhone', v: '{fact:app.ios}' },
      { k: 'Sambungan', v: 'Bluetooth Low Energy', note: 'Kali pertama anda menyambung, benarkan BYKI mencari adapter apabila telefon memintanya.' }, // [NR] R1 wave 1: C37's neutral permission line; Malay editor, R1: one "anda" per sentence (13-malay-voice §2.2 rule 1)
      { k: 'Kod kerosakan', v: '{fact:codes.types}', note: 'Status lampu check engine · Padam kod' },
      { k: 'Akaun', v: '{fact:app.account}' },
      { k: 'Internet', v: '{fact:app.offline}' },
    ],
  },

  scope: {
    title: 'Apa yang BYKI baca', // [NR] R1+
    yesTitle: 'BYKI membaca',
    yes: [
      'Sistem enjin dan emisi untuk kereta OBD2 petrol, diesel dan hibrid', // [NR]
    ],
    noTitle: 'BYKI tidak membaca',
    no: [
      '{fact:scope.notRead}',
      'Coding, programming dan reset servis',
    ],
  },

  band: {
    line: 'Dapatkan app BYKI', // [NR] R1.1: it names no store, so it is true with either link
    text: '{fact:app.price}',
  },
};
