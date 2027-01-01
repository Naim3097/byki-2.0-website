// Words for the support route (Bahasa Malaysia). Owner: the page builder; meta by the foundation. Shape: 07 §6.2 and docs/revamp/build/contracts.md.
// Plain data only. {fact:id} is filled at build time from src/content/facts.js; {name} at run time.
// Lines marked [NR] need a native Malay speaker (03b §8).
// Meta source: 03 §6.2 (ruling C8); ogLine and ogLit: request assets-002.
// Page words: 03b §6.9 and the key screen direction/final/support.html, keeping the old Malay support content
// (772ca36 src/content/ms.js:841-915) with the Malay lines of launch fixes §3, §5, §7 and §17 and 03b §5 rows 21
// to 24. Lines without a Malay source are [NR]; [new], [C5] and [open] as in the English file.
// iOS (ruling C37, R1 wave 1, 31 December 2026): as in the English file. The new lines keep the current terms
// (penyesuai, aplikasi) until the R2 term switch (plan §5) and are [NR].
// R1 wave 2 (31 December 2026, rulings C47 and C55): as in the English file (contact.status, setup.app.items[0]
// .stores). The App Store link's words follow Apple's Malay badge (docs/revamp/build/badges.md §4).
export default {
  meta: {
    title: 'Support BYKI: bantuan dan hubungi kami | BYKI', // [NR]
    description: 'Jawapan sebelum membeli, bantuan memasang BYKI OBD, masalah sambungan, tuntutan waranti dan cara menghubungi BYKI Auto Tech Sdn Bhd.', // [NR]
    ogAlt: 'BYKI. Support BYKI.',
    ogLine: 'Support BYKI', // [NR] request assets-002
    ogLit: 'Support', // [NR] request assets-002
    updated: '2026-12-31',
  },

  head: {
    h: 'Support BYKI',
    lead: 'Jawapan untuk sebelum membeli, selepas membeli dan apabila berlaku masalah. Untuk arahan langkah demi langkah, lihat [panduan pengguna](/guide).', // [NR] 03b §6.9
    tasks: 'Topik bantuan', // [NR] the key screen
  },

  tasks: {
    buying: 'Sebelum membeli', // [NR] 03b §6.9
    orders: 'Pesanan dan penghantaran', // [NR] 03b §6.9
    setup: 'Setup', // [NR] the key screen
    connection: 'Masalah sambungan', // [NR] the key screen
    results: 'Baca keputusan', // [NR] the key screen
    warranty: 'Waranti',
    contact: 'Hubungi kami',
  },

  buying: {
    h: 'Sebelum membeli', // [NR]
    paths: {
      compatibility: 'Semak keserasian',
      demo: 'Cuba demo', // [NR] [new]
    },
    items: [
      {
        id: 'works',
        q: 'BYKI sesuai untuk kereta saya?',
        a: 'BYKI berfungsi dengan kereta petrol, diesel dan hibrid yang menyokong OBD2. Pada kereta hibrid, BYKI membaca enjin, bukan sistem bateri hibrid. Kereta elektrik sepenuhnya tidak disokong. Anda boleh menyemak kereta anda dalam tiga langkah.', // [NR] the owner's compatibility file, 1 January 2027
        link: 'Semak keserasian',
      },
      {
        id: 'phones',
        q: 'Telefon apa yang boleh guna app BYKI?',
        a: 'App BYKI boleh digunakan pada {fact:app.platforms}. Android: {fact:app.android}.', // [NR] C37: the requirement block's first two lines
        ios: 'iPhone: {fact:app.ios}.', // C37: the block's iPhone line, on its own line, hidden while app.ios is empty (as in the English file)
      },
      {
        id: 'iphone', // the #iphone anchor stays
        q: 'Ada app untuk iPhone?', // [NR] the key screen
        a: '{fact:app.iphone}', // C37: answered from the facts (contracts.md 14.3). R3: no link to /app, as the English
      },
      {
        id: 'free',
        q: 'App BYKI percuma?',
        a: 'Ya. {fact:app.open}', // [NR] [C5]
      },
      {
        id: 'why-adapter',
        q: 'App BYKI percuma, jadi kenapa perlu beli BYKI OBD?', // [NR] the key screen
        a: 'App ini membaca kereta anda melalui adapter OBD2, dan BYKI OBD ialah adapter yang kami jual untuknya. Anda menyambung kepadanya dalam app BYKI, tanpa PIN, dan ia disertakan [waranti seumur hidup](/warranty).', // [NR] [C5] [new]
        help: 'Anda boleh mendapatkan bantuan daripada kami dalam Bahasa Malaysia atau Bahasa Inggeris.', // [NR]
      },
      {
        id: 'other-adapter',
        q: 'Boleh guna app BYKI dengan adapter lain?',
        a: 'Ya. Tiada apa-apa dalam app yang dikunci kepada BYKI OBD. BYKI OBD ialah adapter yang kami sokong dan lindungi dengan [waranti](/warranty). Adapter lain mungkin boleh bersambung, tetapi kami tidak pasti sejauh mana ia berfungsi.', // [NR] [C5]
      },
      {
        id: 'other-apps',
        q: 'Boleh guna BYKI OBD dengan app lain?',
        a: 'BYKI OBD {fact:adapter.commandSet}, jadi banyak app OBD2 boleh bersambung kepadanya. Kami hanya membantu untuk penggunaan bersama app BYKI.', // [NR] [C5]
      },
      {
        id: 'car-warranty',
        q: 'BYKI menjejaskan waranti kereta saya?', // [NR] the key screen
        a: 'BYKI OBD dipasang pada port OBD2 standard, dan app BYKI hanya membaca data melainkan anda memilih untuk memadam kod kerosakan. Terma waranti kereta anda ditetapkan pengeluar atau pengedar kereta, jadi jika anda tidak pasti, tanya mereka sebelum menggunakan mana-mana adapter OBD2.', // [NR] 03b §6.9
      },
      {
        id: 'damage',
        q: 'BYKI boleh rosakkan kereta saya?',
        a: 'App BYKI hanya membaca data daripada kereta. Satu-satunya perubahan yang boleh dibuatnya ialah memadam kod kerosakan, dan hanya apabila anda memilih untuk berbuat demikian.', // launch fixes §17
      },
      {
        id: 'abs',
        q: 'BYKI boleh baca kerosakan ABS dan beg udara?',
        a: 'Tidak. BYKI membaca komputer enjin dan emisi, iaitu sistem yang diliputi OBD2. {fact:scope.notRead}', // [NR]
      },
      {
        id: 'mechanic',
        q: 'BYKI boleh ganti mekanik?',
        a: 'Tidak. BYKI menunjukkan apa yang dilaporkan kereta anda dan menerangkannya. Mekanik masih diperlukan untuk mencari punca dan membaikinya.',
      },
      {
        id: 'certified',
        q: 'BYKI OBD ada pensijilan?', // [NR] [new]
        a: '{fact:adapter.certification}',
      },
    ],
    order: {
      id: 'order',
      q: 'Bagaimana cara memesan BYKI OBD?',
      a: 'Pesanan akan dibuka dalam masa terdekat. Sebelum itu, sertai [Komuniti BYKI](/community) di WhatsApp untuk kemas kini lebih cepat.', // [NR] [new] ruling C29
      before: 'Pesanan dibuka pada {date}, pukul {time}\u00A0MYT. Sebelum itu, sertai [Komuniti BYKI](/community) di WhatsApp untuk kemas kini lebih cepat.', // [NR] [new] before_open, as /ms/community writes the time
    },
    price: {
      id: 'price',
      q: 'Berapa harga BYKI OBD?',
      a: 'BYKI OBD berharga {price}.',
      launch: 'BYKI OBD berharga {price}, harga pelancaran sehingga {until}. Selepas itu, harganya {next}.', // [NR] [new]
      when: '{date}, {time}\u00A0MYT', // [NR] [new] as 03b §2.5 writes it
    },
  },

  orders: {
    h: 'Pesanan dan penghantaran', // [NR]
    items: {
      how: {
        q: 'Bagaimana cara memesan?', // [NR]
        a: 'Isi [borang pesanan](/order) dengan alamat penghantaran anda, kemudian bayar dalam talian melalui perbankan dalam talian FPX atau e-dompet. Resit anda dihantar melalui e-mel.', // [NR] the developer's answer
      },
      methods: {
        q: 'Boleh bayar dengan cara apa?', // [NR]
        a: 'Anda boleh membayar melalui {methods}. {fact:payment.credentials}', // [NR] [new]
      },
      delivery: {
        q: 'Berapa kos penghantaran?', // [NR] the developer's
        a: 'Kos penghantaran {west} di Semenanjung Malaysia dan {east} ke Sabah, Sarawak dan Labuan, untuk satu pesanan. Kami menghantar ke seluruh Malaysia.', // [NR] the developer's
      },
      receipt: {
        q: 'Saya akan dapat resit?', // [NR]
        a: 'Ya. Kami menghantar resit melalui e-mel sebaik sahaja pembayaran anda disahkan. Simpan resit itu kerana ia bukti untuk tuntutan waranti.', // [NR] 03b §6.9
      },
      failed: {
        q: 'Pembayaran saya gagal, atau saya tidak pasti sama ada ia berjaya.', // [NR]
        a: 'Kami menghantar resit melalui e-mel sebaik sahaja pembayaran anda disahkan. Jika wang telah ditolak daripada akaun anda dan resit belum diterima, jangan bayar sekali lagi: [hubungi kami](/support#contact) dengan nombor pesanan anda.', // [NR]
      },
      cancel: {
        q: 'Boleh batalkan pesanan?', // [NR]
        a: 'Ya, sebelum pesanan dihantar keluar, dengan bayaran balik penuh.', // [NR] 03b §6.9
        link: 'Pemulangan dan bayaran balik',
      },
      workshop: {
        q: 'Bengkel boleh buat pesanan di sini?', // [NR]
        a: 'Laman web ini menjual kepada pemandu, sehingga {max} unit setiap pesanan. Untuk bengkel, [hubungi kami](/support#contact).', // [NR] 03b §6.9
      },
    },
    methods: {
      FPX: 'perbankan dalam talian FPX', // [NR] [new]
      ewallet: 'e-dompet', // [NR] [new] the developer's payment service
      bank_transfer: 'pindahan bank', // [NR] [new]
      duitnow: 'DuitNow',
    },
    or: ' atau ',
    days: '{from} hingga {to}',
  },

  setup: {
    h: 'Setup', // [NR]
    paths: {
      start: 'Mula menggunakan',
      connect: 'Menyambung ke adapter',
    },
    app: {
      h: 'App BYKI',
      items: [
        {
          id: 'download',
          q: 'Di mana saya boleh muat turun app ini?',
          a: 'App BYKI akan tersedia di Google Play. Sertai [Komuniti BYKI](/community) untuk tahu lebih awal.', // [NR] C55's store line, with its action; Google Play only (item 11)
          iphone: 'Guna iPhone? App iPhone sedang diuji sebelum dilancarkan di App Store: [sertai sebagai penguji](/iphone).', // [NR] the tester line (item 11), as the English
          // Once a store link is set: the links that are set, as text, in the badges' own Malay words (badges.md §4, §8).
          stores: {
            appStore: 'Muat turun pada App Store', // [NR] Apple's Malay badge artwork
            playStore: 'Dapatkan di Google Play', // [NR] Google's Malay badge words
          },
        },
        {
          id: 'account',
          q: 'Perlu akaun atau internet?',
          a: '{fact:app.account}. {fact:app.offline}. Anda hanya memerlukan internet untuk menghantar soalan melalui WhatsApp.', // [C5]
        },
        {
          id: 'languages',
          q: 'App ini ada dalam bahasa apa?',
          a: '{fact:app.languages}. Anda boleh menukar bahasa dalam Tetapan.',
        },
        {
          id: 'storage',
          q: 'Di mana keputusan semakan saya disimpan?',
          a: '{fact:app.storage}. {fact:app.delete}.',
        },
      ],
    },
    adapter: {
      h: 'Adapter BYKI OBD',
      items: [
        {
          id: 'plugged-in',
          q: 'Boleh biarkan adapter terpasang?',
          a: 'Port OBD2 ada kuasa walaupun enjin dimatikan, jadi adapter menggunakan sedikit kuasa bateri semasa kereta diparkir. Jika kereta akan diparkir lebih daripada beberapa hari, cabut adapter.', // [NR] 03b §5 row 22
        },
        {
          id: 'two-phones',
          q: 'Boleh dua telefon guna adapter serentak?',
          a: 'Tidak. Adapter bersambung dengan satu telefon pada satu masa. Putuskan sambungan telefon pertama sebelum menyambungkan telefon lain.',
        },
      ],
    },
  },

  connection: {
    h: 'Masalah sambungan', // [NR]
    paths: {
      'not-found': '{fact:adapter.bluetoothName} tidak muncul dalam senarai',
      pin: 'Telefon saya meminta PIN', // [NR] [new]
      'no-response': 'BYKI bersambung, tetapi kereta tidak menjawab',
      drops: 'Sambungan terputus semasa memandu',
    },
    items: [
      {
        id: 'not-found',
        q: 'Telefon saya tidak menemui adapter. Apa yang perlu dilakukan?',
        a: 'Tanggalkan adapter, pasang semula, tunggu lima saat dan cari sekali lagi dalam app BYKI, bukan dalam tetapan Bluetooth telefon anda. Adapter dipaparkan di situ sebagai {fact:adapter.bluetoothName}.', // launch fixes §7
        link: 'Penyelesaian masalah',
      },
    ],
  },

  results: {
    h: 'Baca keputusan', // [NR]
    paths: {
      results: 'Memahami keputusan',
      'not-checked': 'Sesetengah sistem memaparkan Tidak diperiksa',
      'code-returns': 'Kod kerosakan muncul semula selepas dipadam',
      'light-no-code': 'Lampu check engine menyala tetapi BYKI tidak menemui kod kerosakan',
      codes: 'Taip kod anda sendiri', // [NR] the key screen
    },
    items: [
      {
        id: 'clearing',
        q: 'Padam kod kerosakan akan baiki kereta saya?',
        a: 'Tidak. Memadam kod membuang kod itu dan memadamkan lampu check engine. Jika kerosakan masih ada, kedua-duanya akan muncul semula.',
      },
    ],
  },

  warranty: {
    h: 'Waranti seumur hidup untuk BYKI OBD',
    lead: 'BYKI OBD disertakan waranti seumur hidup. [Halaman waranti](/warranty) menerangkan janji kami dan cara membuat tuntutan.', // [NR] 03b §6.9; request legal-002
    returns: 'Pemulangan dan bayaran balik',
  },

  contact: {
    h: 'Hubungi kami',
    lead: 'Untuk bantuan berkaitan app, adapter atau pesanan anda.', // [NR] 03b §6.9
    email: 'E-mel', // [NR] [new]
    phone: 'Telefon', // [NR] [new]
    whatsapp: 'WhatsApp', // label baris; nombor dari site.whatsapp
    hours: 'Waktu operasi', // [NR] [new]
    emailValue: '{fact:company.email}',
    phoneValue: '{fact:company.phone}',
    hoursValue: '{fact:company.hours}',
    status: {
      // R3 (the owner's item 4): no heading, as the English.
      action: 'Sertai Komuniti BYKI', // [NR] C55, as commerce.js buy.closed.primary
    },
  },
};
