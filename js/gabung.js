// ============================================================
//  GABUNG: memecah catatan menjadi butir kecil supaya dua perangkat bisa digabung.
//  Tiap butir (satu hari, satu partai, satu angka check-in) punya waktu ubah sendiri.
//  Kalau butir yang sama diubah di dua perangkat, yang terakhir diubah yang dipakai.
//  File ini tidak menyentuh layar atau internet, jadi bisa diuji sendiri.
// ============================================================
const Gabung = (() => {
  const H = typeof Hitung !== 'undefined' ? Hitung : require('./hitung.js').Hitung;
  const awal = H.kosong(), J = JSON.stringify, ada = H.ada;
  const ATUR = ['awal', 'target', 'mulai', 'patokan', 'porsi', 'lichess', 'otomatis']; // tema tidak ikut: tiap perangkat boleh beda
  const bersih = o => { const b = {}; for (const [k, v] of Object.entries(o)) if (ada(v) && v !== false && !(Array.isArray(v) && !v.length)) b[k] = v; return b; };
  const isi = o => Object.keys(o).length > 0;

  // catatan -> { kunci: nilai }. Nilai bawaan tidak ditulis.
  function pecah(s) {
    const o = {};
    for (const k of ATUR) if (J(s.atur[k]) !== J(awal.atur[k])) o['atur.' + k] = s.atur[k] ?? null;
    for (const [n, d] of Object.entries(s.hari)) { const b = bersih(d); if (isi(b)) o['hari.' + n] = b; }
    for (const [w, c] of Object.entries(s.cek)) {
      if (ada(c.bullet) || ada(c.blitz)) o[`cek.${w}.angka`] = { bullet: c.bullet ?? null, blitz: c.blitz ?? null, ...(c.asal ? { asal: c.asal } : {}) };
      if (ada(c.rating)) o[`cek.${w}.rating`] = { rating: c.rating, ...(c.asalRating ? { asalRating: c.asalRating } : {}) };
      if (c.catatan) o[`cek.${w}.catatan`] = c.catatan;
    }
    for (const [w, v] of Object.entries(s.rencana)) if (v) o['rencana.' + w] = true;
    for (const [w, m] of Object.entries(s.materi)) if (m && isi(m)) o['materi.' + w] = m;
    if (J(s.fide.kalk) !== J(awal.fide.kalk)) o['fide.kalk'] = s.fide.kalk;
    for (const [i, l] of Object.entries(s.fide.langkah)) { const b = bersih(l); if (isi(b)) o['fide.langkah.' + i] = b; }
    for (const g of s.godaan) o['godaan.' + g.t] = g;
    for (const id of s.lichess.abaikan || []) o['abaikan.' + id] = true;
    for (const p of s.log) o['partai.' + p.id] = p;
    return o;
  }

  // Potret berupa teks, bukan rujukan ke objeknya. Kalau tidak, objek yang diubah di tempat tampak tidak berubah.
  const potret = s => { const o = pecah(s); for (const k of Object.keys(o)) o[k] = J(o[k]); return o; };

  // Menerapkan satu butir dari perangkat lain. v === null berarti dihapus.
  function pasang(s, kunci, v) {
    if (/(^|\.)(__proto__|constructor|prototype)(\.|$)/.test(kunci)) return;
    const i = kunci.indexOf('.'), jenis = kunci.slice(0, i), sisa = kunci.slice(i + 1), hapus = v === null || v === undefined;
    if (jenis === 'atur') { if (ATUR.includes(sisa)) s.atur[sisa] = hapus ? awal.atur[sisa] : v; }
    else if (jenis === 'hari' || jenis === 'rencana' || jenis === 'materi') { if (hapus) delete s[jenis][sisa]; else s[jenis][sisa] = v; }
    else if (jenis === 'cek') {
      const [w, apa] = sisa.split('.'), c = { ...(s.cek[w] || {}) };
      if (apa === 'angka') { delete c.bullet; delete c.blitz; delete c.asal; if (!hapus) Object.assign(c, bersih2(v)); }
      else if (apa === 'rating') { delete c.rating; delete c.asalRating; if (!hapus) Object.assign(c, v); }
      else if (apa === 'catatan') { delete c.catatan; if (!hapus) c.catatan = v; }
      if (isi(c)) s.cek[w] = c; else delete s.cek[w];
    }
    else if (kunci === 'fide.kalk') s.fide.kalk = hapus ? { ...awal.fide.kalk } : v;
    else if (jenis === 'fide') { const n = sisa.split('.')[1]; if (hapus) delete s.fide.langkah[n]; else s.fide.langkah[n] = v; }
    else if (jenis === 'godaan') { const n = s.godaan.findIndex(g => g.t === sisa); if (hapus) { if (n >= 0) s.godaan.splice(n, 1); } else if (n >= 0) s.godaan[n] = v; else { s.godaan.push(v); s.godaan.sort((a, b) => a.t.localeCompare(b.t)); } }
    else if (jenis === 'abaikan') { const l = new Set(s.lichess.abaikan || []); hapus ? l.delete(sisa) : l.add(sisa); s.lichess.abaikan = [...l]; }
    else if (jenis === 'partai') {
      const n = s.log.findIndex(p => p.id === sisa);
      if (hapus) { if (n >= 0) s.log.splice(n, 1); }
      else if (n >= 0) { const p = s.log[n]; for (const k of Object.keys(p)) delete p[k]; Object.assign(p, v); } // objek yang sama, supaya halaman yang sedang terbuka tetap benar
      else s.log.push(v);
    }
  }
  const bersih2 = v => { const o = { ...v }; for (const k of Object.keys(o)) if (o[k] === null) delete o[k]; return o; };

  // Memberi waktu pada butir yang berubah sejak potret "lama", lalu mengembalikan potret baru. otomatis = hasil hitungan aplikasi, bukan ketikan Anda, jadi tidak boleh menang atas ketikan.
  function catat(s, lama, otomatis, kini = Date.now()) {
    const baru = potret(s); s.waktu = s.waktu || {};
    for (const k of new Set([...Object.keys(lama), ...Object.keys(baru)])) if (lama[k] !== baru[k]) s.waktu[k] = otomatis ? (s.waktu[k] || 1) : Math.max(kini, (s.waktu[k] || 0) + 1);
    return baru;
  }

  // Butir dari server: { kunci: { t, v } }. Mengembalikan jumlah butir yang benar-benar mengubah catatan di sini.
  function terima(s, jauh) {
    let n = 0; const di = pecah(s); s.waktu = s.waktu || {};
    for (const [k, r] of Object.entries(jauh)) {
      const t = s.waktu[k] || 0; if (r.t < t) continue;
      let v = null; try { v = r.v === null || r.v === undefined ? null : JSON.parse(r.v); } catch { continue; }
      if (J(di[k] ?? null) !== J(v)) { pasang(s, k, v); n++; }
      s.waktu[k] = r.t;
    }
    return n;
  }
  // Butir di sini yang lebih baru daripada yang diketahui server
  const kotor = (s, tahu) => Object.keys(s.waktu || {}).filter(k => s.waktu[k] > (tahu[k] || 0));
  const bungkus = (s, kunci) => { const di = pecah(s), o = {}; for (const k of kunci) o[k] = { t: s.waktu[k], v: di[k] === undefined ? null : J(di[k]) }; return o; };

  return { pecah, potret, pasang, catat, terima, kotor, bungkus };
})();
if (typeof module !== 'undefined') module.exports = { Gabung };
