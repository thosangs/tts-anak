# TTS Anak

Teka-teki silang bergambar untuk anak. Petunjuknya gambar (emoji bawaan HP dan gambar bentuk), jawabannya nama hewan, buah, anggota badan, barang, bentuk, kota, dan negara (dari benderanya). Dibuat untuk dimainkan di HP dan tablet, langsung di browser, tanpa instal apa-apa.

## Isi

- **40 lembar tetap**, dikelompokkan dalam 3 tingkat:
  - Mudah, lembar 1 sampai 14: 5 kata, 3 sampai 6 huruf.
  - Sedang, lembar 15 sampai 28: 7 kata, 3 sampai 8 huruf.
  - Sulit, lembar 29 sampai 40: 9 kata, 4 sampai 10 huruf.
- **TTS acak** tanpa batas: di halaman tingkat, pilih tema lalu tekan "Susun TTS baru" (tingkatnya mengikuti halaman yang sedang dibuka). Setiap TTS acak punya alamat sendiri (`#/acak/<tema>/<tingkat>/<angka>`), jadi bisa dikirim ke orang lain dan isinya sama persis.
- 230 kata di 7 tema: hewan 55, barang 60, bendera 35, kota 30, anggota badan 17, bentuk 17, buah 16.
- Tema Bendera: 35 negara, gambarnya bendera dan jawabannya nama negara dalam bahasa Indonesia (Indonesia, Jepang, Arab Saudi, dan lainnya). Tema ini hanya ada di TTS acak, baik dipilih sendiri maupun lewat "Campur"; 40 lembar tetap tidak diubah supaya jawaban yang tersimpan tidak hilang.
- Bintang: tanpa bantuan dapat 3 bintang, paling banyak 2 bantuan dapat 2 bintang, lebih dari itu 1 bintang.
- Level pemain: semua bintang dijumlah jadi poin level, dari lembar tetap maupun TTS acak. Yang dihitung bintang terbaik tiap lembar, jadi mengulang lembar yang sama tidak menambah poin, tapi memperbaiki bintangnya menambah. Setiap naik level ada perayaan: lencana baru dan namanya, nada, konfeti (tidak muncul kalau perangkat meminta gerak dikurangi), dan ucapan "Naik ke level N" kalau perangkat punya suara bahasa Indonesia.
  - 12 level bernama, dari Pemula (0 bintang) sampai Legenda TTS (150 bintang). Ambangnya 0, 3, 8, 15, 24, 35, 48, 63, 80, 100, 125, 150. Sesudah Level 12, tiap 30 bintang naik satu level lagi.
  - 40 lembar tetap memberi paling banyak 120 bintang (Level 10, Master TTS). Level berikutnya didapat dari TTS acak.
  - "Kosongkan jawaban" dan TTS acak lama yang terhapus dari simpanan tidak menurunkan level. Hanya "Hapus semua progres" yang mengembalikan ke Level 1.
- Suara dan musik: musik latar di layar pilih tingkat dan saat main (halaman depan sengaja sepi), efek untuk mengetik, kata benar, kata belum tepat, bantuan, lembar selesai, dan naik level. Semuanya berkas CC0 yang diunduh, bukan buatan sendiri; sumbernya di `audio/KREDIT.md`. Musik bisa dimatikan dari tombol not di layar pilih atau dari menu titik tiga saat main, dan pilihan itu tersimpan di perangkat. Efek dan ucapan diatur terpisah lewat "Suara" di menu.
- Cetak: menu titik tiga, lalu "Cetak lembar ini". Hasilnya lembar kerja A4 dengan kotak kosong, gambar petunjuk, dan kunci jawaban terbalik di bawah.

## Cara main

1. Di halaman depan tekan "Main sekarang", pilih tingkat, lalu pilih lembar. Pemain yang sudah pernah main langsung dapat tombol "Lanjut Lembar N".
2. Lihat gambar di kartu petunjuk, tebak namanya, lalu ketik dengan papan huruf di layar (keyboard fisik juga bisa). Papan huruf bawaannya QWERTY seperti keyboard HP; urutan A sampai Z bisa dipilih di menu titik tiga, "Papan huruf", dan pilihan itu tersimpan di perangkat.
3. Ketuk kotak atau gambar kecil di deretan petunjuk untuk pindah kata. Di kotak persilangan, ketuk lagi kotak yang sedang dipilih untuk ganti arah mendatar/menurun.
4. "Bantu" mengisi satu huruf. "Dengar" membacakan petunjuk (hanya muncul kalau perangkat punya suara bahasa Indonesia).

Progres (jawaban, bintang, level) tersimpan otomatis di perangkat itu saja (localStorage, kunci `tts-anak:v1`), tidak dikirim ke mana pun.

Alamat halaman (pakai `#`, jadi jalan juga dari file lokal dan sub-folder GitHub Pages):

