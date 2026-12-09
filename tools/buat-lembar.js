#!/usr/bin/env node
/*
 * Menyusun 40 lembar tetap untuk "Buku lembar" dan menyimpannya ke js/lembar.js.
 * Lembar disimpan sebagai data supaya Lembar 7 tetap sama walau bank kata ditambah.
 *
 * Pakai:  node tools/buat-lembar.js
 */
'use strict';

var fs = require('fs');
var path = require('path');
var KATA = require('../js/kata.js');
var GEN = require('../js/generator.js');

var JUMLAH_LEMBAR = 40;
var URUTAN_TEMA = ['hewan', 'buah', 'badan', 'barang', 'bentuk', 'kota', 'campur'];

function levelUntuk(no) {
  if (no <= 14) return 1;
  if (no <= 28) return 2;
  return 3;
}

var pemakaian = {};
var lembar = [];
var gagal = [];

for (var no = 1; no <= JUMLAH_LEMBAR; no++) {
  var tema = URUTAN_TEMA[(no - 1) % URUTAN_TEMA.length];
  var level = levelUntuk(no);
  var target = GEN.LEVEL[level].jumlah;
  var hasil = null;

  // Coba beberapa seed sampai semua kata target bisa ditata.
  for (var coba = 0; coba < 30 && (!hasil || !hasil.lengkap); coba++) {
    var r = GEN.rng(7919 * no + 104729 * coba);
    var kandidat = GEN.pilihKandidat(KATA.BANK, tema, level, r, { pemakaian: pemakaian, bolehBaru: false });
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
      return o;
    })
  });
}

var isi = '/* Dibuat otomatis oleh tools/buat-lembar.js. Jangan diubah manual. */\n' +
  '(function (root) {\n  root.TTS_LEMBAR = ' + JSON.stringify(lembar) + ';\n})(this);\n';
fs.writeFileSync(path.join(__dirname, '..', 'js', 'lembar.js'), isi);

lembar.forEach(function (l) {
  console.log(
    'Lembar ' + String(l.no).padStart(2) + '  ' + l.tema.padEnd(7) + ' L' + l.level +
    '  ' + l.kolom + 'x' + l.baris + '  ' + l.kata.map(function (w) { return w.j; }).join(' ')
  );
});
var dipakai = Object.keys(pemakaian).length;
var total = Object.keys(KATA.BANK).reduce(function (n, k) { return n + KATA.BANK[k].length; }, 0);
console.log('\nKata berbeda yang dipakai: ' + dipakai + ' dari ' + total + ' di bank.');
if (gagal.length) {
  console.error('\nBELUM LENGKAP:\n' + gagal.join('\n'));
  process.exit(1);
}
