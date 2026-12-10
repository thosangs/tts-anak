/*
 * Bank kata TTS Anak.
 * Setiap entri: j = jawaban (huruf besar, tanpa spasi/tanda hubung),
 *               g = gambar (emoji, atau "svg:<nama>" untuk gambar bentuk),
 *               p = petunjuk tulisan singkat,
 *               l = cara tulis yang benar (opsional, mis. "kura-kura"),
 *               baru = emoji yang belum tentu tampil di semua perangkat (emoji Unicode 13+
 *                      dan bendera negara), hanya dipakai kalau HP mendukung.
 * Menambah kata: cukup tambah baris baru di kategori yang sesuai.
 */
(function (root) {
  'use strict';

  function k(j, g, p, l, baru) {
    var o = { j: j, g: g, p: p };
    if (l) o.l = l;
    if (baru) o.baru = true;
    return o;
  }

  // Bendera negara dari kode negara dua huruf (ID, JP, ...). Bendera emoji tidak tampil di
  // sebagian komputer Windows, jadi ditandai "baru" dan hanya dipakai kalau perangkat mendukung.
  function bendera(j, kode, p, l) {
    var g = String.fromCodePoint(0x1F1E6 + kode.charCodeAt(0) - 65, 0x1F1E6 + kode.charCodeAt(1) - 65);
    return k(j, g, p, l, true);
  }

  var KATEGORI = [
    { id: 'hewan', nama: 'Hewan', gambar: '🐘' },
    { id: 'buah', nama: 'Buah', gambar: '🍉' },
    { id: 'badan', nama: 'Anggota badan', namaPendek: 'Badan', gambar: '👂' },
    { id: 'barang', nama: 'Barang', gambar: '🎒' },
    { id: 'bentuk', nama: 'Bentuk', gambar: 'svg:bintang' },
    { id: 'kota', nama: 'Kota', gambar: '🗼' },
    { id: 'bendera', nama: 'Bendera', gambar: '🇮🇩', cadangan: '🚩' }
  ];

  var BANK = {
    buah: [
      k('APEL', '🍎', 'Buah merah yang renyah'),
      k('PISANG', '🍌', 'Kuning, kesukaan monyet'),
      k('JERUK', '🍊', 'Oranye, segar, banyak airnya'),
      k('MANGGA', '🥭', 'Manis, bijinya besar dan pipih'),
      k('ANGGUR', '🍇', 'Bulat kecil, tumbuh bergerombol'),
      k('NANAS', '🍍', 'Kulitnya bersisik, bermahkota daun'),
      k('SEMANGKA', '🍉', 'Hijau di luar, merah di dalam'),
      k('STROBERI', '🍓', 'Merah dengan bintik biji kecil'),
      k('KELAPA', '🥥', 'Airnya segar diminum langsung'),
      k('LEMON', '🍋', 'Kuning dan rasanya asam'),
      k('CERI', '🍒', 'Kecil, merah, bertangkai panjang'),
      k('MELON', '🍈', 'Bulat besar, dagingnya hijau manis'),
      k('KIWI', '🥝', 'Hijau dengan biji hitam kecil'),
      k('PIR', '🍐', 'Hijau, bawahnya lebih gendut'),
      k('ALPUKAT', '🥑', 'Dagingnya hijau lembut, enak dijus'),
      k('PERSIK', '🍑', 'Kulitnya berbulu halus, merah muda')
    ],

    hewan: [
      k('KUCING', '🐱', 'Suka bilang meong'),
      k('ANJING', '🐶', 'Menggonggong guk guk'),
      k('GAJAH', '🐘', 'Belalainya panjang'),
      k('SINGA', '🦁', 'Raja hutan berambut lebat'),
      k('HARIMAU', '🐯', 'Kucing besar yang bergaris'),
      k('ZEBRA', '🦓', 'Kuda belang hitam putih'),
      k('JERAPAH', '🦒', 'Lehernya paling panjang'),
      k('MONYET', '🐵', 'Pandai memanjat pohon'),
      k('KELINCI', '🐰', 'Telinga panjang, suka wortel'),
      k('AYAM', '🐔', 'Bertelur dan berkokok'),
      k('BEBEK', '🦆', 'Berenang sambil bilang kwek'),
      k('SAPI', '🐮', 'Memberi kita susu'),
      k('KAMBING', '🐐', 'Berjanggut, bilang mbek'),
      k('KUDA', '🐴', 'Bisa ditunggangi, larinya kencang'),
      k('IKAN', '🐟', 'Berenang di air pakai sirip'),
      k('BURUNG', '🐦', 'Punya sayap dan bisa bersiul'),
      k('ULAR', '🐍', 'Panjang dan tidak berkaki'),
      k('KATAK', '🐸', 'Hijau, melompat, bilang kwak'),
      k('KURAKURA', '🐢', 'Rumahnya dibawa di punggung', 'kura-kura'),
      k('BUAYA', '🐊', 'Giginya tajam, tinggal di sungai'),
      k('PAUS', '🐳', 'Hewan laut paling besar'),
      k('LUMBALUMBA', '🐬', 'Pintar, suka melompat di laut', 'lumba-lumba'),
      k('GURITA', '🐙', 'Hewan laut berkaki delapan'),
      k('KUPUKUPU', '🦋', 'Sayapnya berwarna-warni', 'kupu-kupu'),
      k('SEMUT', '🐜', 'Kecil, berbaris, suka gula'),
      k('LEBAH', '🐝', 'Pembuat madu'),
      k('BERUANG', '🐻', 'Besar, berbulu, suka madu'),
      k('PANDA', '🐼', 'Hitam putih, makan bambu'),
      k('RUSA', '🦌', 'Tanduknya bercabang'),
      k('DOMBA', '🐑', 'Bulunya tebal untuk benang wol'),
      k('UNTA', '🐫', 'Berpunuk, tinggal di gurun'),
      k('KELELAWAR', '🦇', 'Terbang di malam hari'),
      k('PENGUIN', '🐧', 'Burung di es yang tidak bisa terbang'),
      k('KEPITING', '🦀', 'Berjalan menyamping, bercapit'),
      k('SIPUT', '🐌', 'Jalannya pelan sekali'),
      k('TIKUS', '🐭', 'Kecil, berekor panjang, suka keju'),
      k('LANDAK', '🦔', 'Badannya penuh duri'),
      k('BADAK', '🦏', 'Punya cula di hidung'),
      k('KANGURU', '🦘', 'Melompat, punya kantong di perut'),
      k('KOALA', '🐨', 'Suka memeluk pohon'),
      k('HIU', '🦈', 'Ikan besar bergigi tajam'),
      k('UDANG', '🦐', 'Hidup di air, badannya melengkung'),
      k('MERAK', '🦚', 'Ekornya indah seperti kipas'),
      k('KUDANIL', '🦛', 'Besar, suka berendam di sungai', 'kuda nil'),
      k('RUBAH', '🦊', 'Oranye, ekornya lebat'),
      k('SERIGALA', '🐺', 'Melolong di malam hari'),
      k('ANGSA', '🦢', 'Putih, lehernya panjang'),
      k('MERPATI', '🕊️', 'Burung putih lambang damai'),
      k('KADAL', '🦎', 'Mirip cicak, tapi lebih besar'),
      k('KEPIK', '🐞', 'Merah berbintik hitam'),
      k('ORANGUTAN', '🦧', 'Kera berbulu oranye dari Kalimantan'),
      k('TUPAI', '🐿️', 'Lincah melompat di pohon'),
      k('LABALABA', '🕷️', 'Membuat sarang dari jaring', 'laba-laba'),
      k('NYAMUK', '🦟', 'Menggigit dan berdengung'),
      k('CUMICUMI', '🦑', 'Hewan laut yang menyemprot tinta', 'cumi-cumi')
    ],

    badan: [
      k('MATA', '👀', 'Untuk melihat'),
      k('HIDUNG', '👃', 'Untuk mencium bau'),
      k('TELINGA', '👂', 'Untuk mendengar'),
      k('MULUT', '👄', 'Untuk makan dan bicara'),
      k('LIDAH', '👅', 'Untuk merasakan manis dan asin'),
      k('GIGI', '🦷', 'Untuk menggigit, rajin disikat'),
      k('TANGAN', '✋', 'Untuk memegang dan melambai'),
      k('KAKI', '🦵', 'Untuk berjalan dan berlari'),
      k('TELAPAK', '🦶', 'Bagian kaki yang menapak tanah'),
      k('JARI', '☝️', 'Ada lima di setiap tangan'),
      k('JEMPOL', '👍', 'Jari yang paling gemuk'),
      k('OTOT', '💪', 'Membuat badan kita kuat'),
      k('OTAK', '🧠', 'Ada di kepala, untuk berpikir'),
      k('TULANG', '🦴', 'Keras, menopang badan'),
      k('KUKU', '💅', 'Tumbuh di ujung jari'),
      k('RAMBUT', '💇', 'Tumbuh di kepala, bisa dipotong'),
      k('WAJAH', '🙂', 'Tempat mata, hidung, dan mulut')
    ],

    bentuk: [
      k('LINGKARAN', 'svg:lingkaran', 'Bulat seperti roda'),
      k('SEGITIGA', 'svg:segitiga', 'Punya tiga sisi'),
      k('PERSEGI', 'svg:persegi', 'Empat sisi sama panjang'),
      k('BINTANG', 'svg:bintang', 'Punya lima sudut lancip'),
      k('HATI', 'svg:hati', 'Lambang sayang'),
      k('OVAL', 'svg:oval', 'Lonjong seperti telur'),
      k('SEGILIMA', 'svg:segilima', 'Punya lima sisi'),
      k('SEGIENAM', 'svg:segienam', 'Punya enam sisi, seperti sarang lebah'),
      k('TRAPESIUM', 'svg:trapesium', 'Sisi atas pendek, sisi bawah panjang'),
      k('BULANSABIT', 'svg:bulansabit', 'Bulan yang melengkung tipis', 'bulan sabit'),
      k('KUBUS', 'svg:kubus', 'Kotak seperti dadu'),
      k('BOLA', 'svg:bola', 'Bulat ke segala arah'),
      k('KERUCUT', 'svg:kerucut', 'Seperti topi ulang tahun'),
      k('TABUNG', 'svg:tabung', 'Seperti kaleng susu'),
      k('PANAH', 'svg:panah', 'Menunjukkan arah'),
      k('SILANG', 'svg:silang', 'Dua garis yang bersilangan'),
      k('SPIRAL', 'svg:spiral', 'Garis yang terus melingkar')
    ],

    kota: [
      k('JAKARTA', '🏙️', 'Ibu kota Indonesia, ada Monas'),
      k('BOGOR', '☔', 'Dijuluki Kota Hujan'),
      k('BANDUNG', '🌸', 'Dijuluki Kota Kembang'),
      k('MALANG', '🍏', 'Dijuluki Kota Apel'),
      k('SURABAYA', '🦈🐊', 'Kota Pahlawan, lambangnya hiu dan buaya'),
      k('SEMARANG', '🌯', 'Kota lumpia, ada Lawang Sewu'),
      k('PALEMBANG', '🌉', 'Kota pempek, ada Jembatan Ampera'),
      k('PADANG', '🍛', 'Asal rendang dan nasi padang'),
      k('MEDAN', '🏰', 'Ada Istana Maimun yang megah'),
      k('MAKASSAR', '⛵', 'Kota pelaut, ada Pantai Losari'),
      k('PONTIANAK', '🌍', 'Dilewati garis khatulistiwa'),
      k('DENPASAR', '🏝️', 'Ibu kota Pulau Bali'),
      k('SOLO', '🍚', 'Kota nasi liwet, nama lainnya Surakarta'),
      k('TERNATE', '🌋', 'Kota pulau di kaki gunung api'),
      k('BALIKPAPAN', '🛢️', 'Kota minyak di Kalimantan Timur'),
      k('JAYAPURA', '🌅', 'Kota paling timur, di Papua'),
      k('MANADO', '🐠', 'Dekat taman laut Bunaken'),
      k('CIREBON', '🦐', 'Dijuluki Kota Udang'),
      k('MAGELANG', '🛕', 'Dekat Candi Borobudur'),
      k('YOGYAKARTA', '🎓', 'Kota pelajar, ada Malioboro'),
      k('MEKAH', '🕋', 'Kota tempat Kakbah'),
      k('MADINAH', '🕌', 'Kota Nabi, ada Masjid Nabawi'),
      k('TOKYO', '🗼', 'Ibu kota Jepang, ada menara merah'),
      k('PARIS', '🥐', 'Ibu kota Prancis, ada Menara Eiffel'),
      k('LONDON', '💂', 'Ibu kota Inggris, ada jam Big Ben'),
      k('ROMA', '🏛️', 'Ibu kota Italia, banyak bangunan kuno'),
      k('KAIRO', '🏜️', 'Ibu kota Mesir, dekat piramida'),
      k('NEWYORK', '🗽', 'Kota di Amerika, ada Patung Liberty', 'New York'),
      k('BEIJING', '🏮', 'Ibu kota Tiongkok, dekat Tembok Besar'),
      k('AMSTERDAM', '🌷', 'Kota bunga tulip dan sepeda di Belanda')
    ],

    bendera: [
      bendera('INDONESIA', 'ID', 'Merah putih, bendera negara kita'),
      bendera('MALAYSIA', 'MY', 'Tetangga kita, ada Menara Kembar Petronas'),
      bendera('SINGAPURA', 'SG', 'Tetangga kecil kita, ada patung Merlion'),
      bendera('BRUNEI', 'BN', 'Tetangga kita di Pulau Kalimantan'),
      bendera('TIMORLESTE', 'TL', 'Tetangga kita di Pulau Timor', 'Timor Leste'),
      bendera('FILIPINA', 'PH', 'Tetangga di utara, ibu kotanya Manila'),
      bendera('THAILAND', 'TH', 'Dijuluki Negeri Gajah Putih'),
      bendera('VIETNAM', 'VN', 'Ibu kotanya Hanoi'),
      bendera('KAMBOJA', 'KH', 'Ada Candi Angkor Wat di benderanya'),
      bendera('MYANMAR', 'MM', 'Tetangga Thailand, dulu bernama Burma'),
      bendera('JEPANG', 'JP', 'Negara Gunung Fuji dan sushi'),
      bendera('TIONGKOK', 'CN', 'Negara Tembok Besar dan panda'),
      bendera('INDIA', 'IN', 'Negara Taj Mahal'),
      bendera('NEPAL', 'NP', 'Satu-satunya bendera negara yang tidak persegi'),
      bendera('ARABSAUDI', 'SA', 'Negara Kota Mekah dan Madinah', 'Arab Saudi'),
      bendera('TURKI', 'TR', 'Kota Istanbul ada di negara ini'),
      bendera('MESIR', 'EG', 'Negara piramida dan Sungai Nil'),
      bendera('MAROKO', 'MA', 'Di Afrika Utara, ada bintang hijau di benderanya'),
      bendera('KENYA', 'KE', 'Negara safari di Afrika Timur'),
      bendera('BELANDA', 'NL', 'Negara kincir angin dan bunga tulip'),
      bendera('PRANCIS', 'FR', 'Negara Menara Eiffel'),
      bendera('JERMAN', 'DE', 'Ibu kotanya Berlin'),
      bendera('ITALIA', 'IT', 'Negara pizza dan Menara Pisa'),
      bendera('SPANYOL', 'ES', 'Negara tarian flamenco'),
      bendera('PORTUGAL', 'PT', 'Tetangga Spanyol, ibu kotanya Lisbon'),
      bendera('SWISS', 'CH', 'Negara cokelat dan Pegunungan Alpen'),
      bendera('YUNANI', 'GR', 'Asal mula Olimpiade'),
      bendera('RUSIA', 'RU', 'Negara terluas di dunia'),
      bendera('AMERIKA', 'US', 'Negara Patung Liberty, nama lengkapnya Amerika Serikat'),
      bendera('KANADA', 'CA', 'Benderanya bergambar daun maple'),
      bendera('MEKSIKO', 'MX', 'Negara topi sombrero dan taco'),
      bendera('BRASIL', 'BR', 'Negara hutan Amazon dan sepak bola'),
      bendera('ARGENTINA', 'AR', 'Negara tarian tango'),
      bendera('CHILI', 'CL', 'Negara panjang dan sempit di Amerika Selatan'),
      bendera('AUSTRALIA', 'AU', 'Negara kanguru dan koala')
    ],

    barang: [
      k('KURSI', '🪑', 'Tempat duduk', null, true),
      k('JENDELA', '🪟', 'Dibuka supaya udara masuk', null, true),
      k('CERMIN', '🪞', 'Untuk melihat wajah sendiri', null, true),
      k('EMBER', '🪣', 'Tempat menampung air', null, true),
      k('LAMPU', '💡', 'Menerangi saat gelap'),
      k('PINTU', '🚪', 'Dibuka untuk masuk rumah'),
      k('BUKU', '📖', 'Dibaca, isinya cerita'),
      k('PENSIL', '✏️', 'Untuk menulis, bisa dihapus'),
      k('TAS', '🎒', 'Membawa buku ke sekolah'),
      k('SEPATU', '👟', 'Dipakai di kaki saat keluar'),
      k('TOPI', '🧢', 'Dipakai di kepala saat panas'),
      k('BAJU', '👕', 'Dipakai menutup badan'),
      k('CELANA', '👖', 'Pakaian untuk kedua kaki'),
      k('PAYUNG', '🌂', 'Dibuka saat hujan'),
      k('JAM', '⏰', 'Menunjukkan waktu'),
      k('GELAS', '🥛', 'Tempat minum susu'),
      k('PIRING', '🍽️', 'Tempat nasi saat makan'),
      k('SENDOK', '🥄', 'Untuk menyuap makanan'),
      k('GARPU', '🍴', 'Bergigi, dipakai bersama sendok'),
      k('KASUR', '🛏️', 'Tempat kita tidur'),
      k('KUNCI', '🔑', 'Untuk membuka pintu yang terkunci'),
      k('GEMBOK', '🔒', 'Mengunci pagar atau lemari'),
      k('TELEPON', '☎️', 'Kring kring, ada yang menelepon'),
      k('TELEVISI', '📺', 'Untuk menonton kartun'),
      k('RADIO', '📻', 'Untuk mendengar lagu dan berita'),
      k('SAPU', '🧹', 'Untuk membersihkan lantai'),
      k('GUNTING', '✂️', 'Untuk memotong kertas'),
      k('BOLA', '⚽', 'Ditendang saat main sepak bola'),
      k('SEPEDA', '🚲', 'Dikayuh, rodanya dua'),
      k('MOBIL', '🚗', 'Rodanya empat, jalan di jalan raya'),
      k('KAPAL', '🚢', 'Berlayar di laut'),
      k('PESAWAT', '✈️', 'Terbang tinggi di langit'),
      k('KERETA', '🚂', 'Berjalan di atas rel'),
      k('BUS', '🚌', 'Kendaraan besar, banyak penumpang'),
      k('RUMAH', '🏠', 'Tempat tinggal keluarga'),
      k('KACAMATA', '👓', 'Membantu mata melihat jelas'),
      k('KAUSKAKI', '🧦', 'Dipakai sebelum sepatu', 'kaus kaki'),
      k('PENGGARIS', '📏', 'Untuk membuat garis lurus'),
      k('LILIN', '🕯️', 'Ditiup saat ulang tahun'),
      k('BALON', '🎈', 'Ditiup lalu bisa terbang'),
      k('GITAR', '🎸', 'Alat musik yang dipetik'),
      k('DRUM', '🥁', 'Dipukul, bunyinya dung dung'),
      k('KOPER', '🧳', 'Dibawa saat bepergian jauh'),
      k('KAMERA', '📷', 'Untuk memotret'),
      k('SABUN', '🧼', 'Untuk mandi, berbusa'),
      k('AMPLOP', '✉️', 'Tempat menyimpan surat'),
      k('KADO', '🎁', 'Hadiah yang dibungkus'),
      k('MAHKOTA', '👑', 'Dipakai raja dan ratu'),
      k('CINCIN', '💍', 'Dipakai di jari'),
      k('DASI', '👔', 'Dipakai di leher kemeja'),
      k('SYAL', '🧣', 'Menghangatkan leher'),
      k('KALENDER', '📅', 'Untuk melihat tanggal'),
      k('PALU', '🔨', 'Untuk memukul paku'),
      k('PIANO', '🎹', 'Tutsnya hitam dan putih'),
      k('BIOLA', '🎻', 'Alat musik yang digesek'),
      k('TEROMPET', '🎺', 'Ditiup, bunyinya tet tot'),
      k('LAPTOP', '💻', 'Komputer yang bisa dilipat'),
      k('MAGNET', '🧲', 'Menarik benda dari besi'),
      k('KRAYON', '🖍️', 'Untuk mewarnai gambar'),
      k('ROKET', '🚀', 'Meluncur ke luar angkasa')
    ]
  };

  // Tandai kategori di setiap kata, supaya mode "Campur" tahu asalnya.
  Object.keys(BANK).forEach(function (kat) {
    BANK[kat].forEach(function (w) { w.kat = kat; });
  });

  var api = { KATEGORI: KATEGORI, BANK: BANK };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.TTS_KATA = api;
})(this);
