# Arah desain TTS Anak

Brief: teka-teki silang bergambar untuk anak, warna anak-anak, latar menarik, nyaman di HP dan tablet.

**Design Read:** game teka-teki silang bergambar untuk anak 5 sampai 10 tahun (dimainkan sendiri atau ditemani orang tua) di HP dan tablet, gaya "taman bermain dan huruf magnet kulkas", dial **ENERGY 3 / RHYTHM 2 / MOTION 2**.

## Keputusan dan alasannya

| Keputusan | Alasan (satu baris) |
|---|---|
| Latar pemandangan: langit, matahari, awan, bukit | Brief minta latar menarik; suasana taman siang hari terasa akrab untuk anak dan tidak bersaing dengan grid karena warnanya datar. |
| Palet inti: biru langit `#3D9BE9`, kuning matahari `#FFC93C`, hijau rumput `#3DBA6F`; aksen koral `#FF6F59` | Tiga warna inti diambil dari pemandangan itu sendiri; koral hanya untuk tombol aksi utama (main, lanjut) supaya anak tahu harus menekan yang mana. |
| Kuning = kotak yang dipilih, hijau = jawaban benar, koral muda = huruf yang belum tepat | Warna punya satu arti tetap; setiap status juga punya penanda bukan warna (garis tebal, centang, garis bergelombang). |
| Netral: tinta `#2A2340`, kertas `#FFF8E8`, putih | Garis tinta tebal membuat semua bentuk terbaca seperti stiker potongan kertas. |
| Huruf: Fredoka | Ujungnya membulat seperti huruf mainan, huruf kapitalnya jelas untuk anak yang baru belajar membaca. |
| Motif identitas: ubin huruf bergaris tinta dengan bayangan padat di bawahnya | Dipakai di logo kata (huruf magnet), kotak TTS, dan tombol keyboard, jadi seluruh aplikasi terasa satu set mainan. |
| Bayangan padat hanya di papan TTS dan benda yang bisa ditekan | Bayangan = "bisa ditekan"; saat ditekan tombol turun dan bayangannya hilang. |
| Radius: ubin 10px, tombol 14px, kartu 20px | Tiga ukuran saja, tidak ada yang berbentuk kapsul. |
| Gambar soal: emoji (pilihan pemilik), bentuk digambar SVG | Emoji tidak punya segilima, segienam, oval, trapesium, dan bentuk ruang. |
| Papan huruf QWERTY sebagai bawaan, urutan A sampai Z di menu | Pemilik memilih QWERTY supaya terasa seperti keyboard HP; anak yang belum hafal QWERTY tetap bisa pakai urutan alfabet, pilihannya tersimpan per perangkat. |
| Tema terang saja, tanpa mode gelap | Identitasnya pemandangan siang yang cerah; mode gelap justru menghilangkan warna anak-anak yang diminta. |

## Gerak (MOTION 2)

- Huruf muncul dengan "pop" kecil: tanda ketukan diterima.
- Kata benar bergelombang dan berubah hijau, lalu muncul gelembung "Betul!": hadiah kecil per kata.
- Kata salah bergoyang sebentar: memberi tahu tanpa menghukum.
- Konfeti 2,5 detik saat lembar selesai: momen paling besar, hanya sekali.
- Naik level: sinar matahari berputar masuk sekali, lencana angka baru melompat ke tengahnya, nada naik tujuh not, konfeti. Ini momen terbesar, lebih jarang dari lembar selesai.
- Batang level terisi pelan dari poin lama ke poin baru di dialog selesai, supaya anak melihat bintangnya masuk.
- Semua gerak mati kalau `prefers-reduced-motion: reduce`. Tidak ada animasi yang berulang terus.

## Halaman depan

**Design Read:** halaman depan untuk orang tua dan guru yang memutuskan memberi HP ke anak, juga anak yang membaca judulnya; gaya sama dengan permainan, dial **ENERGY 3 / RHYTHM 3 / MOTION 2**. RHYTHM naik ke 3 karena halaman ini panjang dan tiap bagian harus terasa beda.

