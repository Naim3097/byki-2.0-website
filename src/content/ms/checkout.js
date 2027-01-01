// Words for the checkout route (Bahasa Malaysia), "The counter". Owner: the commerce UI builder; meta by the foundation.
// Shape: 07 §6.2 and docs/revamp/build/contracts.md.
// Plain data only. {fact:id} is filled at build time from src/content/facts.js; {name} at run time.
// Lines marked [NR] need a native Malay speaker (03b §8); [new] marks a line no document gives word for word (ruling C21).
// Sources: 05 §3.2, 03b §6.2, the key screen direction/final/checkout.html (its data-ms lines), rulings C29, C30 and
// C37 (the requirement block before you buy and the confirmation).
// Meta source: Title 03 §6.2; description new and the same in every commerce state.
export default {
  meta: {
    title: 'Pembayaran | BYKI',
    description: 'Halaman pembayaran BYKI OBD. Apabila pesanan dibuka, anda menyemak pesanan, mengisi butiran penghantaran dan membayar.', // [NR] R1 (ORCH-to-BUY): true for LeanX and for bank transfer
    ogAlt: 'BYKI. Kereta anda ada suara. Anak panah cahaya hijau di atas latar hitam.', // [NR]
    updated: '2026-12-29',
  },
  // The H1s say "Checkout" as the English ones do (05 §3.1, §3.2; ruling C11) and as the Malay title does (03 §6.2:
  // "Pembayaran | BYKI"). The key screen's "Pesanan anda" (03b §6.2, Checkout) and "Pesanan belum dibuka" translated
  // "Your order" and "Ordering is not open yet", which 05's English replaced.
  title: 'Pembayaran', // [NR]
  closed: {
    heading: 'Pembayaran belum dibuka', // [NR]
    text: 'BYKI OBD belum boleh dibeli di laman web ini. Anda tidak dikenakan sebarang bayaran.', // [NR]
    note: 'Sebelum itu, sertai Komuniti BYKI untuk kemas kini lebih cepat, atau semak sama ada BYKI berfungsi dengan kereta anda.', // [NR] [new] moved from commerce.js
  },
  notCharged: 'Anda tidak dikenakan sebarang bayaran.', // [NR] [new]
  inProgress: 'Anda mempunyai pesanan yang sedang diproses: {orderNo}.', // [NR]
  inProgressLink: 'Lihat statusnya', // [NR]
  sumLine: '{qty} × {name} · Jumlah {total}', // [NR]
  before: {
    heading: 'Sebelum membeli', // [NR]
    // The requirement block (ruling C37): see the English file. The iPhone line hides while app.ios is empty.
    text: 'BYKI berfungsi dengan kereta petrol, diesel dan hibrid yang menyokong OBD2, dan boleh digunakan pada {fact:app.platforms}.', // [NR] C37
    android: 'Android: {fact:app.android}.', // [NR] C37
    iphone: 'iPhone: {fact:app.ios}.', // [NR] C37
    link: 'Semak kereta anda', // [NR]
  },
  details: {
    heading: 'Butiran anda',
    name: 'Nama penuh',
    nameHint: 'Seperti yang patut tertera pada bungkusan', // [NR]
    email: 'E-mel',
    emailHint: 'Kami menghantar resit anda ke sini', // [NR]
    phone: 'Nombor telefon bimbit',
    phoneHint: 'Untuk kurier, contohnya 012 345 6789', // [NR]
  },
  address: {
    heading: 'Alamat penghantaran',
    line1: 'Alamat baris 1',
    line2: 'Alamat baris 2',
    postcode: 'Poskod',
    city: 'Bandar',
    state: 'Negeri',
    choose: 'Pilih negeri anda', // [NR]
  },
  states: [
    { value: 'MY-01', label: 'Johor' },
    { value: 'MY-02', label: 'Kedah' },
    { value: 'MY-03', label: 'Kelantan' },
    { value: 'MY-14', label: 'Wilayah Persekutuan Kuala Lumpur' },
    { value: 'MY-15', label: 'Wilayah Persekutuan Labuan' },
    { value: 'MY-04', label: 'Melaka' },
    { value: 'MY-05', label: 'Negeri Sembilan' },
    { value: 'MY-06', label: 'Pahang' },
    { value: 'MY-08', label: 'Perak' },
    { value: 'MY-09', label: 'Perlis' },
    { value: 'MY-07', label: 'Pulau Pinang' },
    { value: 'MY-16', label: 'Wilayah Persekutuan Putrajaya' },
    { value: 'MY-12', label: 'Sabah' },
    { value: 'MY-13', label: 'Sarawak' },
    { value: 'MY-10', label: 'Selangor' },
    { value: 'MY-11', label: 'Terengganu' },
  ],
  summary: {
    heading: 'Ringkasan pesanan',
    line: '{name} × {qty}',
    delivery: 'Penghantaran',
    deliveryTo: 'Penghantaran ke {zone}', // [NR]
    deliveryLater: 'Dipaparkan selepas anda mengisi poskod dan negeri', // [NR] [new]
    total: 'Jumlah',
    taxes: 'Termasuk semua cukai. Anda membayar jumlah ini sahaja.', // [NR]
  },
  payline: {
    online: 'Pembayaran: {methods}, di halaman selamat penyedia pembayaran kami.', // [NR]
    transfer: 'Pembayaran: {methods}. Kami memaparkan butiran akaun selepas anda membuat pesanan.', // [NR]
  },
  change: {
    online: 'Semak butiran anda. Anda boleh mengubahnya sehingga anda menekan Bayar.', // [NR]
    transfer: 'Semak butiran anda. Anda boleh mengubahnya sehingga anda membuat pesanan.', // [NR] [new]
  },
  confirm: 'Telefon yang akan menjalankan BYKI memenuhi keperluan telefon di atas, dan kereta itu ialah kereta petrol, diesel atau hibrid yang menyokong OBD2.', // [NR] C37
  agree: {
    online: 'Dengan membayar, anda bersetuju dengan [Terma jualan](/terms). Penghantaran, pemulangan dan waranti seumur hidup diterangkan dalam [Penghantaran](/shipping), [Pemulangan](/returns) dan [Waranti](/warranty). Kami menggunakan butiran anda hanya untuk menghantar dan menyokong pesanan anda: baca [Dasar privasi](/privacy).', // [NR]
    transfer: 'Dengan membuat pesanan ini, anda bersetuju dengan [Terma jualan](/terms). Penghantaran, pemulangan dan waranti seumur hidup diterangkan dalam [Penghantaran](/shipping), [Pemulangan](/returns) dan [Waranti](/warranty). Kami menggunakan butiran anda hanya untuk menghantar dan menyokong pesanan anda: baca [Dasar privasi](/privacy).', // [NR]
  },
  pay: {
    online: 'Bayar {total}',
    onlineNoTotal: 'Bayar', // [new] S5: until the postcode and state give the delivery fee, Pay shows no figure
    transfer: 'Buat pesanan', // [NR]
    busyOnline: 'Membuka halaman pembayaran selamat', // [NR]
    busyTransfer: 'Membuat pesanan anda', // [NR]
  },
  under: 'Anda akan membayar di halaman selamat penyedia pembayaran kami. BYKI tidak pernah melihat kata laluan perbankan atau butiran kad anda.', // [NR]
  why: 'Kami menggunakan butiran ini untuk menghantar pesanan anda, menghantar resit dan mengurus tuntutan waranti. Kurier menerima nama, nombor telefon dan alamat anda. [Dasar privasi](/privacy)', // [NR]
  questions: 'Ada soalan sebelum membeli? E-mel {fact:company.email}.', // [NR]
  hp: 'Biarkan ruangan ini kosong', // [NR] [new]
  errors: {
    heading: 'Semak butiran ini', // [NR]
    qty: 'Anda boleh memesan sehingga {max} unit pada satu masa.', // [NR]
    name: 'Masukkan nama penuh anda.', // [NR]
    email: 'Masukkan alamat e-mel, contohnya nama@example.com.', // [NR] 03b's contoh.com is a real domain; example.com is reserved (RFC 2606), as in English
    phone: 'Masukkan nombor telefon bimbit Malaysia, contohnya 012 345 6789.', // [NR]
    line1: 'Masukkan baris pertama alamat anda.', // [NR]
    line2: 'Pendekkan baris kedua alamat anda.', // [NR] [new]
    postcode: 'Masukkan poskod Malaysia 5 digit.', // [NR]
    city: 'Masukkan bandar anda.', // [NR]
    state: 'Pilih negeri anda.', // [NR]
    zoneEast: 'Poskod ini di Sabah, Sarawak atau Labuan, tetapi negeri yang anda pilih di Semenanjung Malaysia. Semak poskod atau negeri.', // [NR]
    zoneWest: 'Poskod ini di Semenanjung Malaysia, tetapi negeri yang anda pilih di Sabah, Sarawak atau Labuan. Semak poskod atau negeri.', // [NR]
    confirm: 'Tandakan kotak ini untuk mengesahkan BYKI berfungsi dengan telefon dan kereta itu.', // [NR]
  },
  server: {
    priceChanged: {
      heading: 'Harga telah berubah', // [NR]
      launch: 'Harga pelancaran tamat pada {date}, pukul {time}\u00A0MYT. Harga penyesuai kini {price}. Jumlah baharu anda ialah {total}. Semak jumlah sebelum membayar.', // [NR]
      other: 'Jumlah kini {total}. Semak jumlah sebelum membayar.', // [NR]
    },
    soldOut: {
      heading: 'Habis dijual',
      text: 'Unit terakhir telah dibeli semasa anda membuat pembayaran. Anda tidak dikenakan bayaran.', // [NR]
    },
    fewer: {
      heading: 'Unit yang tinggal lebih sedikit', // [NR]
      text: 'Hanya {n} unit yang tinggal. Kurangkan kuantiti untuk meneruskan.', // [NR]
    },
    limit: {
      heading: 'Had pelancaran dicapai', // [NR]
      text: 'Semasa harga pelancaran, setiap pelanggan boleh membeli sehingga {cap} unit. Pesanan anda yang lain sudah termasuk {n} unit.', // [NR]
    },
    closed: {
      heading: 'Pesanan belum dibuka', // [NR]
      text: 'Pesanan tidak dibuka sekarang. Anda tidak dikenakan bayaran.', // [NR]
    },
    zone: {
      heading: 'Kami belum menghantar ke sana', // [NR]
      text: 'Kami belum menghantar ke Sabah, Sarawak atau Labuan. Anda tidak dikenakan bayaran.', // [NR]
    },
    provider: {
      heading: 'Halaman pembayaran tidak dibuka', // [NR]
      text: 'Kami tidak dapat menghubungi penyedia pembayaran. Anda tidak dikenakan bayaran. Cuba lagi sebentar lagi.', // [NR]
    },
    // The per-address limits (a 429 without a scope).
    rate: {
      heading: 'Terlalu banyak cubaan', // [NR]
      text: 'Terlalu banyak cubaan daripada sambungan ini. Tunggu {minutes} minit dan cuba lagi.', // [NR]
      textOne: 'Terlalu banyak cubaan daripada sambungan ini. Tunggu {minutes} minit dan cuba lagi.', // [NR] [new] the same as text: Malay has no plural
    },
    // The per-email limit (a 429 with scope 'email'): the same connection can still order with another address.
    rateEmail: {
      heading: 'Terlalu banyak cubaan', // [NR]
      text: 'Terlalu banyak cubaan pesanan dengan alamat e-mel ini dalam sejam yang lalu. Tunggu {minutes} minit dan cuba lagi.', // [NR] [new]
      textOne: 'Terlalu banyak cubaan pesanan dengan alamat e-mel ini dalam sejam yang lalu. Tunggu {minutes} minit dan cuba lagi.', // [NR] [new] the same as text: Malay has no plural
    },
    network: {
      heading: 'Kami tidak dapat menghubungi BYKI', // [NR]
      text: 'Semak sambungan anda dan cuba lagi. Cubaan semula dengan butiran yang sama tidak membuat pesanan kedua.', // [NR] R1 (ORCH-to-BUY): true for both methods
    },
    other: {
      heading: 'Ada masalah di pihak kami', // [NR] [new]
      text: 'Anda tidak dikenakan bayaran. Cuba lagi sebentar lagi.', // [NR] [new]
    },
    retry: 'Cuba lagi',
  },
  // The buy module's live states, the early access form, and the delivery and payment-method lines (moved from
  // commerce.js for Home's first load: request home-001). See the English file.
  buy: {
    announce: {
      early: 'Akses awal sudah bermula.', // [NR] [new] audit 14 §3.9
      open: 'Pesanan sudah dibuka.', // [NR] [new]
    },
    locked: {
      error: 'Kami tidak dapat menyemak sama ada pesanan sudah dibuka.', // [NR] [new]
      retry: 'Cuba lagi', // [NR] as errors.retry
    },
    opening: {
      when: 'Pesanan dibuka pada {date}, pukul {time}\u00A0MYT.', // [NR] as on /community
      early: 'Ahli Komuniti BYKI boleh membuat pesanan mulai {date}, pukul {time}\u00A0MYT, dengan kod yang dikongsi dalam kumpulan.', // [NR] C30
    },
    paused: {
      heading: 'Pesanan ditangguhkan', // [NR]
      text: 'Kami menangguhkan pesanan baharu buat seketika. Pesanan yang telah dibayar tidak terjejas.', // [NR]
      contact: 'Soalan tentang pesanan? [Hubungi kami](/support#contact)', // [NR]
    },
    soldOut: {
      heading: 'Habis dijual',
      text: 'BYKI OBD habis dijual buat masa ini.', // [NR] R1: no restock is promised
    },
    allReserved: {
      heading: 'Semua unit sedang dalam proses pembayaran', // [NR] [new]
      text: 'Setiap unit yang tinggal berada dalam pesanan yang sedang dibayar. Unit daripada pesanan yang tidak dibayar dalam masa yang ditetapkan akan kembali ke sini, jadi semak semula nanti.', // [NR] [new]
    },
    stateActions: {
      primary: 'Semak keserasian',
      secondary: 'Cuba demo',
    },
    open: {
      heading: 'Beli BYKI OBD', // [NR]
      label: 'BYKI OBD',
      launch: 'Harga pelancaran sehingga {date}, {time}\u00A0MYT. Mulai {nextDate}: {nextPrice}.', // [NR]
      launchOnly: 'Harga pelancaran sehingga {date}, {time}\u00A0MYT.', // [NR] [new]
      ended: 'Harga pelancaran tamat pada {date}, {time}\u00A0MYT.', // [NR]
      qty: 'Kuantiti',
      fewer: 'Kurangkan', // [NR]
      more: 'Tambah', // [NR]
      max: 'Sehingga {max} unit bagi setiap pesanan', // [NR]
      primary: 'Beli BYKI OBD', // [NR]
      included: 'Lihat apa yang disertakan', // [NR]
      bar: 'Beli · {price}', // [NR]
    },
    rows: {
      total: 'Anda akan melihat jumlah, termasuk penghantaran, sebelum membayar.', // [NR]
      taxes: 'Harga termasuk semua cukai.', // [NR] [new]
      warranty: 'Waranti seumur hidup untuk penyesuai. [Terma waranti](/warranty)',
      refund: 'Bayaran balik penuh jika ia tidak berfungsi dengan kereta anda: pulangkan dalam tempoh {fact:refund.window} selepas diterima. [Pemulangan dan bayaran balik](/returns)', // [NR] [new]
      payOnline: 'Bayar melalui {methods}, di halaman penyedia pembayaran kami. {fact:payment.credentials}', // [NR]
      payTransfer: 'Bayar melalui {methods}. Kami memaparkan butiran akaun selepas anda membuat pesanan.', // [NR] [new]
    },
  },
  early: {
    heading: 'Akses awal untuk Komuniti BYKI', // [NR] C30
    text: 'Ahli boleh membuat pesanan sekarang dengan kod yang dikongsi dalam kumpulan. Semua orang boleh membuat pesanan mulai {date}, pukul {time}\u00A0MYT.', // [NR] C30
    field: 'Kod akses awal', // [NR] C30
    button: 'Gunakan kod', // [NR] C30
    busy: 'Menyemak kod', // [NR] [new]
    wrong: 'Kod itu tidak sah. Semak kod dalam kumpulan dan cuba lagi.', // [NR] C30
    tooMany: 'Terlalu banyak cubaan. Tunggu beberapa minit, kemudian cuba lagi.', // [NR] C30
    empty: 'Masukkan kod yang dikongsi dalam kumpulan.', // [NR] [new]
    offline: 'Kami tidak dapat menyemak kod. Semak sambungan anda dan cuba lagi.', // [NR] [new]
    accepted: 'Kod diterima. Anda boleh membuat pesanan sekarang.', // [NR] [new]
    secondary: 'Sertai Komuniti BYKI', // [NR] C29
    order: 'Buat pesanan dengan kod anda', // [NR] C30
  },
  delivery: {
    west: 'Penghantaran ke Semenanjung Malaysia: {fee}.', // [NR]
    east: 'Penghantaran ke Sabah, Sarawak dan Labuan: {fee}.', // [NR]
    days: 'Biasanya {days} hari bekerja selepas dihantar keluar.', // [NR]
    range: '{min} hingga {max}',
    noEast: 'Kami belum menghantar ke Sabah, Sarawak atau Labuan.', // [NR]
    noWest: 'Kami belum menghantar ke Semenanjung Malaysia.', // [NR] [new]
    zones: {
      west: 'Semenanjung Malaysia',
      east: 'Sabah, Sarawak dan Labuan',
    },
  },
  methods: {
    FPX: 'perbankan dalam talian FPX', // [NR]
    bank_transfer: 'pindahan bank', // [NR]
    duitnow: 'pindahan DuitNow', // [NR]
    join: '{a} atau {b}',
  },
};
