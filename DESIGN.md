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
| Keyboard huruf urut A sampai Z, bukan QWERTY | Anak hafal alfabet berurutan, belum hafal susunan QWERTY. |
| Tingkat Mudah meredupkan huruf yang tidak ada di kata | Bantuan untuk anak yang baru mengenal huruf tanpa memberi jawaban. |
| Tema terang saja, tanpa mode gelap | Identitasnya pemandangan siang yang cerah; mode gelap justru menghilangkan warna anak-anak yang diminta. |

## Gerak (MOTION 2)

- Huruf muncul dengan "pop" kecil: tanda ketukan diterima.
- Kata benar bergelombang dan berubah hijau, lalu muncul gelembung "Betul!": hadiah kecil per kata.
- Kata salah bergoyang sebentar: memberi tahu tanpa menghukum.
- Konfeti 2,5 detik saat lembar selesai: momen paling besar, hanya sekali.
- Semua gerak mati kalau `prefers-reduced-motion: reduce`. Tidak ada animasi yang berulang terus.
