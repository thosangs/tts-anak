/*
 * Gambar bentuk untuk kategori "Bentuk".
 * Emoji tidak punya segilima, segienam, oval, trapesium, dan bentuk ruang,
 * jadi bentuk digambar sendiri dengan warna palet yang sama dengan aplikasi.
 */
(function (root) {
  'use strict';

  var T = '#2A2340'; // tinta
  var W = { biru: '#3D9BE9', biruMuda: '#9CCBF5', biruTua: '#2C7CC4', kuning: '#FFC93C', hijau: '#3DBA6F', koral: '#FF6F59' };

  function svg(isi) {
    return '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" ' +
      'stroke="' + T + '" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">' + isi + '</svg>';
  }

  var BENTUK = {
    lingkaran: svg('<circle cx="50" cy="50" r="40" fill="' + W.biru + '"/>'),
    segitiga: svg('<polygon points="50,10 92,86 8,86" fill="' + W.kuning + '"/>'),
    persegi: svg('<rect x="13" y="13" width="74" height="74" rx="4" fill="' + W.hijau + '"/>'),
    bintang: svg('<polygon points="50,10 60.6,37.4 90,39 67.1,57.6 74.7,86 50,70 25.3,86 32.9,57.6 10,39 39.4,37.4" fill="' + W.kuning + '"/>'),
    hati: svg('<path d="M50 86 C20 66 8 50 8 34 C8 20 19 12 30 12 C40 12 46 18 50 26 C54 18 60 12 70 12 C81 12 92 20 92 34 C92 50 80 66 50 86 Z" fill="' + W.koral + '"/>'),
    oval: svg('<ellipse cx="50" cy="50" rx="30" ry="42" fill="' + W.hijau + '"/>'),
    segilima: svg('<polygon points="50,10 89.9,39 74.7,86 25.3,86 10.1,39" fill="' + W.koral + '"/>'),
    segienam: svg('<polygon points="50,8 86.4,29 86.4,71 50,92 13.6,71 13.6,29" fill="' + W.kuning + '"/>'),
    trapesium: svg('<polygon points="30,24 70,24 92,78 8,78" fill="' + W.biru + '"/>'),
    bulansabit: svg('<path d="M64 13 A40 40 0 1 0 64 87 A46 46 0 0 1 64 13 Z" fill="' + W.kuning + '"/>'),
    kubus: svg(
      '<polygon points="50,10 86,28 50,46 14,28" fill="' + W.biruMuda + '"/>' +
      '<polygon points="14,28 50,46 50,90 14,72" fill="' + W.biru + '"/>' +
      '<polygon points="50,46 86,28 86,72 50,90" fill="' + W.biruTua + '"/>'
    ),
    bola: svg(
      '<circle cx="50" cy="50" r="40" fill="' + W.hijau + '"/>' +
      '<path d="M10 50 A40 13 0 0 0 90 50" fill="none" stroke-width="3.5"/>' +
      '<ellipse cx="35" cy="31" rx="10" ry="6" transform="rotate(-35 35 31)" fill="#FFFFFF" stroke="none" opacity="0.7"/>'
    ),
    kerucut: svg(
      '<path d="M50 8 L84 80 A34 10 0 0 1 16 80 Z" fill="' + W.kuning + '"/>' +
      '<circle cx="50" cy="36" r="5" fill="' + W.koral + '" stroke-width="3"/>' +
      '<circle cx="40" cy="62" r="5" fill="' + W.koral + '" stroke-width="3"/>' +
      '<circle cx="62" cy="64" r="5" fill="' + W.koral + '" stroke-width="3"/>'
    ),
    tabung: svg(
      '<path d="M20 22 L20 80 A30 10 0 0 0 80 80 L80 22 Z" fill="' + W.biru + '"/>' +
      '<ellipse cx="50" cy="22" rx="30" ry="10" fill="' + W.biruMuda + '"/>'
    ),
    panah: svg('<polygon points="8,40 54,40 54,20 92,50 54,80 54,60 8,60" fill="' + W.koral + '"/>'),
    silang: svg('<polygon points="22,10 50,38 78,10 90,22 62,50 90,78 78,90 50,62 22,90 10,78 38,50 10,22" fill="' + W.koral + '"/>'),
    spiral: svg(
      '<path d="M46 50 a4 4 0 0 1 8 0 a8 8 0 0 1 -16 0 a12 12 0 0 1 24 0 a16 16 0 0 1 -32 0 a20 20 0 0 1 40 0 a24 24 0 0 1 -48 0 a28 28 0 0 1 56 0" fill="none" stroke-width="13"/>' +
      '<path d="M46 50 a4 4 0 0 1 8 0 a8 8 0 0 1 -16 0 a12 12 0 0 1 24 0 a16 16 0 0 1 -32 0 a20 20 0 0 1 40 0 a24 24 0 0 1 -48 0 a28 28 0 0 1 56 0" fill="none" stroke="' + W.hijau + '" stroke-width="6"/>'
    )
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = BENTUK;
  else root.TTS_BENTUK = BENTUK;
})(this);
