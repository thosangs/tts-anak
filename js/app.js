/* TTS Anak: tampilan dan logika permainan. */
(function () {
  'use strict';

  var KATA = window.TTS_KATA;
  var GEN = window.TTS_GEN;
  var BENTUK = window.TTS_BENTUK;
  var LEMBAR = window.TTS_LEMBAR;
  var LEVEL = GEN.LEVEL;

  function $(id) { return document.getElementById(id); }
  function el(tag, kelas, isi) {
    var e = document.createElement(tag);
    if (kelas) e.className = kelas;
    if (isi !== undefined) e.textContent = isi;
    return e;
  }

  var KAT = {};
  KATA.KATEGORI.forEach(function (k) { KAT[k.id] = k; });
  var TEMA = [{ id: 'campur', nama: 'Campur', gambar: '🧺' }].concat(KATA.KATEGORI);
  var NAMA_TEMA = { campur: 'Campur' };
  KATA.KATEGORI.forEach(function (k) { NAMA_TEMA[k.id] = k.namaPendek || k.nama; });

  var GERAK_DIKURANGI = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------- Ikon kecil ---------------- */
  var IKON = {
    mendatar: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M3 12 H19 M14 6.5 L19.5 12 L14 17.5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    menurun: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 3 V19 M6.5 14 L12 19.5 L17.5 14" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    benar: '<svg class="tanda-benar" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="10" fill="#3DBA6F" stroke="#2A2340" stroke-width="2"/><path d="M7 12.5 L10.5 16 L17 8.5" fill="none" stroke="#2A2340" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    centang: '<svg class="cip-tanda" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 12.5 L10 17.5 L19 7" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    hapus: '<svg viewBox="0 0 30 24" aria-hidden="true" focusable="false"><path d="M10 3 H27 V21 H10 L2 12 Z" fill="#FFFFFF" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"/><path d="M14.5 8 L22.5 16 M22.5 8 L14.5 16" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/></svg>'
  };
  function ikonBintang(isi, ukuran) {
    return '<svg class="' + (isi ? 'bintang-isi' : 'bintang-kosong') + '" viewBox="0 0 100 100" width="' + ukuran + '" height="' + ukuran + '" aria-hidden="true" focusable="false">' +
      '<polygon points="50,6 62,36 94,38 69,58 78,90 50,72 22,90 31,58 6,38 38,36" fill="' + (isi ? '#FFC93C' : '#FFFFFF') + '" stroke="#2A2340" stroke-width="7" stroke-linejoin="round"/></svg>';
  }

  /* ---------------- Gambar petunjuk ---------------- */
  function gambarHTML(g) {
    // aria-hidden: nama emoji ("red apple") akan membocorkan jawaban ke pembaca layar;
    // petunjuk tulisan dipakai sebagai label di tempat lain.
    if (g.indexOf('svg:') === 0) return '<span class="gbr gbr-svg" aria-hidden="true">' + (BENTUK[g.slice(4)] || '') + '</span>';
    // Bendera (dua huruf regional) dihitung satu gambar; "dua" hanya untuk dua emoji berdampingan.
    var dua = Array.from(g.replace(/️/g, '').replace(/[\u{1F1E6}-\u{1F1FF}]{2}/gu, 'B')).length > 1;
    return '<span class="gbr gbr-emoji' + (dua ? ' dua' : '') + '" aria-hidden="true">' + g + '</span>';
  }
  function labelKata(w) { return w.l || w.j.toLowerCase(); }

  /* ---------------- Dukungan emoji baru ---------------- */
  // Emoji Unicode 13 (kursi, jendela, cermin, ember) hanya dipakai kalau HP bisa menampilkannya.
  var dukungan = {};
  function emojiDidukung(e) {
    if (dukungan[e] !== undefined) return dukungan[e];
    var hasil = false;
    try {
      var c = document.createElement('canvas');
      c.width = c.height = 28;
      var x = c.getContext('2d', { willReadFrequently: true });
      x.textBaseline = 'top';
      x.font = '22px ' + getComputedStyle(document.documentElement).getPropertyValue('--emoji');
      var gambar = function (t) { x.clearRect(0, 0, 28, 28); x.fillText(t, 2, 2); return x.getImageData(0, 0, 28, 28).data; };
      var a = gambar(e), b = gambar('￿');
      var beda = false, warna = false;
      for (var i = 0; i < a.length; i += 4) {
        if (a[i] !== b[i] || a[i + 1] !== b[i + 1] || a[i + 2] !== b[i + 2] || a[i + 3] !== b[i + 3]) beda = true;
        if (a[i + 3] > 40 && (Math.abs(a[i] - a[i + 1]) > 12 || Math.abs(a[i + 1] - a[i + 2]) > 12)) warna = true;
      }
      hasil = beda && warna;
    } catch (err) { hasil = false; }
    dukungan[e] = hasil;
    return hasil;
  }

  // Tema yang semua gambarnya belum tentu tampil (Bendera) hanya bisa dimainkan kalau perangkat mendukung.
  function temaBisa(id) {
    if (id === 'campur') return true;
    return (KATA.BANK[id] || []).some(function (w) { return !w.baru || emojiDidukung(w.g); });
  }
  function gambarTema(t) {
    return t.cadangan && !emojiDidukung(t.gambar) ? t.cadangan : t.gambar;
  }
  // Lembar tetap bertema Bendera menandai katanya "baru"; lembar itu hanya dibuka kalau benderanya tampil.
  function lembarBisa(l) {
    return l.kata.every(function (w) { return !w.baru || emojiDidukung(w.g); });
  }

  /* ---------------- Simpanan di perangkat ---------------- */
  var KUNCI = 'tts-anak:v1';
  var simpanan = { suara: true, musik: true, huruf: 'qwerty', lembar: {}, acak: [], koleksi: {}, levelDirayakan: 1 };
  var bisaSimpan = true;

  function muat() {
    try {
      localStorage.setItem(KUNCI + ':uji', '1');
      localStorage.removeItem(KUNCI + ':uji');
      var s = JSON.parse(localStorage.getItem(KUNCI) || 'null');
      if (s && typeof s === 'object' && s.lembar) {
        simpanan.suara = s.suara !== false;
        simpanan.musik = s.musik !== false;
        simpanan.huruf = s.huruf === 'abc' ? 'abc' : 'qwerty';
        simpanan.lembar = s.lembar || {};
        simpanan.acak = Array.isArray(s.acak) ? s.acak : [];
        if (s.koleksi && typeof s.koleksi === 'object') simpanan.koleksi = s.koleksi;
        else {
          // Simpanan lama belum punya koleksi: ambil bintang dari lembar yang sudah selesai.
          Object.keys(simpanan.lembar).forEach(function (id) {
            var d = simpanan.lembar[id];
            if (d && d.selesai) simpanan.koleksi[id] = d.bintang || 1;
          });
        }
        // Level yang sudah ada tidak dirayakan ulang; perayaan hanya untuk naik level berikutnya.
        simpanan.levelDirayakan = s.levelDirayakan > 0 ? s.levelDirayakan : levelDari(totalBintang()).no;
      }
    } catch (err) {
      bisaSimpan = false;
    }
  }
  function tulis() {
    if (!bisaSimpan) return;
    try { localStorage.setItem(KUNCI, JSON.stringify(simpanan)); }
    catch (err) { bisaSimpan = false; catatanSimpan(); }
  }
  function catatanSimpan() {
    if (!bisaSimpan) $('catatan-simpan').textContent = 'Browser ini tidak mengizinkan penyimpanan (mungkin mode penyamaran), jadi bintang dan jawaban hilang saat halaman ditutup.';
  }

  /* ---------------- Level ----------------
     Poin level = jumlah bintang terbaik tiap lembar (tetap dan acak). Dicatat di simpanan.koleksi,
     terpisah dari jawaban, jadi "Kosongkan jawaban" dan TTS acak lama yang terhapus tidak menurunkan level. */
  var NAMA_LEVEL = ['Pemula', 'Penebak Cilik', 'Pengeja Berani', 'Pemburu Kata', 'Penjelajah Huruf', 'Jago Tebak',
    'Ahli Silang', 'Juara Kata', 'Pakar Teka-teki', 'Master TTS', 'Bintang TTS', 'Legenda TTS'];
  var AMBANG = [0, 3, 8, 15, 24, 35, 48, 63, 80, 100, 125, 150];
  var AMBANG_LANJUT = 30; // sesudah level 12, tiap 30 bintang naik satu level lagi
  function ambangLevel(n) {
    return n <= AMBANG.length ? AMBANG[n - 1] : AMBANG[AMBANG.length - 1] + (n - AMBANG.length) * AMBANG_LANJUT;
  }
  function namaLevel(n) { return NAMA_LEVEL[Math.min(n, NAMA_LEVEL.length) - 1]; }
  function levelDari(xp) {
    var n = 1;
    while (xp >= ambangLevel(n + 1)) n++;
    var dari = ambangLevel(n), ke = ambangLevel(n + 1);
    return { no: n, nama: namaLevel(n), punya: xp - dari, perlu: ke - dari, sisa: ke - xp };
  }
  function totalBintang() {
    var t = 0;
    for (var id in simpanan.koleksi) t += simpanan.koleksi[id] || 0;
    return t;
  }
  function warnaLevel(n) { return ['mg-kuning', 'mg-biru', 'mg-hijau', 'mg-koral'][(n - 1) % 4]; }
  // Isi satu tampilan level: lencana angka, nama, batang kemajuan, dan sisa bintang.
  function isiLevel(bagian, xp, tanpaGerak) {
    var lv = levelDari(xp);
    bagian.lencana.textContent = lv.no;
    bagian.lencana.className = 'magnet ' + warnaLevel(lv.no) + ' ' + bagian.kelas;
    bagian.nama.textContent = 'Level ' + lv.no + ' · ' + lv.nama;
    aturBatang(bagian.batang, lv.punya, lv.perlu, tanpaGerak);
    bagian.batang.setAttribute('aria-valuetext', lv.punya + ' dari ' + lv.perlu + ' bintang menuju Level ' + (lv.no + 1));
    bagian.sisa.textContent = lv.sisa + ' bintang lagi ke Level ' + (lv.no + 1);
    return lv;
  }
  function aturBatang(batang, punya, perlu, tanpaGerak) {
    var isi = batang.firstChild;
    batang.setAttribute('aria-valuemin', '0');
    batang.setAttribute('aria-valuemax', String(perlu));
    batang.setAttribute('aria-valuenow', String(punya));
    if (tanpaGerak) { isi.classList.add('diam'); void isi.offsetWidth; }
    isi.style.width = Math.round(punya / perlu * 100) + '%';
    if (tanpaGerak) { void isi.offsetWidth; isi.classList.remove('diam'); }
  }

  /* ---------------- Suara dan musik ----------------
     Semua bunyi dari berkas di audio/ (sumber dan lisensinya di audio/KREDIT.md).
     Efek dimainkan lewat Web Audio supaya bisa tumpang tindih tanpa jeda. Musik memakai elemen
     <audio> yang disambung ke Web Audio, supaya volumenya bisa diatur juga di iPhone. */
  var ac = null;
  var EFEK = {
    ketik: ['audio/ketik.wav', 0.45],
    benar: ['audio/benar.wav', 0.7],
    salah: ['audio/salah.wav', 0.55],
    bantu: ['audio/bantu.wav', 0.55],
    tamat: ['audio/selesai.wav', 0.8],
    naik: ['audio/naik.mp3', 0.75]
  };
  var penyangga = {}, janjiEfek = {};
  function konteks() {
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      if (ac.state === 'suspended') ac.resume();
      return ac;
    } catch (err) { return null; }
  }
  function muatEfek(jenis) {
    if (penyangga[jenis]) return Promise.resolve(penyangga[jenis]);
    if (janjiEfek[jenis]) return janjiEfek[jenis];
    var c = konteks();
    if (!c || !window.fetch) return Promise.resolve(null);
    janjiEfek[jenis] = fetch(EFEK[jenis][0])
      .then(function (r) { return r.arrayBuffer(); })
      .then(function (data) { return new Promise(function (ok, gagal) { c.decodeAudioData(data, ok, gagal); }); })
      .then(function (buf) { penyangga[jenis] = buf; return buf; })
      .catch(function () { janjiEfek[jenis] = null; return null; });
    return janjiEfek[jenis];
  }
  function putar(jenis, buf) {
    var c = konteks();
    if (!c || !buf) return;
    var s = c.createBufferSource(), g = c.createGain();
    s.buffer = buf;
    g.gain.value = EFEK[jenis][1];
    s.connect(g); g.connect(c.destination);
    s.start(0);
    // Jingle selesai dan naik level jadi yang paling terdengar: musik dipelankan sebentar.
    if (jenis === 'tamat' || jenis === 'naik') redamMusik(buf.duration);
  }
  function bunyi(jenis) {
    if (!simpanan.suara || !EFEK[jenis]) return;
    if (penyangga[jenis]) { putar(jenis, penyangga[jenis]); return; }
    // Bunyi ketik yang terlambat terdengar aneh; yang lain tetap diputar begitu berkasnya siap.
    muatEfek(jenis).then(function (buf) { if (jenis !== 'ketik' && simpanan.suara) putar(jenis, buf); });
  }

  var MUSIK = { pilih: 'audio/musik-pilih.mp3', main: 'audio/musik-main.mp3' };
  var VOL_MUSIK = 0.22;
  var musik = { mau: null, el: {}, gain: {}, redam: 0, jedaRedam: null };
  function elMusik(nama) {
    if (musik.el[nama]) return musik.el[nama];
    var el = new Audio();
    el.src = MUSIK[nama];
    el.loop = true;
    el.preload = 'auto';
    var c = konteks();
    if (c && c.createMediaElementSource) {
      try {
        var g = c.createGain();
        g.gain.value = 0;
        c.createMediaElementSource(el).connect(g);
        g.connect(c.destination);
        musik.gain[nama] = g;
      } catch (err) { musik.gain[nama] = null; }
    }
    if (!musik.gain[nama]) el.volume = 0;
    musik.el[nama] = el;
    return el;
  }
  function aturVolume(nama, v, detik) {
    var g = musik.gain[nama];
    if (g) {
      var t = ac.currentTime;
      g.gain.cancelScheduledValues(t);
      g.gain.setValueAtTime(g.gain.value, t);
      g.gain.linearRampToValueAtTime(v, t + detik);
    } else if (musik.el[nama]) {
      musik.el[nama].volume = v;
    }
  }
  // Memutar musik layar yang sedang tampil, atau menghentikannya. Aman dipanggil berkali-kali.
  function segarkanMusik() {
    var nama = simpanan.musik && !document.hidden ? musik.mau : null;
    Object.keys(MUSIK).forEach(function (n) {
      var el = musik.el[n];
      if (n === nama) {
        el = elMusik(n);
        aturVolume(n, VOL_MUSIK * (musik.redam ? 0.2 : 1), musik.redam ? 0.25 : 1);
        if (el.paused) {
          var janji = el.play();
          if (janji && janji.catch) janji.catch(function () {});
        }
      } else if (el && !el.paused) {
        if (document.hidden) { el.pause(); return; }
        aturVolume(n, 0, 0.6);
        setTimeout(function () { if (musik.mau !== n || !simpanan.musik) el.pause(); }, 650);
      }
    });
  }
  function pakaiMusik(nama) {
    musik.mau = nama;
    segarkanMusik();
  }
  function redamMusik(detik) {
    musik.redam = 1;
    segarkanMusik();
    clearTimeout(musik.jedaRedam);
    musik.jedaRedam = setTimeout(function () { musik.redam = 0; segarkanMusik(); }, (detik + 0.3) * 1000);
  }
  // Browser baru mengizinkan bunyi setelah sentuhan atau tombol pertama. Di setiap sentuhan,
  // bangunkan Web Audio, siapkan efek, dan mulai musik layar ini kalau belum jalan.
  function bukaKunciSuara() {
    if (!konteks()) return;
    Object.keys(EFEK).forEach(muatEfek);
    if (simpanan.musik && musik.mau && (!musik.el[musik.mau] || musik.el[musik.mau].paused)) segarkanMusik();
  }

  var suaraID = null;
  function cariSuara() {
    if (!('speechSynthesis' in window)) return;
    var v = window.speechSynthesis.getVoices() || [];
    suaraID = null;
    for (var i = 0; i < v.length; i++) {
      if (/^(id|in)([-_]|$)/i.test(v[i].lang)) { suaraID = v[i]; break; }
    }
    $('btn-dengar').hidden = !suaraID;
  }
  function ucap(teks, paksa) {
    if (!suaraID || (!simpanan.suara && !paksa)) return;
    try {
      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(teks);
      u.voice = suaraID; u.lang = suaraID.lang; u.rate = 0.9; u.pitch = 1.1;
      window.speechSynthesis.speak(u);
    } catch (err) { /* suara tidak wajib */ }
  }

  /* ================= BERANDA ================= */
  function bintangLembar(id) {
    var s = simpanan.lembar[id];
    return s && s.selesai ? (s.bintang || 1) : 0;
  }
  function statusLembar(id) {
    var s = simpanan.lembar[id];
    if (!s) return 'baru';
    if (s.selesai) return 'tuntas';
    return /[A-Z]/.test(s.isi || '') ? 'jalan' : 'baru';
  }

  function lembarTingkat(lv) { return LEMBAR.filter(function (l) { return l.level === lv; }); }
  // Lembar yang bisa dimainkan di perangkat ini (tanpa lembar Bendera kalau benderanya tidak tampil).
  function jumlahBisa() { return LEMBAR.filter(lembarBisa).length; }
  function lembarBerikut(daftar) {
    daftar = daftar || LEMBAR;
    for (var i = 0; i < daftar.length; i++) {
      if (lembarBisa(daftar[i]) && statusLembar('L' + daftar[i].no) !== 'tuntas') return daftar[i];
    }
    return null;
  }
  // Sudah pernah main lembar tetap (ada huruf atau ada yang tuntas)?
  function adaProgres() {
    return totalBintang() > 0 || LEMBAR.some(function (l) { return statusLembar('L' + l.no) !== 'baru'; });
  }

  /* ================= HALAMAN DEPAN ================= */
  var WARNA_MAGNET = ['', 'mg-kuning', 'mg-biru', 'mg-hijau'];

  // Isi tetap halaman depan dibangun sekali dari data, jadi angkanya selalu sama dengan isi permainan.
  function bangunDepan() {
    var semua = 0;
    var ul = $('tema-daftar');
    KATA.KATEGORI.forEach(function (k) {
      var kata = KATA.BANK[k.id] || [];
      semua += kata.length;
      var biasa = kata.filter(function (w) { return !w.baru; });
      var contoh = (biasa.length ? biasa : kata).slice(0, 3).map(labelKata);
      var li = el('li', 'tema-ubin');
      li.innerHTML = '<span class="tema-gambar">' + gambarHTML(gambarTema(k)) + '</span>' +
        '<span class="tema-teks"><span class="tema-nama"></span><span class="tema-jumlah"></span><span class="tema-contoh"></span></span>';
      li.querySelector('.tema-nama').textContent = k.nama;
      li.querySelector('.tema-jumlah').textContent = kata.length + ' kata';
      li.querySelector('.tema-contoh').textContent = contoh.join(', ') + ', dan lainnya';
      ul.appendChild(li);
    });
    $('tema-judul').textContent = semua + ' kata dari ' + KATA.KATEGORI.length + ' tema';

    var tangga = $('tangga');
    [1, 2, 3].forEach(function (lv) {
      var d = lembarTingkat(lv), L = LEVEL[lv];
      var li = el('li', 'anak-tangga anak-tangga-' + lv);
      li.innerHTML = '<span class="magnet ' + WARNA_MAGNET[lv] + '" aria-hidden="true">' + lv + '</span>' +
        '<strong></strong><span class="tangga-kata"></span><span class="tangga-lembar"></span>';
      li.querySelector('strong').textContent = L.nama;
      li.querySelector('.tangga-kata').textContent = L.jumlah + ' kata, ' + L.min + ' sampai ' + L.max + ' huruf';
      li.querySelector('.tangga-lembar').textContent = d.length + ' lembar';
      tangga.appendChild(li);
    });
    $('tangga-sub').textContent = LEMBAR.length + ' lembar siap main. Mulai dari ' + LEVEL[1].jumlah +
      ' kata, sampai ' + LEVEL[3].jumlah + ' kata yang saling bersilangan.';

    bangunContoh();
  }

  // Contoh di halaman depan: Lembar 1 sungguhan. Satu kata terketik sendiri sekali (sekitar 2 detik), lalu hijau.
  var CONTOH = null;
  function bangunContoh() {
    var l = JSON.parse(JSON.stringify(LEMBAR[0]));
    var peta = GEN.beriNomor(l);
    var urut = l.kata.map(function (w, k) { return k; }).sort(function (a, b) {
      return l.kata[a].no - l.kata[b].no || (l.kata[a].a === 'm' ? -1 : 1);
    });
    var w = l.kata[urut[0]];
    var dx = w.a === 'm' ? 1 : 0, dy = 1 - dx, selKata = [];
    for (var i = 0; i < w.j.length; i++) selKata.push(peta.indeks[(w.x + dx * i) + ',' + (w.y + dy * i)]);

    var p = $('contoh-papan');
    p.style.setProperty('--kolom', l.kolom);
    p.style.setProperty('--baris', l.baris);
    var kotak = peta.sel.map(function (c) {
      var d = el('div', 'kotak');
      d.style.gridColumn = c.x + 1;
      d.style.gridRow = c.y + 1;
      d.innerHTML = (c.no ? '<span class="kotak-no">' + c.no + '</span>' : '') + '<span class="kotak-huruf"></span>';
      p.appendChild(d);
      return d;
    });
    $('contoh-gambar').innerHTML = gambarHTML(w.g);
    $('contoh-label').textContent = w.no + (w.a === 'm' ? ' Mendatar' : ' Menurun');
    $('contoh-hint').textContent = w.p;
    var w2 = l.kata[urut[1]];
    $('contoh-gambar-2').innerHTML = gambarHTML(w2.g);
    $('contoh-label-2').textContent = w2.no + (w2.a === 'm' ? ' Mendatar' : ' Menurun');
    $('contoh-hint-2').textContent = w2.p;
    var huruf = w.j.split('').join(', ');
    document.querySelector('.contoh').setAttribute('aria-label', 'Contoh lembar: gambar ' + labelKata(w) +
      ' jadi petunjuk, lalu huruf ' + huruf + ' diketik ke kotak dan berubah hijau karena benar.');
    CONTOH ={ kotak: kotak, sel: selKata, huruf: w.j, sudah: false };
    keadaanContoh(0);
  }
  // n huruf sudah terisi; n = panjang kata berarti kata benar.
  function keadaanContoh(n) {
    var C = CONTOH, beres = n >= C.huruf.length;
    C.sel.forEach(function (i, k) {
      var d = C.kotak[i];
      d.lastChild.textContent = k < n ? C.huruf[k] : '';
      d.classList.toggle('dikata', !beres);
      d.classList.toggle('aktif', !beres && k === n);
      d.classList.toggle('benar', beres);
    });
  }
  function mainkanContoh() {
    var C = CONTOH;
    if (!C || C.sudah) return;
    C.sudah = true;
    if (GERAK_DIKURANGI) { keadaanContoh(C.huruf.length); return; }
    var n = 0;
    var jalan = setInterval(function () {
      n++;
      keadaanContoh(n);
      if (n < C.huruf.length) {
        var d = C.kotak[C.sel[n - 1]];
        d.classList.remove('pop'); void d.offsetWidth; d.classList.add('pop');
      } else {
        clearInterval(jalan);
        C.sel.forEach(function (i, k) {
          var d = C.kotak[i];
          d.style.setProperty('--tunda', (k * 0.06) + 's');
          d.classList.add('ombak');
        });
        // Contoh selesai: tombol main memantul sekali, tanda "sekarang giliranmu".
        setTimeout(function () {
          var t = $('cta-utama');
          if ($('beranda').hidden) return;
          t.addEventListener('animationend', function () { t.classList.remove('ajak'); }, { once: true });
          t.classList.add('ajak');
        }, 600);
      }
    }, 420);
  }

  function renderDepan() {
    var berikut = lembarBerikut();
    var utama = $('cta-utama'), penutup = $('cta-penutup');
    if (adaProgres() && berikut) {
      var teks = (statusLembar('L' + berikut.no) === 'jalan' ? 'Lanjut Lembar ' : 'Main Lembar ') + berikut.no;
      $('cta-utama-teks').textContent = teks;
      utama.href = '#/lembar/' + berikut.no;
      $('cta-kedua').hidden = false;
      $('penutup-judul').textContent = 'Lembar ' + berikut.no + ' sudah menunggu.';
      $('cta-penutup-teks').textContent = teks;
      penutup.href = utama.href;
    } else {
      $('cta-utama-teks').textContent = 'Main sekarang';
      utama.href = '#/mulai';
      $('cta-kedua').hidden = true;
      $('penutup-judul').textContent = berikut ? 'Lembar 1 sudah menunggu.' : 'Semua ' + jumlahBisa() + ' lembar sudah selesai. Coba TTS acak.';
      $('cta-penutup-teks').textContent = berikut ? 'Main sekarang' : 'Pilih tingkat';
      penutup.href = '#/mulai';
    }
    // Pemain yang kembali melihat levelnya; pengunjung baru melihat jaminan gratis.
    var xp = totalBintang();
    $('pahlawan-level').hidden = !xp;
    $('pahlawan-jaminan').hidden = !!xp;
    if (xp) {
      var lv = levelDari(xp);
      $('pahlawan-level-no').textContent = lv.no;
      $('pahlawan-level-no').className = 'magnet ' + warnaLevel(lv.no);
      $('pahlawan-level-teks').textContent = 'Level ' + lv.no + ' · ' + lv.nama + ' · ' + xp + ' bintang';
    }
    // Animasi contoh dimulai sedikit setelah halaman tampil, supaya mata sempat menemukan papannya.
    setTimeout(mainkanContoh, 700);
  }

  /* ================= PILIH TINGKAT DAN LEMBAR ================= */
  var tingkatAktif = 1;

  function bangunPilihan() {
    var wadahTema = $('pilih-tema');
    TEMA.forEach(function (t, i) {
      var lab = el('label', 'cip');
      var inp = el('input');
      inp.type = 'radio'; inp.name = 'tema'; inp.value = t.id; inp.checked = i === 0;
      var span = el('span');
      span.innerHTML = gambarHTML(gambarTema(t)) + '<span></span>' + IKON.centang;
      span.children[1].textContent = t.namaPendek || t.nama;
      if (!temaBisa(t.id)) {
        // Tetap terlihat supaya orang tua tahu temanya ada, tapi tidak bisa dipilih di perangkat ini.
        inp.disabled = true;
        lab.classList.add('mati');
        var cat = $('tema-catatan');
        cat.hidden = false;
        cat.textContent = (cat.textContent ? cat.textContent + ' ' : '') +
          'Gambar ' + (t.namaPendek || t.nama).toLowerCase() + ' belum bisa tampil di perangkat ini. Coba buka dari HP atau tablet.';
      }
      lab.appendChild(inp); lab.appendChild(span);
      wadahTema.appendChild(lab);
    });
    $('btn-susun').addEventListener('click', function () {
      var tema = document.querySelector('input[name="tema"]:checked').value;
      location.hash = '#/acak/' + tema + '/' + tingkatAktif + '/' + benihBaru();
    });
  }
  function benihBaru() { return Math.floor(Math.random() * 899999999) + 100000; }

  function renderMulai() {
    var berikut = lembarBerikut();
    var lanjut = adaProgres();
    $('lanjut').hidden = !lanjut;
    if (lanjut && berikut) {
      var st = statusLembar('L' + berikut.no);
      $('lanjut-judul').textContent = st === 'jalan' ? 'Lanjutkan yang tadi' : 'Lembar berikutnya';
      $('lanjut-sub').textContent = 'Lembar ' + berikut.no + ' · ' + NAMA_TEMA[berikut.tema] + ' · ' + LEVEL[berikut.level].nama + ', ' + berikut.kata.length + ' kata';
      $('lanjut-gambar').innerHTML = gambarHTML(berikut.kata[0].g);
      $('lanjut-tombol').textContent = (st === 'jalan' ? 'Lanjut Lembar ' : 'Main Lembar ') + berikut.no;
      $('lanjut-tombol').href = '#/lembar/' + berikut.no;
    } else if (lanjut) {
      $('lanjut-judul').textContent = 'Semua ' + jumlahBisa() + ' lembar selesai';
      $('lanjut-sub').textContent = 'Hebat! Sekarang coba TTS acak dengan tema pilihanmu.';
      $('lanjut-gambar').innerHTML = ikonBintang(true, 54);
      $('lanjut-tombol').textContent = 'Susun TTS acak';
      $('lanjut-tombol').href = '#/tingkat/3';
    }

    var ul = $('tingkat-daftar');
    ul.innerHTML = '';
    var total = 0;
    [1, 2, 3].forEach(function (lv) {
      var d = lembarTingkat(lv), L = LEVEL[lv];
      var bisa = d.filter(lembarBisa).length;
      var tuntas = 0;
      d.forEach(function (l) {
        total += bintangLembar('L' + l.no);
        if (statusLembar('L' + l.no) === 'tuntas') tuntas++;
      });
      var li = el('li');
      var a = el('a', 'tingkat-kartu');
      a.href = '#/tingkat/' + lv;
      a.innerHTML = '<span class="magnet ' + WARNA_MAGNET[lv] + '" aria-hidden="true">' + lv + '</span>' +
        '<span class="tingkat-teks"><strong></strong><span class="tingkat-kata"></span><span class="tingkat-kemajuan"></span></span>' +
        '<span class="tingkat-gambar" aria-hidden="true">' + d.slice(0, 3).map(function (l) { return gambarHTML(l.kata[0].g); }).join('') + '</span>';
      a.querySelector('strong').textContent = L.nama;
      a.querySelector('.tingkat-kata').textContent = L.jumlah + ' kata, ' + L.min + ' sampai ' + L.max + ' huruf';
      a.querySelector('.tingkat-kemajuan').textContent = tuntas
        ? tuntas + ' dari ' + bisa + ' lembar selesai'
        : bisa + ' lembar' + (lv === 1 && !lanjut ? ', cocok untuk mulai' : '');
      li.appendChild(a);
      ul.appendChild(li);
    });

    var xp = totalBintang();
    isiLevel({ lencana: $('level-lencana'), nama: $('level-nama'), batang: $('level-batang'), sisa: $('level-sisa'), kelas: 'level-lencana' }, xp, true);
    $('pilih-judul').textContent = 'Pilih tingkat';
    $('pilih-sub').textContent = xp ? 'Kamu punya ' + xp + ' bintang. Pilih tingkat, lalu lembarnya.'
      : lanjut ? 'Selesaikan satu lembar untuk dapat bintang.' : 'Belum ada bintang. Mulai dari Mudah, yuk.';
    $('pilih-kembali').href = '#/';
    $('pilih-kembali').setAttribute('aria-label', 'Kembali ke halaman depan');
    $('pilih-mulai').hidden = false;
    $('pilih-tingkat').hidden = true;
    document.title = 'Pilih tingkat · TTS Anak';
    catatanSimpan();
  }

  function renderTingkat(lv) {
    tingkatAktif = lv;
    var d = lembarTingkat(lv), L = LEVEL[lv];
    var berikut = lembarBerikut(d);
    var rak = $('rak');
    rak.innerHTML = '';
    var total = 0;
    var bisa = 0, adaMati = false;
    d.forEach(function (l) {
      var id = 'L' + l.no, st = statusLembar(id), b = bintangLembar(id);
      var main = lembarBisa(l);
      total += b;
      if (main) bisa++; else adaMati = true;
      var li = el('li');
      var a = el('a', 'ubin' + (st !== 'baru' ? ' ' + st : '') + (berikut && berikut.no === l.no ? ' berikut' : '') + (main ? '' : ' mati'));
      a.href = '#/lembar/' + l.no;
      a.setAttribute('aria-label', 'Lembar ' + l.no + ', ' + NAMA_TEMA[l.tema] + ', ' + (!main ? 'gambarnya belum bisa tampil di perangkat ini' :
        st === 'tuntas' ? b + ' bintang' : st === 'jalan' ? 'sedang dikerjakan' : 'belum dimainkan'));
      var bintang = '';
      for (var s = 0; s < 3; s++) bintang += ikonBintang(s < b, 16);
      var kat = KATA.KATEGORI.filter(function (k) { return k.id === l.tema; })[0];
      a.innerHTML = '<span class="ubin-no" aria-hidden="true"></span>' + gambarHTML(main || !kat ? l.kata[0].g : gambarTema(kat)) +
        '<span class="ubin-tema" aria-hidden="true"></span><span class="ubin-bintang" aria-hidden="true">' + bintang + '</span>';
      a.querySelector('.ubin-no').textContent = l.no;
      a.querySelector('.ubin-tema').textContent = NAMA_TEMA[l.tema];
      li.appendChild(a);
      rak.appendChild(li);
    });

    $('pilih-judul').textContent = L.nama;
    $('pilih-sub').textContent = d.length + ' lembar · bintang ' + total + ' dari ' + bisa * 3;
    $('rak-catatan').hidden = !adaMati;
    $('pilih-kembali').href = '#/mulai';
    $('pilih-kembali').setAttribute('aria-label', 'Kembali ke pilih tingkat');
    $('pabrik-sub').textContent = 'Pilih tema. Setiap kali ditekan, ' + L.jumlah + ' kata dan susunannya berbeda.';
    $('pilih-mulai').hidden = true;
    $('pilih-tingkat').hidden = false;
    document.title = L.nama + ' · TTS Anak';
    catatanSimpan();
  }

  /* ================= MAIN ================= */
  var M = null; // keadaan lembar yang sedang dimainkan

  // QWERTY (bawaan) sama dengan keyboard HP; ABC berurutan dengan tombol lebih besar.
  var SUSUNAN_HURUF = {
    qwerty: 'QWERTYUIOPASDFGHJKLZXCVBNM',
    abc: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
  };
  function bangunPapanKetik() {
    var wadah = $('papan-ketik');
    var susunan = simpanan.huruf === 'abc' ? 'abc' : 'qwerty';
    wadah.textContent = '';
    wadah.classList.toggle('qwerty', susunan === 'qwerty');
    wadah.classList.toggle('abc', susunan === 'abc');
    SUSUNAN_HURUF[susunan].split('').forEach(function (h) {
      var b = el('button', 'tuts', h);
      b.type = 'button';
      b.dataset.h = h;
      b.setAttribute('aria-label', 'Huruf ' + h);
      wadah.appendChild(b);
    });
    var hapusBtn = el('button', 'tuts tuts-hapus');
    hapusBtn.type = 'button';
    hapusBtn.dataset.h = '⌫';
    hapusBtn.setAttribute('aria-label', 'Hapus huruf');
    hapusBtn.innerHTML = IKON.hapus;
    wadah.appendChild(hapusBtn);
  }

  function tampilGalat(judul, teks, aksi) {
    $('papan-kartu').hidden = true;
    $('panel').hidden = true;
    $('galat').hidden = false;
    $('galat-judul').textContent = judul;
    $('galat-teks').textContent = teks;
    var wadah = $('galat-aksi');
    wadah.innerHTML = '';
    aksi.forEach(function (a) {
      var t = el(a.href ? 'a' : 'button', 'tombol' + (a.utama ? ' utama' : ''), a.teks);
      if (a.href) t.href = a.href; else { t.type = 'button'; t.addEventListener('click', a.klik); }
      wadah.appendChild(t);
    });
    // Menu (cetak, kosongkan) dan hitungan kata butuh lembar yang terbuka.
    $('kemajuan').hidden = true;
    $('btn-menu').hidden = true;
    M = null;
  }

  function bukaLembar(no) {
    var l = LEMBAR.filter(function (x) { return x.no === no; })[0];
    tampilLayar('main');
    if (!l) {
      $('judul-lembar').textContent = 'Lembar tidak ada';
      $('sub-lembar').textContent = '';
      $('btn-kembali').href = '#/mulai';
      tampilGalat('Lembar ' + (isNaN(no) ? '' : no) + ' tidak ada',
        'Ada Lembar 1 sampai ' + LEMBAR.length + '. Pilih tingkat dulu, lalu pilih lembarnya.',
        [{ teks: 'Pilih tingkat', href: '#/mulai', utama: true }]);
      return;
    }
    $('btn-kembali').href = '#/tingkat/' + l.level;
    if (!lembarBisa(l)) {
      $('judul-lembar').textContent = 'Lembar ' + l.no;
      $('sub-lembar').textContent = NAMA_TEMA[l.tema] + ' · ' + LEVEL[l.level].nama;
      document.title = 'Lembar ' + l.no + ' · TTS Anak';
      tampilGalat('Gambar bendera belum bisa tampil di sini',
        'Perangkat ini belum bisa menampilkan gambar bendera. Buka Lembar ' + l.no + ' dari HP atau tablet, atau pilih lembar lain.',
        [{ teks: 'Pilih lembar lain', href: '#/tingkat/' + l.level, utama: true }]);
      return;
    }
    // Lembar berikutnya: nomor sesudahnya yang bisa dimainkan di perangkat ini.
    var sesudah = LEMBAR.filter(function (x) { return x.no > l.no && lembarBisa(x); })[0];
    var berikut = sesudah ? sesudah.no : null;
    mulaiMain(JSON.parse(JSON.stringify(l)), {
      id: 'L' + l.no,
      judul: 'Lembar ' + l.no,
      sub: NAMA_TEMA[l.tema] + ' · ' + LEVEL[l.level].nama,
      teksCetak: 'Lembar ' + l.no + ' · ' + NAMA_TEMA[l.tema] + ' · ' + LEVEL[l.level].nama,
      kembali: '#/tingkat/' + l.level,
      lanjut: berikut ? { teks: 'Main Lembar ' + berikut, href: '#/lembar/' + berikut } : { teks: 'Susun TTS acak', href: '#/tingkat/' + l.level }
    });
  }

  function bukaAcak(tema, level, benih) {
    tampilLayar('main');
    if (!NAMA_TEMA[tema] || !LEVEL[level] || !benih) {
      $('judul-lembar').textContent = 'TTS acak';
      $('sub-lembar').textContent = '';
      $('btn-kembali').href = '#/mulai';
      tampilGalat('Alamat TTS ini tidak lengkap', 'Tema atau tingkatnya tidak dikenal. Pilih tingkat, lalu susun TTS baru di sana.',
        [{ teks: 'Pilih tingkat', href: '#/mulai', utama: true }]);
      return;
    }
    $('btn-kembali').href = '#/tingkat/' + level;
    if (!temaBisa(tema)) {
      $('judul-lembar').textContent = 'TTS acak';
      $('sub-lembar').textContent = NAMA_TEMA[tema] + ' · ' + LEVEL[level].nama;
      tampilGalat('Gambar ' + NAMA_TEMA[tema].toLowerCase() + ' belum bisa tampil di sini',
        'Perangkat ini belum bisa menampilkan gambar untuk tema ini. Coba buka alamat yang sama dari HP atau tablet, atau pilih tema lain.',
        [{ teks: 'Pilih tema lain', href: '#/tingkat/' + level, utama: true }]);
      return;
    }
    var tts = GEN.buat(KATA.BANK, tema, level, benih, {
      bolehBaru: true,
      boleh: function (w) { return !w.baru || emojiDidukung(w.g); }
    });
    var ulang = '#/acak/' + tema + '/' + level + '/' + benihBaru();
    if (!tts || tts.kata.length < 3) {
      $('judul-lembar').textContent = 'TTS acak';
      $('sub-lembar').textContent = NAMA_TEMA[tema] + ' · ' + LEVEL[level].nama;
      tampilGalat('TTS ini belum bisa disusun', 'Kata-katanya tidak mau bersilangan. Coba susun ulang, biasanya langsung berhasil.',
        [{ teks: 'Susun ulang', href: ulang, utama: true }, { teks: 'Daftar lembar', href: '#/tingkat/' + level }]);
      return;
    }
    mulaiMain(tts, {
      id: 'A:' + tema + ':' + level + ':' + benih,
      acak: true,
      judul: 'TTS acak',
      sub: NAMA_TEMA[tema] + ' · ' + LEVEL[level].nama,
      teksCetak: 'TTS acak · ' + NAMA_TEMA[tema] + ' · ' + LEVEL[level].nama,
      kembali: '#/tingkat/' + level,
      lanjut: { teks: 'Susun TTS baru lagi', href: ulang }
    });
  }

  function mulaiMain(tts, info) {
    var peta = GEN.beriNomor(tts);
    M = {
      tts: tts, info: info, level: tts.level,
      sel: peta.sel, indeks: peta.indeks,
      isi: peta.sel.map(function () { return ''; }),
      bantu: {}, salah: {}, selesai: {}, bantuN: 0, tamat: false,
      aktifKata: 0, aktifSel: 0, el: [], keping: [], baris: []
    };
    M.kataSel = tts.kata.map(function (w) {
      var dx = w.a === 'm' ? 1 : 0, dy = 1 - dx, arr = [];
      for (var i = 0; i < w.j.length; i++) arr.push(peta.indeks[(w.x + dx * i) + ',' + (w.y + dy * i)]);
      return arr;
    });
    // Urut nomor (1, 2, 3, ...); kalau nomornya sama, mendatar dulu.
    M.urutan = tts.kata.map(function (w, k) { return k; }).sort(function (p, q) {
      var a = tts.kata[p], b = tts.kata[q];
      return a.no - b.no || (a.a === b.a ? 0 : a.a === 'm' ? -1 : 1);
    });

    // Pulihkan jawaban yang tersimpan.
    var s = simpanan.lembar[info.id];
    if (s && typeof s.isi === 'string' && s.isi.length === M.sel.length) {
      M.isi = s.isi.split('').map(function (c) { return c === '.' ? '' : c; });
      (s.bantu || []).forEach(function (i) { if (M.sel[i]) M.bantu[i] = true; });
      M.bantuN = s.bantuN || 0;
      tts.kata.forEach(function (w, k) { if (kataBenar(k)) M.selesai[k] = true; });
      M.tamat = !!s.selesai && jumlahSelesai() === tts.kata.length;
    }

    $('galat').hidden = true;
    $('papan-kartu').hidden = false;
    $('panel').hidden = false;
    $('kemajuan').hidden = false;
    $('btn-menu').hidden = false;
    $('judul-lembar').textContent = info.judul;
    $('sub-lembar').textContent = info.sub;
    document.title = info.judul + ' · TTS Anak';

    renderPapan();
    renderDaftar();
    var pertama = belumBerikut(-1);
    pilihKata(pertama === null ? M.urutan[0] : pertama);
    if (M.tamat) pesan('Lembar ini sudah selesai. Mau main lagi? Buka menu, pilih Kosongkan jawaban.', 'info', null, 5000);
    else tutupPesan();
    ukurPapan();
  }

  /* ----- Papan kotak ----- */
  function renderPapan() {
    var p = $('papan');
    p.innerHTML = '';
    p.style.setProperty('--kolom', M.tts.kolom);
    p.style.setProperty('--baris', M.tts.baris);
    M.el = M.sel.map(function (c, i) {
      var b = el('button', 'kotak');
      b.type = 'button';
      b.dataset.i = i;
      b.style.gridColumn = c.x + 1;
      b.style.gridRow = c.y + 1;
      b.innerHTML = (c.no ? '<span class="kotak-no" aria-hidden="true">' + c.no + '</span>' : '') + '<span class="kotak-huruf" aria-hidden="true"></span>';
      p.appendChild(b);
      return b;
    });
  }

  function renderDaftar() {
    var rel = $('rel'), daftar = $('daftar');
    rel.innerHTML = '';
    daftar.innerHTML = '';
    M.keping = [];
    M.baris = [];
    var grup = { m: null, t: null };
    ['m', 't'].forEach(function (a) {
      if (!M.tts.kata.some(function (w) { return w.a === a; })) return;
      var h = el('h2');
      h.innerHTML = IKON[a === 'm' ? 'mendatar' : 'menurun'] + '<span></span>';
      h.lastChild.textContent = a === 'm' ? 'Mendatar' : 'Menurun';
      daftar.appendChild(h);
      grup[a] = el('ol');
      daftar.appendChild(grup[a]);
    });
    M.urutan.forEach(function (k) {
      var w = M.tts.kata[k];
      var arahNama = w.a === 'm' ? 'mendatar' : 'menurun';
      var label = w.no + ' ' + arahNama + ', ' + w.j.length + ' huruf';

      var li = el('li');
      var b = el('button', 'keping');
      b.type = 'button';
      b.dataset.k = k;
      b.innerHTML = '<span aria-hidden="true"></span>' + IKON[arahNama] + gambarHTML(w.g) + IKON.benar;
      b.firstChild.textContent = w.no;
      b.setAttribute('aria-label', label);
      li.appendChild(b);
      rel.appendChild(li);
      M.keping[k] = b;

      var li2 = el('li');
      var r = el('button', 'baris-petunjuk');
      r.type = 'button';
      r.dataset.k = k;
      r.innerHTML = '<span class="no" aria-hidden="true"></span>' + gambarHTML(w.g) + '<span class="teks"></span>' + IKON.benar;
      r.querySelector('.no').textContent = w.no;
      r.querySelector('.teks').textContent = w.p;
      r.setAttribute('aria-label', label + '. ' + w.p);
      li2.appendChild(r);
      grup[w.a].appendChild(li2);
      M.baris[k] = r;
    });
  }

  function ukurPapan() {
    if (!M) return;
    var wadah = $('papan-wadah');
    var gaya = getComputedStyle(wadah);
    var lebar = wadah.clientWidth - parseFloat(gaya.paddingLeft) - parseFloat(gaya.paddingRight);
    var tinggi = wadah.clientHeight - parseFloat(gaya.paddingTop) - parseFloat(gaya.paddingBottom);
    var kol = M.tts.kolom, bar = M.tts.baris;
    var celah = kol >= 9 || bar >= 9 ? 3 : 4;
    var bingkai = 2 * (10 + 3) + 6; // padding + garis kartu + bayangan
    var s = Math.floor(Math.min(
      (lebar - bingkai - celah * (kol - 1)) / kol,
      (tinggi - bingkai - celah * (bar - 1)) / bar,
      68
    ));
    s = Math.max(s, 24); // lebih kecil dari ini huruf sulit dibaca; area papan bisa digeser
    var p = $('papan');
    p.style.setProperty('--sel', s + 'px');
    p.style.setProperty('--celah', celah + 'px');
  }

  /* ----- Keadaan ----- */
  function terkunci(i) {
    if (M.bantu[i]) return true;
    var c = M.sel[i];
    return (c.m !== undefined && M.selesai[c.m]) || (c.t !== undefined && M.selesai[c.t]);
  }
  function kataPenuh(k) { return M.kataSel[k].every(function (i) { return !!M.isi[i]; }); }
  function kataBenar(k) { return M.kataSel[k].every(function (i) { return M.isi[i] === M.sel[i].h; }); }
  function jumlahSelesai() { return Object.keys(M.selesai).length; }
  function belumBerikut(dari) {
    var pos = M.urutan.indexOf(dari);
    for (var n = 1; n <= M.urutan.length; n++) {
      var k = M.urutan[(pos + n + M.urutan.length) % M.urutan.length];
      if (!M.selesai[k]) return k;
    }
    return null;
  }
  // Kursor awal sebuah kata: kotak kosong pertama. Kalau yang mendahuluinya hanya
  // kotak terkunci, mulai dari kotak pertama supaya anak bisa mengetik kata utuh.
  function selKosongPertama(k) {
    var sels = M.kataSel[k];
    for (var i = 0; i < sels.length; i++) {
      if (terkunci(sels[i])) continue;
      if (!M.isi[sels[i]]) {
        for (var j = 0; j < i; j++) if (!terkunci(sels[j])) return sels[i];
        return sels[0];
      }
    }
    for (i = 0; i < sels.length; i++) if (!terkunci(sels[i])) return sels[i];
    return sels[0];
  }

  function pilihKata(k, sel) {
    M.aktifKata = k;
    M.aktifSel = sel !== undefined ? sel : selKosongPertama(k);
    setStatus('', '');
    segarkan();
    var keping = M.keping[k];
    if (keping && keping.offsetParent) keping.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: GERAK_DIKURANGI ? 'auto' : 'smooth' });
    var baris = M.baris[k];
    if (baris && baris.offsetParent) baris.scrollIntoView({ block: 'nearest', behavior: GERAK_DIKURANGI ? 'auto' : 'smooth' });
  }

  // Gelembung pesan di atas papan. Dipakai untuk "Betul", "Hampir", dan info,
  // supaya kartu petunjuk tidak berubah tinggi dan papan tidak ikut bergeser.
  var waktuPesan = null;
  function pesan(teks, jenis, gambar, durasi) {
    var s = $('sorak');
    s.className = 'sorak ' + (jenis || 'info');
    s.innerHTML = (gambar ? gambarHTML(gambar) : '') + '<span></span>';
    s.lastChild.textContent = teks;
    void s.offsetWidth;
    s.classList.add('tampil');
    clearTimeout(waktuPesan);
    waktuPesan = setTimeout(tutupPesan, durasi || 1800);
  }
  function tutupPesan() {
    clearTimeout(waktuPesan);
    $('sorak').classList.remove('tampil');
  }
  function setStatus(teks) { if (!teks) tutupPesan(); }

  function segarkan() {
    if (!M) return;
    var aktif = M.kataSel[M.aktifKata];
    var diKata = {};
    aktif.forEach(function (i) { diKata[i] = true; });
    M.el.forEach(function (b, i) {
      var c = M.sel[i];
      var benar = (c.m !== undefined && M.selesai[c.m]) || (c.t !== undefined && M.selesai[c.t]);
      b.classList.toggle('dikata', !!diKata[i]);
      b.classList.toggle('aktif', i === M.aktifSel && !M.tamat);
      b.classList.toggle('benar', !!benar);
      b.classList.toggle('dibantu', !!M.bantu[i]);
      b.classList.toggle('salah', !!M.salah[i]);
      b.lastChild.textContent = M.isi[i] || '';
      var arah = [];
      if (c.m !== undefined) arah.push(M.tts.kata[c.m].no + ' mendatar');
      if (c.t !== undefined) arah.push(M.tts.kata[c.t].no + ' menurun');
      b.setAttribute('aria-label', 'Kotak ' + arah.join(' dan ') + ', ' + (M.isi[i] ? 'huruf ' + M.isi[i] : 'kosong') +
        (benar ? ', benar' : '') + (i === M.aktifSel && !M.tamat ? ', dipilih' : ''));
    });

    M.keping.forEach(function (b, k) {
      b.setAttribute('aria-current', k === M.aktifKata ? 'true' : 'false');
      b.classList.toggle('tuntas', !!M.selesai[k]);
    });
    M.baris.forEach(function (b, k) {
      b.setAttribute('aria-current', k === M.aktifKata ? 'true' : 'false');
      b.classList.toggle('tuntas', !!M.selesai[k]);
    });

    var w = M.tts.kata[M.aktifKata];
    var kg = $('kp-gambar');
    kg.innerHTML = gambarHTML(w.g);
    kg.setAttribute('aria-label', 'Gambar petunjuk: ' + w.p);
    $('kp-label').innerHTML = (w.a === 'm' ? IKON.mendatar : IKON.menurun) + '<span></span><span class="kp-jumlah"></span>';
    $('kp-label').children[1].textContent = w.no + ' ' + (w.a === 'm' ? 'Mendatar' : 'Menurun');
    $('kp-label').children[2].textContent = M.selesai[M.aktifKata] ? 'sudah benar' : w.j.length + ' huruf';
    $('kp-hint').textContent = w.p;

    // Kalau papan lebih besar dari layarnya, geser supaya kotak aktif terlihat.
    var wadah = $('papan-wadah');
    if (wadah.scrollHeight > wadah.clientHeight + 1 || wadah.scrollWidth > wadah.clientWidth + 1) {
      var kotak = M.el[M.aktifSel].getBoundingClientRect(), bingkai = wadah.getBoundingClientRect();
      if (kotak.top < bingkai.top + 8 || kotak.bottom > bingkai.bottom - 8) wadah.scrollTop += kotak.top - bingkai.top - bingkai.height / 2 + kotak.height / 2;
      if (kotak.left < bingkai.left + 8 || kotak.right > bingkai.right - 8) wadah.scrollLeft += kotak.left - bingkai.left - bingkai.width / 2 + kotak.width / 2;
    }

    var habis = M.tamat || M.selesai[M.aktifKata];
    $('btn-bantu').disabled = !!habis;
    $('kemajuan').textContent = jumlahSelesai() + '/' + M.tts.kata.length;
    $('kemajuan').setAttribute('aria-label', jumlahSelesai() + ' dari ' + M.tts.kata.length + ' kata selesai');

    // Semua huruf selalu bisa ditekan; papan huruf hanya mati setelah lembar selesai.
    Array.prototype.forEach.call($('papan-ketik').children, function (b) {
      b.disabled = !!M.tamat;
    });
  }

  function simpanMain() {
    if (!M) return;
    var lama = simpanan.lembar[M.info.id] || {};
    var data = {
      isi: M.isi.map(function (c) { return c || '.'; }).join(''),
      bantu: Object.keys(M.bantu).map(Number),
      bantuN: M.bantuN,
      selesai: M.tamat || !!lama.selesai,
      bintang: Math.max(lama.bintang || 0, M.tamat ? hitungBintang() : 0)
    };
    simpanan.lembar[M.info.id] = data;
    if (M.tamat) simpanan.koleksi[M.info.id] = Math.max(simpanan.koleksi[M.info.id] || 0, hitungBintang());
    if (M.info.acak) {
      simpanan.acak = simpanan.acak.filter(function (id) { return id !== M.info.id; });
      simpanan.acak.push(M.info.id);
      while (simpanan.acak.length > 12) delete simpanan.lembar[simpanan.acak.shift()];
    }
    tulis();
  }

  function hitungBintang() {
    if (M.bantuN === 0) return 3;
    if (M.bantuN <= 2) return 2;
    return 1;
  }

  /* ----- Aksi pemain ----- */
  function kedip(i, kelas) {
    if (GERAK_DIKURANGI) return;
    var b = M.el[i];
    b.classList.remove(kelas);
    void b.offsetWidth;
    b.classList.add(kelas);
    setTimeout(function () { b.classList.remove(kelas); b.style.removeProperty('--tunda'); }, 1500);
  }

  function ketik(h) {
    if (!M || M.tamat) return;
    var sels = M.kataSel[M.aktifKata];
    var pos = sels.indexOf(M.aktifSel);
    if (pos < 0) pos = 0;
    // Anak boleh mengetik seluruh kata, termasuk huruf yang sudah hijau:
    // kalau hurufnya sama dengan kotak terkunci di kursor, kursor cukup maju.
    if (terkunci(sels[pos]) && M.isi[sels[pos]] === h) {
      bunyi('ketik');
      kedip(sels[pos], 'pop');
      if (pos + 1 < sels.length) M.aktifSel = sels[pos + 1];
      segarkan();
      return;
    }
    while (pos < sels.length && terkunci(sels[pos])) pos++;
    if (pos >= sels.length) {
      pos = -1;
      for (var q = 0; q < sels.length; q++) if (!terkunci(sels[q])) { pos = q; break; }
      if (pos < 0) return;
    }
    var i = sels[pos];
    M.isi[i] = h;
    delete M.salah[i];
    bunyi('ketik');
    kedip(i, 'pop');

    M.aktifSel = pos + 1 < sels.length ? sels[pos + 1] : i;
    setStatus('', '');
    periksa(i);
    segarkan();
    simpanMain();
  }

  function hapus() {
    if (!M || M.tamat) return;
    var sels = M.kataSel[M.aktifKata];
    var i = M.aktifSel;
    if (!terkunci(i) && M.isi[i]) {
      M.isi[i] = '';
      delete M.salah[i];
    } else {
      var p = sels.indexOf(i) - 1;
      while (p >= 0 && terkunci(sels[p])) p--;
      if (p >= 0) {
        i = sels[p];
        M.isi[i] = '';
        delete M.salah[i];
        M.aktifSel = i;
      }
    }
    setStatus('', '');
    segarkan();
    simpanMain();
  }

  function bantuHuruf() {
    if (!M || M.tamat || M.selesai[M.aktifKata]) return;
    var sels = M.kataSel[M.aktifKata];
    var calon = [M.aktifSel].concat(sels);
    var target = null;
    for (var n = 0; n < calon.length; n++) {
      var i = calon[n];
      if (sels.indexOf(i) >= 0 && !terkunci(i) && M.isi[i] !== M.sel[i].h) { target = i; break; }
    }
    if (target === null) return;
    M.isi[target] = M.sel[target].h;
    M.bantu[target] = true;
    delete M.salah[target];
    M.bantuN++;
    bunyi('bantu');
    kedip(target, 'pop');
    M.aktifSel = selKosongPertama(M.aktifKata);
    pesan('Huruf ' + M.sel[target].h + ' sudah diisi.', 'info', null, 1400);
    periksa(target);
    segarkan();
    simpanMain();
  }

  // Periksa kata yang melewati kotak i setelah kotak itu diisi.
  function periksa(i) {
    var c = M.sel[i];
    var baruSelesai = [];
    [c.m, c.t].forEach(function (k) {
      if (k === undefined || M.selesai[k] || !kataPenuh(k)) return;
      if (kataBenar(k)) {
        M.selesai[k] = true;
        baruSelesai.push(k);
      } else if (k === M.aktifKata) {
        tandaiSalah(k);
      }
    });
    if (!baruSelesai.length) return;

    baruSelesai.forEach(function (k, urut) {
      M.kataSel[k].forEach(function (s, n) {
        M.el[s].style.setProperty('--tunda', (urut * 0.15 + n * 0.05) + 's');
        kedip(s, 'ombak');
      });
    });
    var w = M.tts.kata[baruSelesai[0]];
    bunyi('benar');
    sorak(w);

    if (jumlahSelesai() === M.tts.kata.length) {
      tamat();
    } else if (M.selesai[M.aktifKata]) {
      var berikut = belumBerikut(M.aktifKata);
      if (berikut !== null) {
        M.aktifKata = berikut;
        M.aktifSel = selKosongPertama(berikut);
        var keping = M.keping[berikut];
        if (keping && keping.offsetParent) keping.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: GERAK_DIKURANGI ? 'auto' : 'smooth' });
      }
    }
  }

  function tandaiSalah(k) {
    M.kataSel[k].forEach(function (i) {
      if (M.isi[i] !== M.sel[i].h) {
        M.salah[i] = true;
        kedip(i, 'goyang');
      }
    });
    bunyi('salah');
    pesan('Hampir! Cek huruf yang bergaris.', 'salah', null, 2600);
  }

  function sorak(w) {
    pesan('Betul, ' + labelKata(w) + '!', 'benar', w.g, 1700);
    ucap(labelKata(w));
  }

  function tamat() {
    var xpLama = totalBintang();
    M.tamat = true;
    var bintang = hitungBintang();
    segarkan();
    simpanMain();
    var xpBaru = totalBintang();
    setTimeout(function () {
      bunyi('tamat');
      tampilSelesai(bintang, xpLama, xpBaru);
      konfeti($('konfeti')); // kanvas ada di dalam dialog supaya tidak tertutup latar gelap dialog
      ucap('Hebat!');
    }, 650);
  }

  var BAGIAN_MAJU = null;
  // Batang level di dialog selesai: mulai dari poin lama, lalu terisi sampai poin baru.
  // Kalau melewati batas level, batang penuh dulu, lalu perayaan naik level muncul.
  function majukanLevel(xpLama, xpBaru) {
    var B = BAGIAN_MAJU = BAGIAN_MAJU || {
      lencana: $('maju-lencana'), nama: $('maju-nama'), batang: $('maju-batang'), sisa: $('maju-sisa'), kelas: 'maju-lencana'
    };
    var tambah = xpBaru - xpLama;
    $('maju-tambah').textContent = tambah > 0 ? '+' + tambah + ' bintang' : 'Bintang sudah tercatat';
    var lama = isiLevel(B, xpLama, true);
    var baru = levelDari(xpBaru);
    var rayakan = baru.no > simpanan.levelDirayakan;
    if (rayakan) { simpanan.levelDirayakan = baru.no; tulis(); }
    setTimeout(function () {
      // Anak yang cepat menutup dialog tetap mendapat perayaannya.
      if (!$('dlg-selesai').open) { if (rayakan) rayakanNaik(baru); return; }
      if (baru.no > lama.no) {
        aturBatang(B.batang, lama.perlu, lama.perlu);
        setTimeout(function () {
          isiLevel(B, xpBaru, true);
          if (rayakan) rayakanNaik(baru);
        }, GERAK_DIKURANGI ? 0 : 900);
      } else {
        isiLevel(B, xpBaru);
      }
    }, GERAK_DIKURANGI ? 300 : 900);
  }

  function rayakanNaik(lv) {
    $('naik-lencana').textContent = lv.no;
    $('naik-lencana').className = 'magnet naik-lencana ' + warnaLevel(lv.no);
    $('naik-judul').textContent = 'Level ' + lv.no + ': ' + lv.nama;
    $('naik-teks').textContent = 'Hebat! Kumpulkan ' + lv.sisa + ' bintang lagi untuk Level ' + (lv.no + 1) + '.';
    bukaDialog($('dlg-naik'));
    bunyi('naik');
    konfeti($('konfeti-naik'));
    ucap('Hore! Naik ke level ' + lv.no + ', ' + lv.nama + '!');
  }

  function tampilSelesai(bintang, xpLama, xpBaru) {
    var b = '';
    for (var s = 0; s < 3; s++) b += ikonBintang(s < bintang, 58);
    $('selesai-bintang').innerHTML = b;
    $('selesai-bintang').setAttribute('role', 'img');
    $('selesai-bintang').setAttribute('aria-label', bintang + ' dari 3 bintang');
    $('selesai-judul').textContent = 'Hore, ' + M.info.judul + ' selesai!';
    $('selesai-teks').textContent = M.bantuN === 0
      ? 'Semua kata ketemu tanpa bantuan. Tiga bintang untukmu!'
      : 'Kamu pakai ' + M.bantuN + ' bantuan huruf dan dapat ' + bintang + ' bintang. Coba lagi tanpa bantuan untuk tiga bintang.';
    var ul = $('selesai-kata');
    ul.innerHTML = '';
    M.urutan.forEach(function (k) {
      var w = M.tts.kata[k];
      var li = el('li');
      li.innerHTML = gambarHTML(w.g) + '<span></span>';
      li.lastChild.textContent = labelKata(w);
      ul.appendChild(li);
    });
    var aksi = $('selesai-aksi');
    aksi.innerHTML = '';
    var lanjut = el('a', 'tombol utama besar', M.info.lanjut.teks);
    lanjut.href = M.info.lanjut.href;
    var kembali = el('a', 'tombol besar', 'Daftar lembar');
    kembali.href = M.info.kembali || '#/mulai';
    [lanjut, kembali].forEach(function (a) {
      a.addEventListener('click', function () { $('dlg-selesai').close(); });
      aksi.appendChild(a);
    });
    bukaDialog($('dlg-selesai'));
    majukanLevel(xpLama, xpBaru);
  }

  /* ----- Konfeti (sekali, 2,5 detik) ----- */
  function konfeti(c) {
    if (GERAK_DIKURANGI) return;
    var x = c.getContext('2d');
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var W = window.innerWidth, H = window.innerHeight;
    c.width = W * dpr; c.height = H * dpr;
    c.style.display = 'block';
    x.setTransform(dpr, 0, 0, dpr, 0, 0);
    var warna = ['#FFC93C', '#3D9BE9', '#3DBA6F', '#FF6F59'];
    var p = [];
    // Hujan kertas dari atas layar, supaya judul dan bintang tetap terbaca.
    for (var i = 0; i < 120; i++) {
      p.push({
        x: Math.random() * W, y: -20 - Math.random() * H * .5,
        vx: (Math.random() - .5) * 2, vy: 3 + Math.random() * 4,
        w: 7 + Math.random() * 7, h: 10 + Math.random() * 8,
        r: Math.random() * 6, vr: (Math.random() - .5) * .3,
        ayun: Math.random() * 6, c: warna[i % warna.length]
      });
    }
    var mulai = performance.now();
    (function bingkai(t) {
      var umur = t - mulai;
      x.clearRect(0, 0, W, H);
      p.forEach(function (q) {
        q.vy += .06; q.ayun += .08; q.x += q.vx + Math.sin(q.ayun) * 1.2; q.y += q.vy; q.r += q.vr;
        x.save();
        x.translate(q.x, q.y); x.rotate(q.r);
        x.globalAlpha = Math.max(0, 1 - Math.max(0, umur - 1900) / 600);
        x.fillStyle = q.c; x.strokeStyle = '#2A2340'; x.lineWidth = 1.5;
        x.fillRect(-q.w / 2, -q.h / 2, q.w, q.h);
        x.strokeRect(-q.w / 2, -q.h / 2, q.w, q.h);
        x.restore();
      });
      if (umur < 2500) requestAnimationFrame(bingkai);
      else { x.clearRect(0, 0, W, H); c.style.display = 'none'; }
    })(mulai);
  }

  /* ----- Cetak ----- */
  function siapkanCetak() {
    var wadah = $('lembar-cetak');
    wadah.innerHTML = '';
    document.body.classList.add('siap-cetak');
    var kepala = el('div', 'lc-kepala');
    var kiri = el('div');
    kiri.appendChild(el('h1', null, 'TTS Anak'));
    kiri.appendChild(el('p', null, M.info.teksCetak));
    kepala.appendChild(kiri);
    kepala.appendChild(el('p', 'lc-nama', 'Nama: ______________________'));
    wadah.appendChild(kepala);

    var ukuran = Math.min(46, Math.floor(600 / Math.max(M.tts.kolom, M.tts.baris)));
    var papan = el('div', 'lc-papan');
    papan.style.gridTemplateColumns = 'repeat(' + M.tts.kolom + ', ' + ukuran + 'px)';
    papan.style.gridTemplateRows = 'repeat(' + M.tts.baris + ', ' + ukuran + 'px)';
    M.sel.forEach(function (c) {
      var k = el('div', 'lc-kotak');
      k.style.gridColumn = c.x + 1;
      k.style.gridRow = c.y + 1;
      if (c.no) k.appendChild(el('span', null, String(c.no)));
      papan.appendChild(k);
    });
    wadah.appendChild(papan);

    var petunjuk = el('div', 'lc-petunjuk');
    ['m', 't'].forEach(function (a) {
      var kol = el('div');
      kol.appendChild(el('h2', null, a === 'm' ? 'Mendatar' : 'Menurun'));
      var ol = el('ol');
      M.urutan.forEach(function (k) {
        var w = M.tts.kata[k];
        if (w.a !== a) return;
        var li = el('li');
        li.appendChild(el('b', null, String(w.no)));
        var g = el('span');
        g.innerHTML = gambarHTML(w.g);
        li.appendChild(g.firstChild);
        li.appendChild(el('span', null, w.p + ' (' + w.j.length + ' huruf)'));
        ol.appendChild(li);
      });
      kol.appendChild(ol);
      petunjuk.appendChild(kol);
    });
    wadah.appendChild(petunjuk);

    var kunci = M.urutan.map(function (k) {
      var w = M.tts.kata[k];
      return w.no + (w.a === 'm' ? ' mendatar' : ' menurun') + ': ' + w.j;
    }).join(' · ');
    wadah.appendChild(el('p', 'lc-kunci', 'Kunci jawaban. ' + kunci));
  }

  /* ----- Dialog ----- */
  // Daftar semua level: yang sudah lewat, yang sekarang, dan yang belum.
  function bangunDaftarLevel() {
    var xp = totalBintang(), kini = levelDari(xp).no;
    var ol = $('level-daftar');
    ol.innerHTML = '';
    for (var n = 1; n <= NAMA_LEVEL.length; n++) {
      var keadaan = n < kini ? 'lewat' : n === kini ? 'kini' : 'nanti';
      var li = el('li', 'level-baris ' + keadaan);
      li.innerHTML = '<span class="magnet ' + (keadaan === 'nanti' ? '' : warnaLevel(n)) + '" aria-hidden="true">' + n + '</span>' +
        '<span class="level-baris-teks"><b></b><span></span></span>';
      li.querySelector('b').textContent = namaLevel(n) + (keadaan === 'kini' ? ' (sekarang)' : '');
      li.querySelector('.level-baris-teks span').textContent = n === 1 ? 'Awal permainan' : 'Mulai ' + ambangLevel(n) + ' bintang';
      ol.appendChild(li);
    }
    var akhir = el('li', 'level-baris catatan');
    akhir.textContent = 'Sesudah Level ' + NAMA_LEVEL.length + ', setiap ' + AMBANG_LANJUT + ' bintang naik satu level lagi.';
    ol.appendChild(akhir);
    if (kini > NAMA_LEVEL.length) ol.lastChild.textContent += ' Sekarang kamu Level ' + kini + '.';
    $('level-daftar-sub').textContent = 'Kamu punya ' + xp + ' bintang. Bintang terbaik dari tiap lembar yang selesai menambah poin level.';
  }

  function bukaDialog(d) {
    if (typeof d.showModal === 'function') { if (!d.open) d.showModal(); }
    else d.setAttribute('open', '');
  }
  function tutupDialog(d) {
    if (typeof d.close === 'function') d.close(); else d.removeAttribute('open');
  }
  var aksiKonfirmasi = null;
  function konfirmasi(judul, teks, tombol, aksi) {
    $('konfirmasi-judul').textContent = judul;
    $('konfirmasi-teks').textContent = teks;
    $('konfirmasi-ya').textContent = tombol;
    aksiKonfirmasi = aksi;
    bukaDialog($('dlg-konfirmasi'));
  }

  function segarkanMenuHuruf() {
    $('menu-huruf-teks').textContent = simpanan.huruf === 'abc' ? 'Papan huruf: ABC' : 'Papan huruf: QWERTY';
  }
  function segarkanTombolMusik() {
    var nyala = simpanan.musik;
    [$('menu-musik'), $('pilih-musik')].forEach(function (b) {
      b.setAttribute('aria-pressed', nyala ? 'true' : 'false');
    });
    $('menu-musik-teks').textContent = nyala ? 'Musik: nyala' : 'Musik: mati';
    $('pilih-musik').setAttribute('aria-label', nyala ? 'Musik: nyala. Ketuk untuk mematikan' : 'Musik: mati. Ketuk untuk menyalakan');
  }
  function gantiMusik() {
    simpanan.musik = !simpanan.musik;
    tulis();
    segarkanTombolMusik();
    segarkanMusik();
  }
  function segarkanMenuSuara() {
    var b = $('menu-suara');
    b.setAttribute('aria-pressed', simpanan.suara ? 'true' : 'false');
    $('menu-suara-teks').textContent = simpanan.suara ? 'Suara: nyala' : 'Suara: mati';
  }

  /* ================= Rute ================= */
  function tampilLayar(nama) {
    $('memuat').hidden = true;
    $('beranda').hidden = nama !== 'beranda';
    $('pilih').hidden = nama !== 'pilih';
    $('main').hidden = nama !== 'main';
    document.body.classList.toggle('di-depan', nama === 'beranda');
    window.scrollTo(0, 0);
    // Halaman depan sepi; musik mulai di layar pilih tingkat dan berganti saat main.
    pakaiMusik(nama === 'beranda' ? null : nama);
  }

  function rute() {
    ['dlg-naik', 'dlg-level', 'dlg-selesai', 'dlg-menu', 'dlg-konfirmasi'].forEach(function (id) { if ($(id).open) tutupDialog($(id)); });
    var p = location.hash.replace(/^#\/?/, '').split('/');
    if (p[0] === 'lembar') bukaLembar(parseInt(p[1], 10));
    else if (p[0] === 'acak') bukaAcak(p[1], parseInt(p[2], 10), parseInt(p[3], 10));
    else if (p[0] === 'mulai' || p[0] === 'tingkat') {
      M = null;
      tampilLayar('pilih');
      var lv = parseInt(p[1], 10);
      if (p[0] === 'tingkat' && LEVEL[lv]) renderTingkat(lv); else renderMulai();
    } else {
      M = null;
      document.title = 'TTS Anak: teka-teki silang bergambar untuk anak';
      tampilLayar('beranda');
      renderDepan();
    }
  }

  /* ================= Pasang ================= */
  function pasang() {
    muat();
    bangunDepan();
    bangunPilihan();
    bangunPapanKetik();
    segarkanMenuSuara();
    segarkanTombolMusik();
    segarkanMenuHuruf();
    $('papan-ketik').addEventListener('click', function (e) {
      var b = e.target.closest('.tuts');
      if (!b || b.disabled) return;
      if (b.dataset.h === '⌫') hapus(); else ketik(b.dataset.h);
    });

    $('papan').addEventListener('click', function (e) {
      var b = e.target.closest('.kotak');
      if (!b || !M) return;
      var i = +b.dataset.i, c = M.sel[i];
      var arah = M.tts.kata[M.aktifKata].a;
      var k;
      if (i === M.aktifSel && c.m !== undefined && c.t !== undefined) k = arah === 'm' ? c.t : c.m;
      else k = c[arah] !== undefined ? c[arah] : (c.m !== undefined ? c.m : c.t);
      pilihKata(k, i);
    });
    function klikPetunjuk(e) {
      var b = e.target.closest('[data-k]');
      if (!b || !M) return;
      pilihKata(+b.dataset.k);
    }
    $('rel').addEventListener('click', klikPetunjuk);
    $('daftar').addEventListener('click', klikPetunjuk);

    $('btn-bantu').addEventListener('click', bantuHuruf);
    $('btn-dengar').addEventListener('click', function () {
      if (M) ucap(M.tts.kata[M.aktifKata].p, true);
    });

    $('btn-menu').addEventListener('click', function () { bukaDialog($('dlg-menu')); });
    $('menu-tutup').addEventListener('click', function () { tutupDialog($('dlg-menu')); });
    $('menu-suara').addEventListener('click', function () {
      simpanan.suara = !simpanan.suara;
      tulis();
      segarkanMenuSuara();
      if (simpanan.suara) bunyi('benar');
      else if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    });
    $('menu-musik').addEventListener('click', gantiMusik);
    $('pilih-musik').addEventListener('click', gantiMusik);
    ['click', 'touchend', 'keydown'].forEach(function (jenis) {
      document.addEventListener(jenis, bukaKunciSuara, true);
    });
    document.addEventListener('visibilitychange', segarkanMusik);
    $('menu-huruf').addEventListener('click', function () {
      simpanan.huruf = simpanan.huruf === 'abc' ? 'qwerty' : 'abc';
      tulis();
      bangunPapanKetik();
      segarkanMenuHuruf();
      if (M) segarkan();
    });
    $('menu-cetak').addEventListener('click', function () {
      tutupDialog($('dlg-menu'));
      siapkanCetak();
      setTimeout(function () { window.print(); }, 50);
    });
    $('menu-ulang').addEventListener('click', function () {
      tutupDialog($('dlg-menu'));
      konfirmasi('Kosongkan jawaban?', 'Semua huruf di lembar ini akan dihapus dan kamu mulai dari awal. Bintang dan levelmu tetap.', 'Kosongkan', function () {
        if (!M) return;
        delete simpanan.lembar[M.info.id];
        tulis();
        mulaiMain(M.tts, M.info);
      });
    });

    $('btn-hapus-semua').addEventListener('click', function () {
      konfirmasi('Hapus semua progres?', 'Semua bintang, level, dan jawaban di perangkat ini akan dihapus. Ini tidak bisa dibatalkan.', 'Hapus semua', function () {
        simpanan.lembar = {};
        simpanan.acak = [];
        simpanan.koleksi = {};
        simpanan.levelDirayakan = 1;
        tulis();
        rute();
      });
    });
    $('naik-tutup').addEventListener('click', function () { tutupDialog($('dlg-naik')); });
    $('level-tutup').addEventListener('click', function () { tutupDialog($('dlg-level')); });
    $('btn-semua-level').addEventListener('click', function () {
      bangunDaftarLevel();
      bukaDialog($('dlg-level'));
      // Dialog membuka di level yang sekarang, bukan di ujung daftar tempat tombol Tutup.
      var kini = document.querySelector('#level-daftar .kini');
      $('dlg-level').scrollTop = 0;
      if (kini) kini.scrollIntoView({ block: 'center' });
    });
    $('konfirmasi-ya').addEventListener('click', function () {
      tutupDialog($('dlg-konfirmasi'));
      if (aksiKonfirmasi) aksiKonfirmasi();
      aksiKonfirmasi = null;
    });
    $('konfirmasi-batal').addEventListener('click', function () {
      tutupDialog($('dlg-konfirmasi'));
      aksiKonfirmasi = null;
    });
    // Klik di luar kotak dialog menutupnya.
    ['dlg-menu', 'dlg-konfirmasi', 'dlg-selesai'].forEach(function (id) {
      $(id).addEventListener('click', function (e) { if (e.target === e.currentTarget) tutupDialog(e.currentTarget); });
    });

    // Keyboard fisik.
    document.addEventListener('keydown', function (e) {
      if (!M || $('main').hidden || e.ctrlKey || e.metaKey || e.altKey) return;
      if (document.querySelector('dialog[open]')) return;
      var k = e.key;
      if (/^[a-zA-Z]$/.test(k)) {
        var h = k.toUpperCase();
        e.preventDefault();
        ketik(h);
      } else if (k === 'Backspace' || k === 'Delete') {
        e.preventDefault();
        hapus();
      } else if (/^Arrow/.test(k)) {
        var t = e.target;
        if (t && t.closest && t.closest('.rel, .daftar, .pilihan')) return;
        e.preventDefault();
        geser(k);
      }
    });

    if ('speechSynthesis' in window) {
      cariSuara();
      window.speechSynthesis.addEventListener ? window.speechSynthesis.addEventListener('voiceschanged', cariSuara) : (window.speechSynthesis.onvoiceschanged = cariSuara);
    }
    if ('ResizeObserver' in window) new ResizeObserver(ukurPapan).observe($('papan-wadah'));
    else window.addEventListener('resize', ukurPapan);
    // iOS baru menampilkan :active kalau ada pendengar sentuh.
    document.addEventListener('touchstart', function () {}, { passive: true });
    // Cetak lewat menu browser (Ctrl+P) juga menghasilkan lembar kerja.
    window.addEventListener('beforeprint', function () {
      if (M && !$('main').hidden) siapkanCetak();
    });
    window.addEventListener('afterprint', function () { document.body.classList.remove('siap-cetak'); });
    window.addEventListener('hashchange', rute);
    rute();
  }

  function geser(tombol) {
    var c = M.sel[M.aktifSel];
    var d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[tombol];
    var arah = d[0] ? 'm' : 't';
    for (var n = 1; n <= Math.max(M.tts.kolom, M.tts.baris); n++) {
      var i = M.indeks[(c.x + d[0] * n) + ',' + (c.y + d[1] * n)];
      if (i === undefined) continue;
      var tujuan = M.sel[i];
      var k = tujuan[arah] !== undefined ? tujuan[arah] : (tujuan.m !== undefined ? tujuan.m : tujuan.t);
      pilihKata(k, i);
      return;
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', pasang);
  else pasang();
})();
