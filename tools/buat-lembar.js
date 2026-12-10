#!/usr/bin/env node
/*
 * Menyusun lembar tetap untuk "Buku lembar" dan menyimpannya ke js/lembar.js.
 * Lembar disimpan sebagai data supaya Lembar 7 tetap sama walau bank kata ditambah.
 *
 * Lembar yang sudah ada di js/lembar.js tidak pernah diubah: jawaban anak tersimpan
 * per nomor lembar, jadi alat ini hanya menyusun lembar baru di akhir RENCANA.
 * Untuk menyusun ulang semuanya, hapus js/lembar.js dulu (jawaban yang tersimpan
 * di perangkat anak tidak akan cocok lagi).
 *
 * Pakai:  node tools/buat-lembar.js
 */
'use strict';

var fs = require('fs');
var path = require('path');
var KATA = require('../js/kata.js');
var GEN = require('../js/generator.js');

var BERKAS = path.join(__dirname, '..', 'js', 'lembar.js');
var URUTAN_TEMA = ['hewan', 'buah', 'badan', 'barang', 'bentuk', 'kota', 'campur'];

function levelUntuk(no) {
  if (no <= 14) return 1;
  if (no <= 28) return 2;
  return 3;
}

// Urutan semua lembar. Tambah lembar baru di akhir, jangan menyisipkan.
var RENCANA = [];
for (var n = 1; n <= 40; n++) RENCANA.push({ tema: URUTAN_TEMA[(n - 1) % URUTAN_TEMA.length], level: levelUntuk(n) });
// Lembar 41 sampai 46: tema Bendera, dua lembar per tingkat (sama dengan tema lain).
[1, 1, 2, 2, 3, 3].forEach(function (lv) { RENCANA.push({ tema: 'bendera', level: lv }); });

var lama = [];
if (fs.existsSync(BERKAS)) {
  var wadah = {};
  new Function('root', fs.readFileSync(BERKAS, 'utf8').replace(/\}\)\(this\);\s*$/, '})(root);'))(wadah);
  lama = wadah.TTS_LEMBAR || [];
}
if (lama.length > RENCANA.length) {
  console.error('js/lembar.js berisi ' + lama.length + ' lembar, RENCANA hanya ' + RENCANA.length + '.');
  process.exit(1);
}
lama.forEach(function (l, i) {
  if (l.no !== i + 1 || l.tema !== RENCANA[i].tema || l.level !== RENCANA[i].level) {
    console.error('Lembar ' + (i + 1) + ' di js/lembar.js tidak sama dengan RENCANA (' + l.tema + ' L' + l.level + ').');
    process.exit(1);
  }
});

var BARU = {};
Object.keys(KATA.BANK).forEach(function (k) { KATA.BANK[k].forEach(function (w) { if (w.baru) BARU[w.j] = true; }); });

var pemakaian = {};
var lembar = lama.slice();
var gagal = [];
lama.forEach(function (l) { l.kata.forEach(function (w) { pemakaian[w.j] = (pemakaian[w.j] || 0) + 1; }); });

for (var no = lama.length + 1; no <= RENCANA.length; no++) {
  var tema = RENCANA[no - 1].tema;
  var level = RENCANA[no - 1].level;
  // Bendera memakai emoji yang belum tentu tampil; lembarnya ditandai supaya aplikasi bisa memeriksa perangkat.
  var bolehBaru = tema === 'bendera';
  var target = GEN.LEVEL[level].jumlah;
  var hasil = null;

  // Coba beberapa seed sampai semua kata target bisa ditata.
  for (var coba = 0; coba < 30 && (!hasil || !hasil.lengkap); coba++) {
    var r = GEN.rng(7919 * no + 104729 * coba);
    var kandidat = GEN.pilihKandidat(KATA.BANK, tema, level, r, { pemakaian: pemakaian, bolehBaru: bolehBaru });
    var h = GEN.tata(kandidat, level, r, 200);
    if (h && (!hasil || h.kata.length > hasil.kata.length)) hasil = h;
  }

  if (!hasil || hasil.kata.length < target) {
    gagal.push('Lembar ' + no + ' (' + tema + ', level ' + level + '): ' + (hasil ? hasil.kata.length : 0) + '/' + target + ' kata');
  }
  hasil.kata.forEach(function (w) { pemakaian[w.j] = (pemakaian[w.j] || 0) + 1; });

  lembar.push({
    no: no,
    tema: tema,
    level: level,
    kolom: hasil.kolom,
    baris: hasil.baris,
    kata: hasil.kata.map(function (w) {
      var o = { j: w.j, g: w.g, p: w.p, kat: w.kat, x: w.x, y: w.y, a: w.a };
      if (w.l) o.l = w.l;
      if (BARU[w.j]) o.baru = true;
      return o;
    })
  });
}

var isi = '/* Dibuat otomatis oleh tools/buat-lembar.js. Jangan diubah manual. */\n' +
  '(function (root) {\n  root.TTS_LEMBAR = ' + JSON.stringify(lembar) + ';\n})(this);\n';
fs.writeFileSync(BERKAS, isi);

lembar.forEach(function (l) {
  if (l.no <= lama.length) return;
  console.log(
    'Lembar ' + String(l.no).padStart(2) + '  ' + l.tema.padEnd(7) + ' L' + l.level +
    '  ' + l.kolom + 'x' + l.baris + '  ' + l.kata.map(function (w) { return w.j; }).join(' ')
  );
});
console.log((lembar.length - lama.length) + ' lembar baru, ' + lama.length + ' lembar lama tidak diubah.');
var dipakai = Object.keys(pemakaian).length;
var total = Object.keys(KATA.BANK).reduce(function (n, k) { return n + KATA.BANK[k].length; }, 0);
console.log('\nKata berbeda yang dipakai: ' + dipakai + ' dari ' + total + ' di bank.');
if (gagal.length) {
  console.error('\nBELUM LENGKAP:\n' + gagal.join('\n'));
  process.exit(1);
}