| Keputusan | Alasan (satu baris) |
|---|---|
| Alur: halaman depan, pilih tingkat, lalu lembar tingkat itu | Pemilik minta buku 40 lembar tidak langsung tampil; memilih tingkat dulu membuat layar pertama berisi satu keputusan saja. |
| Layar pertama rata tengah: logo, judul, contoh Lembar 1 asli, satu tombol main | Versi rata kiri isinya tulisan semua dan papannya baru terlihat setelah menggulir; sekarang gambar yang bicara, teksnya tinggal dua baris. |
| Judul menyebut barangnya: "Teka-teki silang bergambar untuk anak" | Pengunjung harus tahu ini apa dalam satu kalimat; stabilo kuning hanya di "bergambar", pembedanya. |
| Ukuran kotak contoh ikut tinggi layar | Tombol main selalu terlihat tanpa menggulir, dari HP 360×640 sampai desktop. |
| Tombol main besar (72px) dengan ikon putar, satu-satunya benda koral besar di layar pertama | Tombol kecil tadi tidak terlihat seperti ajakan; ikon putar dikenali anak sebagai "mulai". |
| Kartu petunjuk kedua di sisi papan, hanya di layar lebar | Layar lebar punya ruang kosong di samping papan; kartu kedua memperjelas bahwa tiap kata punya gambar sendiri. |
| Satu kata di contoh terketik sendiri sekali (R, U, S, A) lalu hijau, lalu tombol main memantul sekali | Menjelaskan aturan main tanpa teks, lalu menunjuk langkah berikutnya; hanya sekali, dan mati kalau gerak dikurangi. |
| Tidak ada testimoni, logo, atau jumlah pemain | Belum ada datanya; yang ditulis hanya fakta isi permainan. |
| Angka (jumlah kata, tema, lembar, huruf per tingkat) dihitung dari data | Kalau bank kata bertambah, teks halaman depan ikut benar tanpa diubah tangan. |
| Tema: ubin sama besar, satu per tema | Semua tema setara; contoh kata di tiap ubin menjawab "isinya apa saja". |
| Tingkat: tangga yang makin tinggi | Urutan Mudah, Sedang, Sulit terbaca dari bentuknya sebelum angka dibaca. |
| Orang tua dan guru: daftar fakta dengan penanda magnet kecil | Pertanyaan orang tua (iklan, akun, data, cetak) dijawab dalam satu kartu kertas, tanpa ikon generik. |
| Pemain yang kembali: tombol utama jadi "Lanjut Lembar N", plus "Pilih lembar lain" | Orang yang sudah percaya tidak perlu dijual lagi; satu ketukan langsung ke lembar berikutnya. |
| Di halaman depan pemandangan ikut tergulir, di layar lain tetap diam | Halaman depan panjang; kalau diam, judul bagian lewat di bawah garis matahari dan bukit. |
| Koral tetap hanya untuk tombol aksi utama (Mulai, Lanjut, Susun TTS baru) | Satu warna untuk satu arti: tombol yang harus ditekan. |

## Level dan bintang

| Keputusan | Alasan (satu baris) |
|---|---|
| Poin level = jumlah bintang terbaik tiap lembar | Bintang sudah dimengerti anak; tidak perlu satuan kedua seperti XP atau koin. |
| Catatan bintang terpisah dari jawaban (`koleksi`) | "Kosongkan jawaban" dan TTS acak lama yang dibuang tidak boleh membuat level turun; anak tidak pernah kehilangan level karena hal itu. |
| Ambang pendek di awal (3, 8, 15), makin panjang ke atas | Lembar pertama dengan 3 bintang langsung naik ke Level 2, jadi perayaan pertama datang cepat; level atas tetap terasa sebagai capaian. |
| 12 level bernama, lalu tiap 30 bintang naik terus | Lembar tetap habis di Level 11 (46 lembar, 138 bintang); TTS acak tanpa batas tetap memberi alasan main. |
| Nama level kata Indonesia (Pemula, Penebak Cilik, sampai Legenda TTS) | Anak membaca namanya keras-keras; nama harus bisa dibaca dan masuk akal untuk umur SD. |
| Lencana level memakai ubin magnet yang sama dengan logo, warnanya bergiliran kuning, biru, hijau, koral | Lencana terasa satu set dengan huruf "TTS ANAK"; koral di sini warna magnet logo, bukan tombol. |
| Perayaan naik level di dialog sendiri, muncul setelah batang di dialog selesai penuh | Dua kabar baik (lembar selesai, naik level) tidak berebut tempat; urutannya bisa diikuti anak. |
| Level yang sudah ada tidak dirayakan ulang (`levelDirayakan`) | Pemain lama yang membuka versi baru tidak disambut perayaan palsu untuk level yang didapat diam-diam. |
| Level tampil di layar pilih tingkat (kartu dengan batang), di dialog selesai, dan di halaman depan untuk pemain yang kembali | Anak melihat levelnya tepat sebelum memilih lembar dan tepat setelah dapat bintang; pengunjung baru tetap melihat jaminan gratis. |
| Daftar semua level dibuka dari kartu level | Anak bisa melihat nama level berikutnya sebagai tujuan; daftarnya langsung bergulir ke level sekarang. |

