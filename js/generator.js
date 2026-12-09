/*
 * Penyusun TTS: memilih kata dan menata kotak silangnya.
 * Dipakai di browser (window.TTS_GEN) dan di Node (tools/buat-lembar.js).
 */
(function (root) {
  'use strict';

  var LEVEL = {
    1: { id: 1, nama: 'Mudah', jumlah: 5, min: 3, max: 6, kolom: 8, baris: 8 },
    2: { id: 2, nama: 'Sedang', jumlah: 7, min: 3, max: 8, kolom: 9, baris: 10 },
    3: { id: 3, nama: 'Sulit', jumlah: 9, min: 4, max: 10, kolom: 10, baris: 11 }
  };

  // Angka acak yang bisa diulang dari seed yang sama (mulberry32).
  function rng(seed) {
    var a = seed >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function kocok(arr, r) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(r() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  /* Satu kali percobaan menata kata sesuai urutan. */
  function tataSekali(urutan, target, maxK, maxB, r) {
    var peta = {};
    var taruh = [];
    var bx0 = 0, bx1 = -1, by0 = 0, by1 = -1;
    var jumlahArah = { m: 0, t: 0 };
    var totalSilang = 0;

    function sel(x, y) { return peta[x + ',' + y]; }

    function pasang(w, sx, sy, arah, silang) {
      var dx = arah === 'm' ? 1 : 0, dy = 1 - dx;
      var idx = taruh.length;
      for (var i = 0; i < w.j.length; i++) {
        var x = sx + dx * i, y = sy + dy * i, kunci = x + ',' + y;
        var c = peta[kunci];
        if (!c) c = peta[kunci] = { x: x, y: y, h: w.j[i] };
        c[arah] = idx;
      }
      taruh.push({ w: w, x: sx, y: sy, a: arah });
      jumlahArah[arah]++;
      totalSilang += silang || 0;
      var ex = sx + dx * (w.j.length - 1), ey = sy + dy * (w.j.length - 1);
      if (bx1 < bx0) { bx0 = sx; bx1 = ex; by0 = sy; by1 = ey; }
      else {
        bx0 = Math.min(bx0, sx); bx1 = Math.max(bx1, ex);
        by0 = Math.min(by0, sy); by1 = Math.max(by1, ey);
      }
    }

    function cek(w, sx, sy, arah) {
      var L = w.j.length, dx = arah === 'm' ? 1 : 0, dy = 1 - dx;
      if (sel(sx - dx, sy - dy) || sel(sx + L * dx, sy + L * dy)) return null;
      var silang = 0;
      for (var i = 0; i < L; i++) {
        var x = sx + dx * i, y = sy + dy * i, c = sel(x, y);
        if (c) {
          if (c.h !== w.j[i] || c[arah] !== undefined) return null;
          silang++;
        } else if (sel(x + dy, y + dx) || sel(x - dy, y - dx)) {
          return null;
        }
      }
      if (!silang) return null;
      var nx0 = Math.min(bx0, sx), nx1 = Math.max(bx1, sx + dx * (L - 1));
      var ny0 = Math.min(by0, sy), ny1 = Math.max(by1, sy + dy * (L - 1));
      var lebar = nx1 - nx0 + 1, tinggi = ny1 - ny0 + 1;
      if (lebar > maxK || tinggi > maxB) return null;
      return { silang: silang, luas: lebar * tinggi };
    }

    var pertama = urutan[0];
    if (pertama.j.length > maxK) return null;
    pasang(pertama, 0, 0, 'm', 0);

    for (var u = 1; u < urutan.length && taruh.length < target; u++) {
      var w = urutan[u];
      var luasSekarang = (bx1 - bx0 + 1) * (by1 - by0 + 1);
      var terbaik = null;
      for (var kunci in peta) {
        var c = peta[kunci];
        if (c.m !== undefined && c.t !== undefined) continue;
        var arah = c.m !== undefined ? 't' : 'm';
        for (var i = 0; i < w.j.length; i++) {
          if (w.j[i] !== c.h) continue;
          var sx = arah === 'm' ? c.x - i : c.x;
          var sy = arah === 'm' ? c.y : c.y - i;
          var hasil = cek(w, sx, sy, arah);
          if (!hasil) continue;
          var skor = hasil.silang * 4 - (hasil.luas - luasSekarang) * 0.12 + r() * 2.5;
          if (jumlahArah[arah] < jumlahArah[arah === 'm' ? 't' : 'm']) skor += 1.5;
          if (!terbaik || skor > terbaik.skor) {
            terbaik = { skor: skor, sx: sx, sy: sy, arah: arah, silang: hasil.silang };
          }
        }
      }
      if (terbaik) pasang(w, terbaik.sx, terbaik.sy, terbaik.arah, terbaik.silang);
    }

    return {
      taruh: taruh,
      silang: totalSilang,
      lebar: bx1 - bx0 + 1,
      tinggi: by1 - by0 + 1,
      x0: bx0,
      y0: by0
    };
  }

  /*
   * Menata kandidat kata menjadi satu TTS.
   * kandidat: urutan prioritas (yang depan lebih diutamakan).
   */
  function tata(kandidat, level, r, percobaan) {
    var cfg = LEVEL[level];
    var target = Math.min(cfg.jumlah, kandidat.length);
    var terbaik = null, skorTerbaik = -Infinity;
    percobaan = percobaan || 120;

    for (var a = 0; a < percobaan; a++) {
      var sebar = 1.5 + a / 6;
      var urutan = kandidat
        .map(function (w, i) { return { w: w, kunci: i + r() * sebar }; })
        .sort(function (p, q) { return p.kunci - q.kunci; })
        .map(function (p) { return p.w; });
      // Kata pertama: yang paling panjang di antara calon terdepan, supaya jadi tulang punggung.
      var depan = urutan.slice(0, target);
      var panjang = depan.reduce(function (m, w) { return w.j.length > m.j.length ? w : m; }, depan[0]);
      urutan.splice(urutan.indexOf(panjang), 1);
      urutan.unshift(panjang);

      var hasil = tataSekali(urutan, target, cfg.kolom, cfg.baris, r);
      if (!hasil) continue;
      var luas = hasil.lebar * hasil.tinggi;
      var skor = hasil.taruh.length * 1000 + hasil.silang * 6 - luas * 0.6 - Math.abs(hasil.lebar - hasil.tinggi) * 2;
      if (skor > skorTerbaik) { skorTerbaik = skor; terbaik = hasil; }
      if (terbaik.taruh.length >= target && a > 40) break;
    }
    if (!terbaik) return null;

    var kata = terbaik.taruh.map(function (t) {
      var o = { j: t.w.j, g: t.w.g, p: t.w.p, kat: t.w.kat, x: t.x - terbaik.x0, y: t.y - terbaik.y0, a: t.a };
      if (t.w.l) o.l = t.w.l;
      return o;
    });
    kata.sort(function (p, q) { return p.y - q.y || p.x - q.x || (p.a === 'm' ? -1 : 1); });
    return { kolom: terbaik.lebar, baris: terbaik.tinggi, kata: kata, lengkap: kata.length >= target };
  }

  /*
   * Memilih calon kata dari bank.
   * opsi.pemakaian: { JAWABAN: n } supaya kata yang jarang dipakai didahulukan.
   * opsi.boleh: fungsi saring tambahan (mis. emoji yang didukung HP).
   */
  function pilihKandidat(BANK, tema, level, r, opsi) {
    opsi = opsi || {};
    var cfg = LEVEL[level];
    var pakai = opsi.pemakaian || {};
    var kategori = tema === 'campur' ? Object.keys(BANK) : [tema];
    var lolos = function (w) {
      return w.j.length >= cfg.min && w.j.length <= cfg.max &&
        (!w.baru || opsi.bolehBaru) && (!opsi.boleh || opsi.boleh(w));
    };

    var perKat = kategori.map(function (kat) {
      var daftar = kocok(BANK[kat].filter(lolos), r);
      daftar.sort(function (p, q) { return (pakai[p.j] || 0) - (pakai[q.j] || 0); });
      return daftar;
    });

    // Gabung bergiliran antar kategori (untuk "Campur"), lalu buang jawaban/gambar ganda.
    var hasil = [], sudahJ = {}, sudahG = {};
    var masih = true;
    for (var putaran = 0; masih; putaran++) {
      masih = false;
      var urutKat = kocok(perKat.map(function (_, i) { return i; }), r);
      for (var u = 0; u < urutKat.length; u++) {
        var w = perKat[urutKat[u]][putaran];
        if (!w) continue;
        masih = true;
        if (sudahJ[w.j] || sudahG[w.g]) continue;
        sudahJ[w.j] = sudahG[w.g] = true;
        hasil.push(w);
      }
    }
    return hasil.slice(0, Math.max(cfg.jumlah * 3, 12));
  }

  function buat(BANK, tema, level, seed, opsi) {
    var r = rng(seed);
    var kandidat = pilihKandidat(BANK, tema, level, r, opsi);
    if (kandidat.length < 2) return null;
    var hasil = tata(kandidat, level, r);
    if (!hasil) return null;
    hasil.tema = tema;
    hasil.level = level;
    return hasil;
  }

  /*
   * Memberi nomor kotak (urut baris lalu kolom) dan membangun peta sel.
   * Hasil: { sel: [{x,y,h,no,m,t}], indeks: { "x,y": i }, kata: [... + no] }
   */
  function beriNomor(tts) {
    var sel = [], indeks = {};
    tts.kata.forEach(function (w, k) {
      var dx = w.a === 'm' ? 1 : 0, dy = 1 - dx;
      for (var i = 0; i < w.j.length; i++) {
        var x = w.x + dx * i, y = w.y + dy * i, kunci = x + ',' + y;
        if (indeks[kunci] === undefined) {
          indeks[kunci] = sel.length;
          sel.push({ x: x, y: y, h: w.j[i] });
        }
        sel[indeks[kunci]][w.a] = k;
      }
    });
    var awal = {};
    tts.kata.forEach(function (w) { awal[w.x + ',' + w.y] = true; });
    var urut = Object.keys(awal).map(function (s) { var p = s.split(','); return { x: +p[0], y: +p[1] }; });
    urut.sort(function (p, q) { return p.y - q.y || p.x - q.x; });
    var nomor = {};
    urut.forEach(function (p, i) { nomor[p.x + ',' + p.y] = i + 1; });
    tts.kata.forEach(function (w) { w.no = nomor[w.x + ',' + w.y]; });
    sel.forEach(function (c) { var n = nomor[c.x + ',' + c.y]; if (n) c.no = n; });
    return { sel: sel, indeks: indeks };
  }

  var api = { LEVEL: LEVEL, rng: rng, kocok: kocok, tata: tata, pilihKandidat: pilihKandidat, buat: buat, beriNomor: beriNomor };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.TTS_GEN = api;
})(this);