- `#/` halaman depan
- `#/mulai` level pemain, pilih tingkat, plus tombol lanjut untuk pemain yang kembali
- `#/tingkat/1` sampai `#/tingkat/3` lembar satu tingkat dan penyusun TTS acak
- `#/lembar/<nomor>` satu lembar tetap
- `#/acak/<tema>/<tingkat>/<angka>` satu TTS acak

## Menjalankan di komputer

Tidak perlu build. Buka `index.html` langsung di browser, atau jalankan server kecil supaya sama seperti di GitHub Pages:

```bash
python3 -m http.server 5173
```

Lalu buka http://localhost:5173.

## Menambah kata

Buka `js/kata.js` dan tambah satu baris di tema yang cocok:

```js
k('KANGGURU', '🦘', 'Melompat, anaknya di kantong perut'),
k('BURUNGHANTU', '🦉', 'Matanya besar, bangun di malam hari', 'burung hantu'),
```

Untuk tema Bendera pakai kode negara dua huruf (ISO 3166-1), emoji benderanya dibuat otomatis. Jawaban paling panjang 10 huruf:

```js
bendera('KUBA', 'CU', 'Negara pulau di Laut Karibia, ibu kotanya Havana'),
```

Urutannya: jawaban (huruf besar, tanpa spasi atau tanda hubung), gambar (emoji, atau `'svg:<nama>'` untuk bentuk dari `js/bentuk.js`), petunjuk singkat, lalu cara tulis yang benar kalau beda dari jawabannya (opsional).

Kata baru langsung ikut di TTS acak. 40 lembar tetap tidak berubah sampai lembarnya disusun ulang.

## Menyusun ulang 40 lembar

```bash
node tools/buat-lembar.js
```

Perintah ini menulis ulang `js/lembar.js`. Lembar disimpan sebagai data supaya Lembar 7 hari ini tetap Lembar 7 besok walau bank kata bertambah. Jalankan hanya kalau memang ingin mengganti isi lembar: anak yang sedang mengerjakan lembar lama bisa kehilangan jawabannya di lembar itu. Skrip berhenti dengan pesan galat kalau ada lembar yang tidak bisa memuat semua katanya.

## Pasang di GitHub Pages

1. Buat repo baru di GitHub, lalu push isi folder ini ke cabang `main`.
2. Di repo: Settings, Pages, Source "Deploy from a branch", pilih `main` dan folder `/ (root)`.
3. Tunggu sebentar, situsnya ada di `https://<nama-akun>.github.io/<nama-repo>/`.

Semua alamat file di proyek ini relatif, jadi tetap jalan di sub-folder GitHub Pages.

Setiap kali `css/` atau `js/` diubah, naikkan angka `?v=` di `index.html` (misalnya `?v=5` jadi `?v=6`). Tanpa itu, browser yang pernah membuka situs bisa memakai CSS dan JS lama dari cache selama beberapa menit, padahal HTML-nya sudah baru.

## Catatan

- Gambar emoji ikut gaya HP masing-masing (Apple, Google, Samsung), jadi bentuknya bisa sedikit beda antar perangkat. 4 kata yang emojinya baru (kursi, jendela, cermin, ember) hanya dipakai di TTS acak, dan hanya kalau perangkat bisa menampilkannya.
- Bendera emoji tampil di HP dan tablet (Android, iPhone, iPad) dan di Mac, tapi sebagian komputer Windows hanya menampilkan dua huruf (misalnya "ID"). Di perangkat seperti itu tombol tema Bendera redup dengan penjelasan, "Campur" tidak memakai bendera, dan alamat TTS bendera yang dikirim orang lain menampilkan pesan untuk membukanya dari HP atau tablet.
- Favicon (kotak kuning berhuruf T) dan tulisan "TTS ANAK" di halaman depan masih sementara. Ganti kalau sudah ada logo.
- Browser baru mengizinkan bunyi setelah layar disentuh sekali. Musik mulai di layar pilih tingkat setelah anak menekan tombol main; kalau browser masih menahannya, musik mulai pada sentuhan berikutnya. Total berkas suara sekitar 3 MB; musik hanya diunduh saat layarnya dibuka.
- Huruf Fredoka dimuat dari Google Fonts. Kalau sedang offline, browser memakai huruf bawaan dan permainan tetap jalan.

## Struktur

```
index.html            halaman tunggal: halaman depan, pilih tingkat, layar main, dialog, lembar cetak
css/app.css           semua gaya, termasuk tata letak HP, tablet, dan cetak
js/kata.js            bank kata dan tema
js/bentuk.js          gambar SVG untuk tema bentuk
js/generator.js       penyusun TTS (acak dengan seed, bisa dipakai di Node juga)
js/lembar.js          40 lembar tetap hasil tools/buat-lembar.js
js/app.js             logika permainan, simpan progres, suara dan musik, cetak
audio/                musik dan efek suara (CC0), sumbernya di audio/KREDIT.md
tools/buat-lembar.js  penyusun 40 lembar
DESIGN.md             arah desain dan alasan tiap keputusan
```
