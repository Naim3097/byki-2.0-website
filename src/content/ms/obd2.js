// Words for /ms/obd2, "The reference" (Bahasa Malaysia). Owner: the obd2 builder; meta by the foundation. Shape: 07 §6.2 and docs/revamp/build/contracts.md.
// Plain data only. {fact:id} is filled at build time from src/content/facts.js; {name} at run time.
// Lines marked [NR] need a native Malay speaker (03b §8). [new] marks an interface string no document supplies (ruling C21).
// Sources: 772ca36 src/content/ms.js 646-840, kept by 03b §6.8 with its changes (679 removed; 686 without the
// US year, worded as 03b §5 row 18 words it; 703 with the app's P0171 causes, worded as the demo's Malay sample
// data words them; 761 becomes "Mod OBD2"; 822 hidden while IM Readiness and Freeze Frame are gated); meta from
// 03 §6.2 (ruling C8); meta.ogLine and meta.ogLabel from request assets-002; the #light alt from
// docs/revamp/build/generated/manifest.md §1 and its caption from ruling C22.
// Old lines kept word for word carry no mark; every changed or new Malay line is marked [NR].
// Numbers and standard names (protocols, pins, services, PIDs, units, code titles) live in src/data/obd2.js.
export default {
  meta: {
    title: 'Apa itu OBD2? Port, kod kerosakan dan data langsung | BYKI', // [NR]
    description: 'Cara OBD2 berfungsi: lokasi port, cara membaca kod kerosakan seperti P0420, maksud lampu check engine dan bacaan langsung yang dilaporkan kereta.', // [NR]
    ogAlt: 'BYKI. Apa itu OBD2? Contoh kod kerosakan P0420.', // [NR]
    ogLine: 'Apa itu OBD2?',
    ogLabel: 'Kod kerosakan · Contoh', // [NR] request assets-002
    updated: '2026-12-30',
  },
  head: {
    h: 'Apa itu OBD2?',
    lead: 'OBD2 ialah sistem standard yang digunakan kereta untuk memantau dirinya dan melaporkan kerosakan.', // R3: the page's own description is gone, as the English
  },
  what: {
    nav: 'Cara OBD2 berfungsi',
    h: 'Cara OBD2 berfungsi',
    texts: [
      'OBD bermaksud on-board diagnostics, iaitu diagnostik terbina dalam kereta. Komputer enjin memantau sensornya sepanjang masa. Apabila sesuatu bacaan berada di luar julat, komputer menyimpan kod kerosakan dan, untuk kerosakan yang lebih serius, menyalakan lampu check engine.',
      'OBD2 ialah generasi kedua sistem ini, dengan port yang sama, format kod yang sama dan arahan yang sama untuk pelbagai jenama kereta. Ia dicipta untuk kawalan emisi, jadi ia terutamanya meliputi sistem enjin dan ekzos.',
    ],
    facts: [
      ['Port', '16 pin, dengan bentuk yang sama pada setiap kereta OBD2'], // [NR] "setiap kereta OBD2", as the English (03b §2.5)
      ['Format kod', 'Satu huruf dan empat aksara, contohnya P0171'],
      ['Arahan', 'Sepuluh servis standard yang boleh digunakan mana-mana scanner'],
      ['EOBD', 'Versi OBD2 di Eropah. Bagi pemandu, fungsinya sama sahaja'],
    ],
  },
  socket: {
    nav: 'Port dan protokol',
    h: 'Port OBD2 dan protokolnya',
    text: 'Setiap kereta OBD2 ada port yang sama, tetapi setiap kereta menggunakan satu daripada lima protokol komunikasi. Pilih satu protokol untuk melihat pin yang digunakannya.',
    pick: 'Protokol', // [new] [NR] the protocol picker's name
    figure: 'Port OBD2 dengan 16 pin. Menyala untuk {protocol}: pin {pins}', // [new] [NR] the drawing's accessible name
    pin: 'Pin {n}: {name}',
    after: 'Pin 4 dan 5 ialah ground, dan pin 16 ialah kuasa bateri. Tiga pin ini disambungkan pada setiap kereta OBD2. Pin 16 ada kuasa walaupun ignition dimatikan, dan dari situlah adapter mendapat kuasanya.', // [NR] "setiap kereta OBD2" (03b §2.5)
    tableH: 'Lima protokol OBD2',
    byki: 'BYKI menyokong kelima-lima protokol dan mengenal pasti protokol kereta anda secara automatik semasa bersambung. Soalan yang BYKI tanya sama pada kelima-lima protokol, jadi BYKI berfungsi dengan cara yang sama walau apa pun protokol kereta anda.', // [NR]
    cols: ['Protokol', 'Standard', 'Pin', 'Kelajuan'],
    pins: { // the pins a protocol lights; 4, 5 and 16 are in after (the old page named only these)
      '2': 'Bas SAE J1850, positif',
      '6': 'CAN high',
      '7': 'K-line',
      '10': 'Bas SAE J1850, negatif',
      '14': 'CAN low',
      '15': 'L-line',
    },
    protocols: {
      can: ['Kebanyakan kereta buatan sekitar tahun 2008 ke atas', '250 atau 500 kbit/s'], // [NR]
      kwp: ['Banyak kereta buatan sekitar tahun 2000 hingga 2010', 'Sehingga 10.4 kbit/s'], // [NR]
      iso: ['Banyak kereta Asia dan Eropah buatan sehingga sekitar tahun 2005', '10.4 kbit/s'], // [NR]
      pwm: ['Kereta kumpulan Ford buatan sehingga sekitar tahun 2007', '41.6 kbit/s'], // [NR]
      vpw: ['Kereta GM dan Chrysler buatan sehingga sekitar tahun 2007', '10.4 kbit/s'], // [NR]
    },
  },
  codes: {
    nav: 'Membaca kod kerosakan',
    h: 'Cara membaca kod kerosakan',
    text: 'Kod kerosakan ada lima aksara, dan setiap satunya ada maksud. Pilih satu contoh atau masukkan satu kod untuk melihat maksud setiap aksara.', // [NR] the picker joins the field
    kindsH: 'Jenis kod kerosakan',
    facts: [
      ['Disahkan', 'Kereta sudah mengesan kerosakan ini dalam beberapa pemanduan dan mengesahkannya. Lampu check engine biasanya menyala'],
      ['Belum pasti', 'Dikesan pada satu pemanduan. Jika tidak berulang, kereta akan membuangnya'],
      ['Kekal', 'Kekal selepas kod dipadam, sehingga kereta lulus ujiannya sendiri. Scanner tidak boleh memadamnya'],
    ],
    // 703, with the causes of the app's P0171 entry, as the demo's Malay sample data words them (03b §5 row 19).
    after: 'Kod kerosakan memberitahu di mana kereta mengesan masalah, tetapi tidak memberitahu bahagian mana yang perlu diganti. Sebagai contoh, P0171 bermaksud campuran bahan api terlalu kurus (lean). Puncanya mungkin kebocoran udara, pam bahan api lemah atau injektor kotor, dan mekanik perlu memeriksa yang mana satu.', // [NR]
  },
  decoder: {
    pick: 'Contoh',
    field: 'Kod kerosakan',
    hint: 'Lima aksara, contohnya P0420', // [new] [NR]
    label: 'Kod kerosakan · Contoh', // [NR] the readout's label for an example: the share card's label (request assets-002)
    labelTyped: 'Kod kerosakan', // [new] the readout's label for a code the visitor typed
    parts: ['Sistem', 'Ditakrif oleh', 'Kawasan', 'Kerosakan'],
    systems: {
      P: ['Powertrain', 'Enjin, gearbox dan emisi'],
      B: ['Badan', 'Beg udara, tempat duduk, penyaman udara dan lampu'],
      C: ['Casis', 'Brek, stereng dan suspensi'],
      U: ['Rangkaian', 'Komunikasi antara komputer kereta'],
    },
    standard: ['Standard', 'Maksud yang sama pada setiap jenama'],
    maker: ['Pengeluar', 'Maksud bergantung pada jenama'],
    powertrain: {
      '0': 'Pemeteran bahan api dan udara, kawalan emisi',
      '1': 'Pemeteran bahan api dan udara',
      '2': 'Pemeteran bahan api dan udara, litar injektor', // [NR] "injektor", as in the P0171 causes (one name per thing, 03b §2.2 rule 5)
      '3': 'Sistem pencucuhan atau misfire',
      '4': 'Kawalan emisi',
      '5': 'Kelajuan kenderaan dan kawalan idle',
      '6': 'Komputer dan litar output',
      '7': 'Transmisi',
      '8': 'Transmisi',
      '9': 'Transmisi',
      A: 'Pacuan hibrid',
      B: 'Pacuan hibrid',
      C: 'Pacuan hibrid',
    },
    network: {
      '0': 'Pendawaian rangkaian',
      '1': 'Komunikasi dengan komputer terputus',
      '2': 'Komunikasi dengan komputer terputus',
      '3': 'Perisian tidak sepadan',
      '4': 'Data tidak sah',
    },
    group: 'Kumpulan {x}',
    makerArea: 'Ditakrif pengeluar',
    fault: 'Kerosakan {n} dalam kawasan ini',
    withTitle: 'Dalam app BYKI, anda juga melihat tanda-tanda, punca biasa dan langkah yang perlu diambil.',
    standardOnly: 'Ini kod standard. Baca kod ini dalam app BYKI untuk melihat maksudnya dan langkah yang perlu diambil.',
    // Qualified as the fact codes.makes is (06 C23): the app explains a maker's codes only for the makes it covers.
    makerOnly: 'Ini kod khusus pengeluar. Tetapkan jenama kereta anda dalam app BYKI untuk melihat maksudnya untuk kereta anda, jika app meliputi jenama itu.', // [NR]
    invalid: 'Kod kerosakan bermula dengan P, B, C atau U, diikuti empat aksara. Contoh: P0171.',
    empty: 'Masukkan kod kerosakan.',
    demo: 'Lihat cara app BYKI menerangkannya', // [NR] 04 §5.7: P0171 and P0300, the demo's two codes
    demoOther: 'Lihat app BYKI pada kereta contoh', // [new] [NR] 04 §5.7: every other code ("Kereta contoh", glossary)
  },
  light: {
    nav: 'Lampu check engine',
    h: 'Maksud lampu check engine',
    facts: [
      ['Menyala tetap', 'Terdapat kod kerosakan tersimpan. Dalam kebanyakan kes kereta selamat dipandu, tetapi baca kod itu dalam masa terdekat'], // [NR] "soon" is "dalam masa terdekat" (03b §2.2 rule 10)
      ['Berkelip', 'Enjin mengalami misfire yang teruk. Kurangkan kelajuan dan periksakan kereta dengan segera'],
      ['Semasa dihidupkan', 'Lampu menyala seketika, kemudian padam. Ini normal. Kereta sedang menguji lampu itu'],
      ['Padam semula', 'Kerosakan itu sudah tidak berlaku. Kodnya mungkin masih tersimpan'],
    ],
    after: 'Lampu check engine hanya meliputi sistem enjin dan emisi. Brek, beg udara dan stereng ada lampu amaran sendiri dan bukan sebahagian daripada OBD2.',
    alt: 'Lampu check engine menyala: simbol enjin berwarna ambar pada panel instrumen yang gelap', // [NR] manifest §1
    // R3 (the owner's item 4): no caption, as the English.
  },
  services: {
    nav: 'Mod OBD2', // [NR] 03b §6.8: 761 in BM becomes "Mod OBD2"
    h: 'Servis OBD2 (mod)',
    text: 'OBD2 mentakrifkan sepuluh servis, bernombor 01 hingga 0A. Bengkel sering memanggilnya mod. Setiap scanner OBD2 menggunakan servis yang sama.',
    cols: ['No.', 'Servis', 'Apa yang diberikan', 'Dalam BYKI'],
    yes: 'Ya',
    no: 'Tidak',
    unknown: 'Jika kereta melaporkannya', // [NR] [new] R3 (CHECK-UI F2)
    rows: {
      '01': ['Data langsung', 'Bacaan enjin semasa'],
      '02': ['Freeze frame', 'Bacaan yang disimpan semasa kerosakan dikesan'],
      '03': ['Kod kerosakan tersimpan', 'Kerosakan yang telah disahkan kereta'],
      '04': ['Padam kod', 'Memadam kod tersimpan dan memadamkan lampu check engine'],
      '05': ['Ujian sensor oksigen', 'Digunakan kereta lama. Kereta CAN melaporkannya dalam servis 06'],
      '06': ['Keputusan ujian terbina dalam', 'Keputusan ujian komponen oleh kereta itu sendiri'],
      '07': ['Kod kerosakan belum pasti', 'Kerosakan yang dikesan sekali dan belum disahkan'],
      '08': ['Kawalan sistem', 'Membolehkan scanner menjalankan ujian pada kereta'],
      '09': ['Maklumat kenderaan', 'VIN dan nombor kalibrasi'],
      '0A': ['Kod kerosakan kekal', 'Kod yang hanya boleh dibuang ujian kereta itu sendiri'],
    },
  },
  readings: {
    nav: 'Bacaan data langsung',
    h: 'Bacaan data langsung yang biasa (PID)',
    text: 'Setiap bacaan langsung ada nombor standard yang dipanggil PID. Kereta hanya melaporkan bacaan yang ada sensornya, jadi senarainya berbeza antara kereta. Ini bacaan yang paling kerap digunakan pemandu.',
    cols: ['PID', 'Bacaan', 'Unit', 'Apa yang ditunjukkan', 'Nilai biasa'],
    // Unit yang ditulis berbeza dalam bahasa ini, seperti dalam aplikasi. Unit lain seperti dalam standard.
    units: { 'km/h': 'km/j' },
    rows: {
      '05': ['Suhu penyejuk', 'Suhu operasi enjin', '{fact:live.coolant}'],
      '0C': ['Kelajuan enjin', 'Berapa laju enjin berputar', '{fact:live.idle}'],
      '0D': ['Kelajuan kenderaan', 'Kelajuan yang diukur komputer enjin', ''],
      '04': ['Beban enjin', 'Berapa kuat enjin sedang bekerja', ''],
      '11': ['Kedudukan pendikit', 'Sejauh mana pendikit terbuka', ''],
      '06': ['Fuel trim jangka pendek', 'Pembetulan segera pada campuran bahan api', '{fact:live.trim}'],
      '07': ['Fuel trim jangka panjang', 'Pembetulan yang dipelajari pada campuran bahan api', '{fact:live.trim}'],
      '0B': ['Tekanan manifold masukan', 'Tekanan udara dalam manifold masukan', ''],
      '0F': ['Suhu udara masuk', 'Suhu udara yang memasuki enjin', ''],
      '10': ['Aliran jisim udara', 'Jumlah udara yang memasuki enjin, jika kereta ada sensor ini', ''],
      '0E': ['Timing advance', 'Pemasaan pencucuhan', ''],
      '42': ['Voltan modul kawalan', 'Voltan pada komputer enjin', '{fact:live.voltage}'],
      '2F': ['Paras bahan api', 'Paras bahan api daripada sensor tangki', ''],
      '1F': ['Masa enjin hidup', 'Masa sejak enjin dihidupkan', ''],
      '33': ['Tekanan barometrik', 'Tekanan udara luar', ''],
      '46': ['Suhu udara luar', 'Suhu udara luar, jika kereta melaporkannya', ''],
    },
    note: 'Nilai biasa ini untuk enjin petrol yang sudah panas dan dalam keadaan baik.', // R3: the second sentence is gone, as the English
  },
  tests: {
    nav: 'Readiness dan freeze frame',
    h: 'Monitor readiness dan freeze frame',
    text: 'Semasa anda memandu, kereta menguji sistem emisinya sendiri. Setiap ujian dipanggil monitor. Readiness menunjukkan monitor yang telah selesai sejak kod kerosakan kali terakhir dipadam.',
    monitors: [
      ['Misfire', 'Mengesan silinder yang gagal menyala'],
      ['Sistem bahan api', 'Memantau sejauh mana campuran bahan api sedang dibetulkan'],
      ['Komponen', 'Memeriksa sensor dan pendawaian untuk kerosakan'],
      ['Pemangkin', 'Memeriksa sama ada penukar pemangkin (catalytic converter) berfungsi'],
      ['Sistem EVAP', 'Memeriksa kebocoran wap pada tangki bahan api'],
      ['Sensor oksigen', 'Memeriksa sensor yang mengukur gas ekzos'],
      ['Pemanas sensor oksigen', 'Memeriksa pemanas dalam sensor itu'],
      ['EGR / VVT', 'Memeriksa kitar semula gas ekzos atau pemasaan injap'],
    ],
    after: 'Semua monitor bermula semula selepas kod kerosakan dipadam atau bateri ditanggalkan. Kebanyakannya selesai dalam beberapa hari pemanduan bercampur yang merangkumi permulaan enjin sejuk, pemanduan di bandar dan pemanduan stabil di lebuh raya. Pemeriksaan kenderaan yang membaca readiness memerlukan monitor itu selesai.',
    frameH: 'Freeze frame',
    frameText: 'Apabila sesuatu kerosakan menetapkan kod, kereta menyimpan bacaan enjin pada saat itu, seperti kelajuan, beban, suhu dan fuel trim. Mekanik menggunakannya untuk melihat keadaan semasa kerosakan itu berlaku.',
    // 822, the link to the app's IM Readiness and Freeze Frame, stays out while they are gated (03 §5.2; Q8).
  },
  words: {
    nav: 'Glosari',
    h: 'Glosari OBD2',
    items: [
      ['CAN', 'Controller Area Network. Pendawaian dan protokol yang digunakan kereta moden antara komputernya.'],
      ['DTC', 'Diagnostic trouble code. Nama standard untuk kod kerosakan seperti P0171.'],
      ['ECU', 'Electronic control unit. Salah satu komputer kereta. Komputer enjin sering dipanggil ECM atau PCM.'],
      ['EOBD', 'Versi OBD2 di Eropah.'],
      ['Freeze frame', 'Bacaan enjin yang disimpan kereta pada saat sesuatu kerosakan dikesan.'],
      ['Fuel trim', 'Jumlah bahan api yang ditambah atau dikurangkan komputer enjin untuk memastikan campuran betul.'],
      ['MIL', 'Malfunction indicator lamp. Nama rasmi untuk lampu check engine.'],
      ['PID', 'Parameter ID. Nombor untuk sesuatu bacaan langsung, seperti 05 untuk suhu penyejuk.'],
      ['Readiness', 'Sama ada ujian kendiri emisi kereta telah selesai sejak kod kerosakan kali terakhir dipadam.'],
      ['VIN', 'Vehicle identification number. Nombor 17 aksara yang mengenal pasti kereta.'],
    ],
  },
};
