// Words for the compatibility route (Bahasa Malaysia). Owner: the page builder; meta by the foundation. Shape: 07 §6.2 and docs/revamp/build/contracts.md.
// Plain data only. {fact:id} is filled at build time from src/content/facts.js; {name} at run time.
// Lines marked [NR] need a native Malay speaker (03b §8).
// Meta source: 03 §6.2 (ruling C8); ogLine and ogLit: request assets-002.
// Page words: the owner's compatibility file (1 January 2027), as the English file says, in the site's Malay voice;
// the old site's Malay (772ca36 ms.js:428-507) where a line is unchanged.
export default {
  meta: {
    title: 'Kereta saya serasi dengan BYKI? Semakan OBD2 | BYKI', // [NR]
    description: 'BYKI berfungsi dengan kereta petrol, diesel dan hibrid yang menyokong OBD2. Semak kereta anda dalam tiga langkah: port 16 pin, jenis enjin dan tahun.', // [NR]
    ogAlt: 'BYKI. Kereta saya serasi dengan BYKI? Kereta gelap dengan garis cahaya hijau menegak.', // [NR]
    ogLine: 'Kereta saya serasi dengan BYKI?',
    ogLit: 'serasi',
    updated: '2027-01-01',
  },

  head: {
    title: 'Kereta saya serasi dengan BYKI?',
    lead: 'BYKI berfungsi dengan kereta petrol, diesel dan hibrid yang menyokong standard OBD2. Kereta buatan sekitar tahun {fact:cars.expectedFrom} ke atas paling berkemungkinan menyokongnya. Anda boleh menyemak kereta anda dalam tiga langkah sebelum membeli, atau hantarkan jenama, model dan tahun kereta anda dan kami akan menyemaknya untuk anda.', // [NR]
  },

  form: {
    title: 'Kereta anda', // [NR] [new]
    q1: 'Kereta apa yang anda pandu?', // [NR]
    q2: 'Kereta anda tahun berapa?', // [NR]
    q3: 'Kereta anda guna bahan api apa?', // [NR]
    make: 'Jenama', // [NR]
    model: 'Model',
    year: 'Tahun', // [NR]
    choose: 'Pilih', // [NR]
    otherMake: 'Jenama lain', // [NR]
    makeNote: 'BYKI membaca sistem OBD2 standard, bukan sistem khas untuk satu jenama. Jadi, jenama tidak mengubah jawapan. Bahan api dan tahun kereta anda yang menentukannya.', // [NR] item 9
    otherModel: 'Model lain', // [NR]
    unknownYear: 'Saya tidak tahu', // [NR]
    origin: 'Di mana kereta ini mula-mula dijual?', // [NR]
    origins: {
      new: 'Dibeli baharu di Malaysia', // [NR]
      recond: 'Diimport terpakai (recond)', // [NR]
      unsure: 'Tidak pasti', // [NR]
    },
    fuels: {
      petrol: 'Petrol',
      diesel: 'Diesel',
      hybrid: 'Hibrid, termasuk plug-in', // [NR]
      ev: 'Elektrik sepenuhnya', // [NR]
    },
    vehicles: '{fact:cars.other}',
    submit: 'Tunjukkan keputusan', // [NR]
    noscript: 'Penyemak ini memerlukan JavaScript. Anda masih boleh menyemak port, jenis enjin dan tahun kereta di bawah.', // [NR] [new]
    errors: {
      heading: 'Semak butiran ini', // [NR] [new]
      fuel: 'Pilih bahan api kereta anda.', // [NR]
      year: 'Pilih tahun kereta anda, atau Saya tidak tahu.', // [NR]
      load: 'Penyemak tidak dapat dimuatkan. Semak sambungan internet anda, kemudian cuba lagi.', // [NR] [new]
    },
  },

  verdict: {
    carOrder: 'make model year',
    words: {
      tested: 'Telah diuji', // [NR]
      expected: 'Dijangka berfungsi', // [NR]
      ask: 'Semak dengan kami dahulu', // [NR]
      no: 'Tidak disokong', // [NR]
    },
    why: {
      tested: 'Kami telah menguji BYKI pada {car} pada {date}. BYKI bersambung dan membaca kod kerosakan.', // [NR]
      expected: 'Kereta buatan sekitar tahun {fact:cars.expectedFrom} ke atas paling berkemungkinan menyokong OBD2, dan BYKI boleh membacanya. Pastikan kereta anda ada port OBD2 16 pin sebelum membeli.', // [NR]
      older: 'Banyak kereta dari tahun {year} menyokong OBD2 melalui protokol OBD2 yang lebih awal, dan BYKI juga menyokong protokol itu. Sokongan berbeza mengikut model.', // [NR]
      oldest: 'Kereta dari tahun {year} mungkin lebih lama daripada OBD2, atau ada port 16 pin tetapi hanya menggunakan protokol pengeluarnya sendiri, yang tidak dapat dibaca BYKI.', // [NR]
      recond: 'Jepun mewajibkan OBD2 pada kereta baharu sejak sekitar tahun 2008. Kereta import dari tahun {year} mungkin ada port tetapi masih tidak menjawab.', // [NR]
      unknown: 'Kereta buatan sekitar tahun {fact:cars.expectedFrom} ke atas paling berkemungkinan menyokong OBD2. Tanpa tahun, kami tidak dapat memberitahu lebih lanjut. Tahun kereta tertera pada geran kereta anda.', // [NR]
      model: 'Sesetengah kereta model ini hanya menggunakan protokol pengeluarnya sendiri.', // [NR]
      ev: 'BYKI tidak menyokong kereta elektrik sepenuhnya. Kereta ini tiada komputer enjin yang boleh dibaca melalui OBD2.', // [NR]
    },
    hybrid: '{fact:cars.hybrid}',
    testedNote: 'Kereta model yang sama boleh berbeza, contohnya selepas enjin atau komputer ditukar.', // [NR]
    askFirst: 'Tanya kami sebelum membeli.', // [NR]
    noNext: 'BYKI OBD bukan untuk kereta ini. Bengkel dengan scanner yang sesuai boleh memeriksanya.', // [NR]
    phone: 'App BYKI boleh digunakan pada {fact:app.platforms}. Lihat keperluan telefon di bawah.', // [NR] R1 wave 1 (ruling C37)
    links: {
      port: 'Cara mencari port OBD2', // [NR]
      ask: 'Tidak pasti? Tanya kami', // [NR]
      change: 'Ubah jawapan anda', // [NR]
    },
    proof: {
      title: 'Port OBD2 dengan pin 4, 5 dan 16 ditandakan', // [NR] the drawing's accessible name (not shown)
    },
    order: {
      soon: 'Pesanan akan dibuka dalam masa terdekat.', // [NR] [new] 03b §2.2 rule 10 (request community-003)
      when: 'Pesanan dibuka pada {date}, pukul {time}\u00A0MYT.', // [NR] as checkout.js buy.opening.when and /community
      early: 'Ahli Komuniti BYKI boleh membuat pesanan mulai {date}, pukul {time}\u00A0MYT, dengan kod yang dikongsi dalam kumpulan.', // [NR] C30, as checkout.js buy.opening.early
      now: 'Ahli boleh membuat pesanan sekarang dengan kod yang dikongsi dalam kumpulan.', // [NR] C30
      everyone: 'Semua orang boleh membuat pesanan mulai {date}, pukul {time}\u00A0MYT.', // [NR] C30, as checkout.js early.text
      paused: 'Pesanan dihentikan buat sementara.', // [NR] [new]
      soldOut: 'BYKI OBD habis dijual buat masa ini.', // [NR] [new]
      reserved: 'Semua unit sedang dalam proses pembelian.', // [NR] [new]
      join: 'Sertai Komuniti BYKI', // [NR] C29
      code: 'Buat pesanan dengan kod anda', // [NR] C30
      refund: 'Jika BYKI OBD tidak berfungsi dengan kereta anda, anda boleh memulangkannya dalam tempoh {fact:refund.window} selepas diterima untuk bayaran balik penuh. [Pemulangan dan bayaran balik](/returns)', // [NR]
    },
  },

  guide: {
    title: 'Apa yang boleh dijangka untuk kereta anda', // [NR]
    rows: [
      { k: 'Kereta petrol, diesel atau hibrid buatan sekitar tahun {fact:cars.expectedFrom} ke atas', v: 'Paling berkemungkinan menyokong OBD2. Kereta ini menggunakan CAN, protokol OBD2 semasa' }, // [NR]
      { k: 'Kereta buatan sekitar tahun 2000 hingga {fact:cars.expectedFrom}', v: 'Banyak yang menyokong OBD2 melalui protokol yang lebih awal. Sokongan berbeza mengikut model, jadi tanya kami sebelum membeli' }, // [NR]
      { k: 'Model lama atau model kecil dengan port 16 pin', v: 'Sesetengahnya hanya menggunakan protokol pengeluarnya sendiri dan tidak menjawab OBD2. Tanya kami sebelum membeli' }, // [NR]
      { k: 'Kereta import pasaran Jepun', v: 'Jepun mewajibkan OBD2 pada kereta baharu sejak sekitar tahun 2008. Kereta import yang lebih lama mungkin tidak menjawab. Tanya kami sebelum membeli' }, // [NR]
      { k: 'Kereta elektrik sepenuhnya, motosikal, lori atau bas', v: 'Tidak disokong' }, // [NR]
    ],
  },

  port: {
    step: 'Langkah 1', // [NR]
    title: 'Pastikan kereta anda ada port OBD2',
    lead: 'Lihat di bawah dashboard di bahagian pemandu, di atas pedal atau di sebalik penutup kecil. Port OBD2 ada 16 pin dalam dua baris dan bentuknya sama pada setiap kereta OBD2.', // [NR] [every car]
    text: 'Jika kereta anda ada palam bulat atau palam yang lebih kecil, ia tidak menyokong OBD2. Port 16 pin ialah tanda pertama kereta menyokong OBD2, dan langkah 2 dan 3 melengkapkan semakan.', // [NR]
    alt: 'Port OBD2 di bawah dashboard di bahagian pemandu, berhampiran batang stereng dan di atas pedal', // [NR]
  },

  vehicles: {
    step: 'Langkah 2', // [NR]
    title: 'Semak jenis enjin kereta anda', // [NR]
    rows: [
      { k: 'Kereta petrol', v: 'Ya', note: 'Jika kereta menyokong OBD2' }, // [NR]
      { k: 'Kereta diesel', v: 'Ya', note: 'Jika kereta menyokong OBD2' }, // [NR]
      { k: 'Kereta hibrid', v: 'Ya', note: 'Data enjin sahaja. BYKI tidak membaca sistem bateri hibrid' }, // [NR]
      { k: 'Kereta elektrik sepenuhnya', v: 'Tidak', note: 'Kereta ini tiada komputer enjin yang boleh dibaca melalui OBD2' }, // [NR]
      { k: 'Motosikal', v: 'Tidak', note: 'Motosikal menggunakan penyambung yang berbeza' }, // [NR]
      { k: 'Lori dan bas', v: 'Tidak', note: 'Kenderaan berat menggunakan standard yang berbeza' }, // [NR]
    ],
  },

  year: {
    step: 'Langkah 3', // [NR]
    title: 'Semak tahun kereta anda',
    lead: 'OBD2 diwajibkan pada tahun yang berbeza di pasaran yang berbeza. Di Malaysia, ia bergantung pada jenama dan model, dan kereta yang lebih baharu lebih berkemungkinan menyokongnya.', // [NR]
    market: 'Pasaran',
    since: 'OBD2 diwajibkan sejak sekitar', // [NR]
    rows: [
      { market: 'Amerika Syarikat', since: '1996' },
      { market: 'Eropah, kereta petrol', since: '2001' },
      { market: 'Eropah, kereta diesel', since: '2004' }, // [NR]
      { market: 'Jepun', since: '2008' },
      { market: 'Thailand', since: '2013' },
      { market: 'Malaysia', since: 'Bergantung pada jenama dan model' }, // [NR]
    ],
    text: 'Sesetengah kereta ada port OBD2 tetapi hanya menggunakan protokol pengeluarnya sendiri. Ini lebih biasa pada model lama dan model kecil. Jika BYKI bersambung ke adapter tetapi kereta tidak menjawab, app akan memberitahu anda.', // [NR]
  },

  makes: {
    title: 'Pilih kereta anda dalam app', // [NR]
    text: 'Dalam app BYKI, anda masukkan jenama, model dan tahun kereta anda. BYKI menggunakan butiran ini untuk bersambung mengikut cara kereta anda berkomunikasi dan untuk menunjukkan maksud kod kerosakan bagi jenama anda. App menyenaraikan jenama ini:', // [NR]
    note: 'Jika jenama anda tiada dalam senarai, pilih Other.', // [NR] "Other": the app's own label
  },

  phone: {
    title: 'Keperluan telefon',
    // The requirement block of ruling C37, then the other rows, as in the English file.
    rows: [
      { k: 'Berfungsi dengan', v: '{fact:app.platforms}' }, // [NR] one label for "Works with" in every table
      { k: 'Android', v: '{fact:app.android}' },
      { k: 'iPhone', v: '{fact:app.ios}' },
      { k: 'Bluetooth', v: 'Bluetooth Low Energy (Bluetooth LE)', note: '{fact:app.bluetooth}' },
      { k: 'Kebenaran', v: 'Kebenaran untuk mencari adapter', note: 'Android menamakannya Peranti berdekatan. Pada {fact:app.locationAndroid}, Android juga meminta kebenaran Lokasi untuk mencari peranti Bluetooth. BYKI tidak membaca lokasi anda.' }, // [NR]
      { k: 'Internet', v: '{fact:app.offline}' },
    ],
  },

  reads: {
    title: 'Apa yang BYKI boleh baca daripada kereta anda',
    allLabel: 'Pada setiap kereta OBD2', // [NR]
    all: [
      'Kod kerosakan daripada komputer enjin dan emisi',
      'Memadam kod kerosakan itu, dengan enjin mati',
    ],
    someLabel: 'Bergantung pada kereta anda',
    some: [
      'Sama ada lampu check engine menyala',
      'Bacaan Data Langsung. Setiap kereta melaporkan set bacaan yang berbeza, dan BYKI memaparkan sehingga 23', // [NR]
      'Ujian kendiri emisi', // [NR]
      'Data freeze frame', // [NR]
    ],
    note: 'Apa-apa yang tidak dilaporkan kereta anda dipaparkan dalam BYKI sebagai Tidak diperiksa.',
  },

  protocols: {
    title: 'Protokol OBD2 yang disokong', // [NR]
    lead: 'Setiap kereta OBD2 menggunakan salah satu daripada lima protokol komunikasi. BYKI menyokong kelima-lima protokol ini dan mengenal pasti protokol kereta anda secara automatik semasa bersambung, jadi anda tidak perlu tahu protokol yang digunakan kereta anda.', // [NR]
    rows: [
      { k: 'CAN', v: 'Kebanyakan kereta buatan sekitar tahun 2008 ke atas' }, // [NR]
      { k: 'KWP2000', v: 'Banyak kereta buatan sekitar tahun 2000 hingga 2010' }, // [NR]
      { k: 'ISO 9141-2', v: 'Banyak kereta Asia dan Eropah buatan sehingga sekitar tahun 2005' }, // [NR]
      { k: 'J1850 PWM', v: 'Kereta kumpulan Ford buatan sehingga sekitar tahun 2007' }, // [NR]
      { k: 'J1850 VPW', v: 'Kereta GM dan Chrysler buatan sehingga sekitar tahun 2007' }, // [NR]
    ],
    more: 'Lihat [servis OBD2 yang digunakan BYKI](/obd2#services).', // [NR]
  },

  limits: {
    title: 'Apa yang BYKI tidak sokong', // [NR]
    items: [
      'Komputer ABS, beg udara, immobiliser, gearbox dan badan kereta. Sistem ini menggunakan diagnostik khas setiap pengeluar dan memerlukan scanner bengkel.', // [NR]
      'Coding, programming, reset servis dan ujian aktuator.', // [NR]
      'Kereta buatan sebelum OBD2, dan kereta yang ada port 16 pin tetapi hanya menggunakan protokol pengeluarnya sendiri.', // [NR]
    ],
  },

  faq: {
    title: 'Soalan dan jawapan', // [NR]
    items: [
      { id: 'faq-port', q: 'Kereta saya ada port 16 pin. Adakah BYKI akan berfungsi?', a: 'Port itu tanda pertama, dan kereta buatan sekitar tahun {fact:cars.expectedFrom} ke atas paling berkemungkinan menyokong OBD2. Sesetengah model lama dan model kecil ada port itu tetapi hanya menggunakan protokol pengeluarnya sendiri. Hantarkan jenama, model dan tahun kereta anda dan kami akan menyemaknya untuk anda.' }, // [NR]
      { id: 'faq-hybrid', q: 'Adakah BYKI berfungsi pada kereta hibrid?', a: 'Ya, untuk enjin. BYKI tidak membaca sistem bateri hibrid.' }, // [NR]
      { id: 'faq-diesel', q: 'Adakah BYKI berfungsi pada kereta diesel, pikap dan van?', a: 'Ya, jika kenderaan itu menyokong OBD2 dan ada {fact:cars.system}. Lori dan bas tidak disokong.' }, // [NR]
      { id: 'faq-silent', q: 'Apa yang berlaku jika kereta saya tidak menjawab?', a: 'App akan memberitahu anda bahawa adapter sudah bersambung tetapi kereta tidak menjawab. [Hubungi kami](/support#contact) dan kami akan membantu anda.' }, // [NR]
      { id: 'faq-cars', q: 'Bolehkah saya guna BYKI pada lebih daripada satu kereta?', a: 'Boleh. Anda boleh alihkan adapter dari satu kereta ke kereta lain. Kemas kini butiran kereta anda dalam Tetapan apabila anda berbuat demikian.' }, // [NR]
      { id: 'faq-damage', q: 'Bolehkah BYKI merosakkan kereta saya?', a: 'App BYKI hanya membaca data daripada kereta anda. Satu-satunya perubahan yang boleh dibuatnya ialah memadam kod kerosakan, dan hanya apabila anda memilih untuk berbuat demikian.' }, // [NR]
      { id: 'faq-iphone', q: 'Adakah BYKI berfungsi dengan iPhone?', a: '{fact:app.iphone}' }, // [NR]
    ],
  },

  help: {
    title: 'Tidak pasti tentang kereta anda?',
    text: 'Hantarkan jenama, model dan tahun kereta anda dan kami akan menyemaknya untuk anda.',
    whatsapp: 'Tanya melalui WhatsApp',
    message: 'Hai BYKI, boleh guna BYKI untuk kereta saya?',
    messageCar: 'Hai BYKI, boleh guna BYKI untuk kereta saya? Kereta saya {car}, {fuel}.', // [NR]
    support: 'Pergi ke Support',
    obd2: 'Tentang OBD2',
  },
};
