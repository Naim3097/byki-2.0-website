// Home words (Malay). Owner: the Home page builder. Shape: 07 §6.2 and docs/revamp/build/contracts.md.
// Plain data only. {fact:id} is filled at build time from src/content/facts.js; a line whose fact is empty
// arrives as null and is hidden (ruling 16).
// Source: 03b §6.1 ("The reveal"), with rulings 14 and 15, C5, C10, C16, C19 to C21; the old site's Malay
// lines (772ca36 src/content/ms.js) where 03 §5 keeps them.
// Lines marked [NR] are new or changed Malay and need a native Malay speaker (03b §8). [new] marks an
// interface string no document supplies (ruling C21).
// Ruling C37 (iOS is ready, 31 December 2026): phones are named only through {fact:app.platforms} and
// {fact:app.android}; the title names no platform. The hero's iPhone limit and the ledger's iPhone row are
// gone. R1 keeps the current terms (aplikasi, penyesuai) until the R2 term switch (plan §5, ruling C56).
export default {
  meta: {
    title: 'BYKI OBD | Scanner kereta OBD2 dan app percuma', // [NR]
    description: 'Pasang BYKI OBD pada port OBD2 kereta petrol, diesel atau hibrid anda. App BYKI percuma membaca kod kerosakan enjin dan menerangkannya dalam bahasa mudah.', // [NR]
    ogAlt: 'BYKI. Kereta anda ada suara. Anak panah cahaya hijau di atas latar hitam.', // [NR]
    ogLine: 'Kereta anda ada suara.',
    ogLit: 'ada suara.',
    updated: '2026-12-31',
  },

  // 1. Hero (R1+ launch hero, plan §4.1 §1). The promise is the same Malay line on both versions (ruling 14). No
  // limit line follows the requirement line (C37). The lead starts from audit 13's rewrite 21: the reader's
  // question first, at most 26 words, the current terms (penyesuai, aplikasi; the switch is R2), no duration
  // (a time would come only from {fact:check.time}). alt: the photo's (assets-src/home/hero-hand.json). The phone
  // and its app.screens note moved to #why with the app screen (the visual pass of 31 December 2026).
  hero: {
    title: 'Kereta anda ada suara',
    lit: 'ada suara',
    lead: 'Lampu check engine menyala? Pasang BYKI OBD, dan app BYKI yang percuma menerangkan maksudnya dalam bahasa yang mudah.', // [NR] R1+
    req: '{fact:adapter.cars}\u00A0· Boleh digunakan pada {fact:app.platforms}\u00A0· {fact:app.languages}', // [NR] a no-break space keeps each dot at the end of its line
    alt: 'Tangan memegang adapter BYKI OBD',
  },

  // 2. #why (graphite, plan §4.1 §2): voice guide rules 1 to 4, short sentences; never that workshops are dishonest.
  why: {
    title: 'Tahu maksud kod enjin sebelum ke bengkel', // [NR] R1+
    text: 'Lampu itu tidak memberi sebab. BYKI membaca kodnya dan menerangkan kod biasa.', // [NR] R1+
    pins: '{fact:check.systems}',
    screen: 'Imej reka bentuk aplikasi BYKI: skrin Keputusan Semakan, dengan bacaan penyejukan dan bateri dibuka', // [NR] as src/content/ms/app.js screens.resultsOpen
  },

  // 3. The story (paper, plan §4.1 §3). The headings stay the English method line until N-1 is approved (03b §3);
  // the page marks them lang="en". Time only from {fact:check.time} (C57).
  story: [
    {
      title: 'Plug in',
      text: 'BYKI OBD dipasang pada port OBD2 di bawah dashboard anda.', // [NR] R1+
      port: 'Port OBD2 dengan pin 4, 5 dan 16 ditandakan',
    },
    {
      title: 'Scan',
      text: 'Semakan mengambil masa {fact:check.time}.', // [NR] R1+
    },
    {
      title: 'Understand',
      text: 'Kod kerosakan biasa dalam bahasa mudah.', // [NR] R1+
      limit: '{fact:codes.limit}',
    },
  ],

  // 4. Ask a mechanic: the band (plan §4.1 §4). Ruling 15 and C16: the Malay line, in the same element as the
  // English one; it stays the fallback sentence until N-2 is approved (input 21). screen: the alt text of the
  // app's Malay Ask a mechanic design screen in the band's phone (assets-src/app/screen-ms-ask.json, C23's
  // prefix). It replaced the MessageCard (owner feedback, 31 December 2026); the card's words are on the screen.
  // The ledger is gone (C51): /adapter#reads and /how-it-works#limits keep it; #get keeps the two limits.
  ask: {
    line: 'Anda dan mekanik anda bermula dengan maklumat yang sama', // [NR]
    title: 'Bawa semakan anda kepada mekanik', // [NR] R1+
    text: 'Tanya mekanik dalam app BYKI sediakan mesej WhatsApp, siap dengan semakan anda jika mahu. {fact:ask.send}', // [NR]
    screen: 'Imej reka bentuk aplikasi BYKI: Tanya mekanik, mesej WhatsApp kepada mekanik dengan semakan ini dilampirkan', // [NR]
  },

  // 5. Will it work (#fits, mist), with the quick check (03b §6.3; rulings C10 and C20).
  fit: {
    title: 'BYKI sesuai untuk kereta saya?', // [NR] R1+: the question without -kah (audit 13's voice guide)
    // The phone sentences follow C37's requirement block; the iPhone line ({fact:app.ios}) is never inside it.
    text: 'BYKI berfungsi dengan kereta petrol, diesel dan hibrid yang menyokong OBD2.', // [NR] the rule only, as the English
    guide: 'Baca panduan penuh', // the old site's home.start.link (772ca36 src/content/ms.js), kept by 03 §5.2
    form: {
      make: 'Jenama', // [NR]
      year: 'Tahun', // [NR]
      fuel: 'Bahan api', // [NR]
      choose: 'Pilih', // [NR] [new]
      makes: ['Perodua', 'Proton', 'Audi', 'BMW', 'BYD', 'Chery', 'Ford', 'GWM', 'Honda', 'Hyundai', 'Isuzu', 'Kia', 'Lexus', 'Mazda', 'Mercedes-Benz', 'MINI', 'Mitsubishi', 'Nissan', 'Peugeot', 'Subaru', 'Suzuki', 'Toyota', 'Volkswagen', 'Volvo'], // the owner's item 9 (1 January 2027): the same names as verdict.js FIRST_MAKES
      otherMake: 'Jenama lain', // [NR]
      unknownYear: 'Saya tidak tahu', // [NR]
      fuels: {
        petrol: 'Petrol', // [NR]
        diesel: 'Diesel', // [NR]
        hybrid: 'Hibrid, termasuk plug-in', // [NR]
        ev: 'Elektrik sepenuhnya', // [NR]
      },
      // R3 (the owner, 1 January 2027, item 4): the form's note is gone, as the English.
    },
    verdict: {
      notSupported: 'Tidak disokong', // [NR]
      ask: 'Semak dengan kami dahulu', // [NR] as compatibility.js verdict.words.ask
      ev: 'Kereta elektrik sepenuhnya tiada komputer enjin untuk dibaca BYKI.', // [NR]
      unknown: 'Tanpa tahun, kami tidak pasti. Tahun kereta tertera pada geran kereta anda.', // [NR]
      next: 'Bengkel dengan scanner yang sesuai boleh memeriksa kereta ini.', // [NR] R1+
    },
  },
};
