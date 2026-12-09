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
| Tema: enam ubin sama besar | Keenam tema setara; contoh kata di tiap ubin menjawab "isinya apa saja". |
| Tingkat: tangga yang makin tinggi | Urutan Mudah, Sedang, Sulit terbaca dari bentuknya sebelum angka dibaca. |
| Orang tua dan guru: daftar fakta dengan penanda magnet kecil | Pertanyaan orang tua (iklan, akun, data, cetak) dijawab dalam satu kartu kertas, tanpa ikon generik. |
| Pemain yang kembali: tombol utama jadi "Lanjut Lembar N", plus "Pilih lembar lain" | Orang yang sudah percaya tidak perlu dijual lagi; satu ketukan langsung ke lembar berikutnya. |
| Di halaman depan pemandangan ikut tergulir, di layar lain tetap diam | Halaman depan panjang; kalau diam, judul bagian lewat di bawah garis matahari dan bukit. |
| Koral tetap hanya untuk tombol aksi utama (Mulai, Lanjut, Susun TTS baru) | Satu warna untuk satu arti: tombol yang harus ditekan. |