## Suara dan musik

| Keputusan | Alasan (satu baris) |
|---|---|
| Semua bunyi dari berkas CC0 yang diunduh, tidak ada nada buatan | Pemilik minta pakai yang gratis dari internet; CC0 boleh disimpan di repo publik tanpa syarat. |
| Musik "Cozy Puzzle" (MintoDog), dibuat untuk permainan teka-teki | Tempo pelan (90 sampai 95 BPM) cocok untuk anak yang sedang berpikir; dua lagu dari satu set terdengar serasi. |
| Dua lagu: satu untuk layar pilih, satu saat main, berganti dengan pudar 0,6 detik | Anak mendengar perbedaan antara memilih dan bermain tanpa jeda yang mengagetkan. |
| Halaman depan tanpa musik | Orang tua yang membuka halaman depan tidak dikejutkan bunyi; musik mulai setelah memilih main. |
| Volume musik rendah (0,22), dipelankan saat jingle selesai dan naik level | Efek dan ucapan petunjuk harus tetap terdengar jelas di atas musik. |
| Kata belum tepat: bunyi turun yang lembut, bukan dengung error | Memberi tahu tanpa menghukum, sama seperti goyangan kotak. |
| Lembar selesai: jingle steel drum pendek; naik level: fanfare 5,6 detik | Naik level lebih jarang, jadi bunyinya lebih besar dan lebih panjang. |
| Musik bisa dimatikan terpisah dari suara efek | Orang tua sering mau sunyi tanpa mematikan bunyi benar/salah yang membantu anak. |

## Tema Bendera

| Keputusan | Alasan (satu baris) |
|---|---|
| Gambar soal: bendera emoji, jawaban: nama negara dalam bahasa Indonesia | Sama dengan tema lain (emoji pilihan pemilik); nama Indonesia (Jepang, Belanda, Tiongkok) yang dipakai anak di sekolah. |
| Petunjuk tulisan menyebut hal yang dikenal anak (Menara Eiffel, kanguru, piramida), bukan warna bendera | Warna bendera sudah terlihat di gambar; petunjuk kedua memberi jalan lain untuk menebak. |
| 35 negara: tetangga ASEAN dulu, lalu negara yang sering muncul di buku dan berita anak | Anak Indonesia paling mudah mulai dari bendera tetangga. |
| Negara yang namanya lebih dari 10 huruf tidak dimasukkan (Korea Selatan, Selandia Baru) | Batas panjang jawaban tingkat Sulit 10 huruf; menyingkat nama negara akan salah. |
| Masuk buku sebagai Lembar 41 sampai 46, dua per tingkat; lembar 1 sampai 40 tidak disusun ulang | Jawaban tersimpan per nomor lembar; menyisipkan atau menyusun ulang akan memindahkan jawaban anak ke lembar lain. Dua per tingkat sama dengan tema lain. |
| Halaman tingkat menulis "16 lembar", bukan rentang nomor | Nomor lembar satu tingkat tidak lagi berurutan (1 sampai 14, lalu 41 dan 42). |
| Lembar Bendera yang tidak bisa tampil tetap ada di daftar, bergaris putus-putus, dan bisa diketuk untuk penjelasan | Sama dengan tombol tema; lembar berikutnya dan hitungan "selesai" melewatinya supaya anak tidak terjebak di lembar yang tidak bisa dimainkan. |
| Di perangkat yang tidak bisa menampilkan bendera, tombol tema redup dengan penjelasan, bukan disembunyikan | Orang tua tahu temanya ada dan bisa membukanya dari HP; ikon cadangan bendera merah polos dipakai di tombol itu. |
| Ubin tema mengalir 1, 2, atau 3 kolom, baris terakhir di tengah | Tujuh tema membuat satu ubin sendirian; di tengah terlihat sengaja, bukan lubang. |

