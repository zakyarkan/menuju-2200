// ============================================================
//  RUMUS. Semua angka di aplikasi dihitung di sini.
//  Tidak ada yang menyentuh layar, jadi file ini bisa diuji sendiri.
//  Tanggal disimpan sebagai teks "2026-12-31" supaya tidak bergeser karena zona waktu.
// ============================================================
const Hitung = (() => {
  const R = typeof RENCANA !== 'undefined' ? RENCANA : require('./data-rencana.js').RENCANA;

  /* ---------- tanggal ---------- */
  const keHari = t => { const [y, m, d] = t.split('-').map(Number); return Math.round(Date.UTC(y, m - 1, d) / 864e5); };
  const keTgl = n => new Date(n * 864e5).toISOString().slice(0, 10);
  const geser = (t, n) => keTgl(keHari(t) + n);
  const wd = t => ((keHari(t) + 3) % 7 + 7) % 7 + 1; // Senin = 1 ... Minggu = 7
  const hariIni = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const HARI = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'];
  const BULAN = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
  const BLN = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agt', 'Sep', 'Okt', 'Nov', 'Des'];
  const namaHari = t => HARI[wd(t) - 1];
  const tglPanjang = t => { const [y, m, d] = t.split('-').map(Number); return `${d} ${BULAN[m - 1]} ${y}`; };
  const tglPendek = (t, tahun = true) => { const [y, m, d] = t.split('-').map(Number); return `${d} ${BLN[m - 1]}${tahun ? ' ' + y : ''}`; };

  /* ---------- keadaan awal ---------- */
  const kosong = () => ({
    v: 1,
    atur: { awal: null, target: R.bawaan.target, mulai: R.bawaan.mulai, patokan: R.bawaan.patokan, porsi: R.bawaan.porsi, lichess: '', otomatis: true, tema: 'ikut' },
    hari: {}, log: [], cek: {}, rencana: {}, materi: {},
    fide: { kalk: { ...R.fide.contoh }, langkah: {} },
    godaan: [],
    waktu: {}, // kapan tiap butir terakhir diubah, dipakai gabung.js
    lichess: { sejak: null, terakhir: null, rating: null, riwayat: null, kilat: {}, aktif: {} } // salinan data publik akun Lichess
  });

  /* ---------- minggu dan hari ---------- */
  const jangkar = s => geser(s.atur.mulai, -(wd(s.atur.mulai) - 1)); // Senin di minggu pertama
  const mulaiMinggu = (s, w) => w === 1 ? s.atur.mulai : geser(jangkar(s), 7 * (w - 1));
  const akhirMinggu = (s, w) => geser(jangkar(s), 7 * w - 1);
  const mingguKe = (s, t) => Math.min(26, Math.max(1, Math.floor((keHari(t) - keHari(jangkar(s))) / 7) + 1));
  const tglHari = (s, n) => geser(s.atur.mulai, n - 1);
  const nomorHari = (s, t) => { const n = keHari(t) - keHari(s.atur.mulai) + 1; return n >= 1 && n <= R.hari.length ? n : null; };
  const hariMinggu = w => R.hari.filter(h => h.minggu === w);

  const materi = (s, w) => ({ ...R.minggu[w - 1], ...(s.materi[w] || {}) });
  function tugas(s, n) {
    const h = R.hari[n - 1], m = materi(s, h.minggu);
    if (!h.pembukaan) return h.tugas;
    return h.pembukaan === 'penuh'
      ? `1) 25 menit pembukaan: ${m.topik}.\n2) Kuasai, lalu tulis rencananya dalam 3 kalimat: ${m.dikuasai}.\n3) Main 1 partai rapid 15+10, isi Log Partai.`
      : `1) 30 menit pembukaan: ${m.topik}.\n2) Target: ${m.dikuasai}.`;
  }
  function tautan(s, n) {
    const h = R.hari[n - 1], m = materi(s, h.minggu);
    return h.tautan.map(t => t.materi ? { judul: t.judul, url: m.tautan } : t).filter(t => t.url);
  }

  const targetPartai = w => hariMinggu(w).reduce((a, h) => a + h.partai, 0);
  const menitRencana = w => hariMinggu(w).reduce((a, h) => a + h.menit, 0);
  const menitSelesai = (s, w) => hariMinggu(w).reduce((a, h) => a + (s.hari[h.n]?.ok ? h.menit : 0), 0);
  const ada = x => x !== null && x !== undefined && x !== '';

  const targetRating = (s, w) => ada(s.atur.awal) ? Math.round(s.atur.awal + (s.atur.target - s.atur.awal) * Math.max(0, w - 2) / 24) : null;
  const partaiMinggu = (s, w) => s.log.filter(p => p.tanggal >= mulaiMinggu(s, w) && p.tanggal <= akhirMinggu(s, w));

  // Kuota blitz ikut aturan di Cara Pakai: minggu setelah kebablasan, kuotanya nol.
  function kuotaBlitz(s, w) {
    if (w > 1) { const st = checkin(s, w - 1).status; if (st === 'Bullet lagi' || st === 'Blitz lewat kuota') return 0; }
    return R.minggu[w - 1].kuotaBlitz;
  }

  const simpanan = { kunci: null, cek: {} };
  function checkin(s, w) {
    // hasil per minggu diingat selama data tidak berubah (kuotaBlitz menelusuri minggu sebelumnya)
    if (simpanan.kunci !== s.__rev || s.__rev === undefined) { simpanan.kunci = s.__rev; simpanan.cek = {}; }
    if (s.__rev !== undefined && simpanan.cek[w]) return simpanan.cek[w];
    const c = s.cek[w] || {}, partai = partaiMinggu(s, w);
    const o = {
      minggu: w, mulai: mulaiMinggu(s, w), jam: menitSelesai(s, w) / 60, jamRencana: menitRencana(w) / 60, jamMinimal: s.atur.porsi * menitRencana(w) / 60,
      bullet: ada(c.bullet) ? c.bullet : null, blitz: ada(c.blitz) ? c.blitz : null, rating: ada(c.rating) ? c.rating : null, catatan: c.catatan || '',
      kuotaBlitz: kuotaBlitz(s, w), targetPartai: targetPartai(w), partai: partai.length, dianalisis: partai.filter(p => p.dianalisis === 'Ya').length,
      targetRating: targetRating(s, w)
    };
    o.selisih = o.rating === null || o.targetRating === null ? null : o.rating - o.targetRating;
    o.status = o.bullet === null || o.blitz === null ? ''
      : o.bullet > 0 ? 'Bullet lagi'
      : o.blitz > o.kuotaBlitz ? 'Blitz lewat kuota'
      : o.jam < o.jamMinimal ? 'Jam kurang'
      : o.partai < o.targetPartai ? 'Partai kurang'
      : o.dianalisis < o.partai ? 'Belum dianalisis' : 'Lolos';
    if (s.__rev !== undefined) simpanan.cek[w] = o;
    return o;
  }
  const semuaCheckin = s => R.minggu.map(m => checkin(s, m.minggu));

  function skor(s) {
    const c = semuaCheckin(s), n = s.log.length;
    const rat = c.filter(x => x.rating !== null);
    return {
      partai: n,
      dianalisis: n ? s.log.filter(p => p.dianalisis === 'Ya').length / n : null,
      bersih: s.log.filter(p => p.hasil === 'Menang').length - s.log.filter(p => p.hasil === 'Kalah').length,
      bersihPerlu: ada(s.atur.awal) ? Math.max(0, Math.ceil((s.atur.target - s.atur.awal) / 6)) : null,
      tanpaBullet: c.filter(x => x.bullet === 0).length,
      lolos: c.filter(x => x.status === 'Lolos').length,
      ratingAkhir: rat.length ? rat[rat.length - 1].rating : null
    };
  }
  function titikEvaluasi(s) {
    return R.titikEvaluasi.map(t => {
      const batas = akhirMinggu(s, t.minggu), c = checkin(s, t.minggu);
      let target = 0; for (let w = 1; w <= t.minggu; w++) target += targetPartai(w);
      return { ...t, batas, targetPartai: target, partai: s.log.filter(p => p.tanggal <= batas).length, targetRating: c.targetRating, rating: c.rating };
    });
  }
  const penyebab = s => R.penyebab.map(p => ({ ...p, jumlah: s.log.filter(l => l.penyebab === p.nama).length }));

  /* ---------- data dari Lichess ---------- */
  // Jumlah bullet dan blitz satu minggu menurut Lichess. null kalau minggunya belum terbaca.
  function lichessMinggu(s, w) {
    const a = mulaiMinggu(s, w), b = akhirMinggu(s, w), l = s.lichess;
    if (!l.terakhir || !l.sejak || l.sejak > a || hariIni(new Date(l.terakhir)) < a) return null;
    const o = { bullet: 0, blitz: 0 };
    for (const [t, k] of Object.entries(l.kilat)) if (t >= a && t <= b) { o.bullet += k.bullet; o.blitz += k.blitz; }
    return o;
  }
  // Lichess mencatat lebih banyak daripada yang Anda isi sendiri
  function selisihLichess(s, w) {
    const l = lichessMinggu(s, w), c = s.cek[w] || {};
    return l && c.asal !== 'lichess' && (ada(c.bullet) || ada(c.blitz)) && (l.bullet > (c.bullet || 0) || l.blitz > (c.blitz || 0)) ? l : null;
  }
  // Isi kolom check-in dari Lichess. Angka yang Anda ketik sendiri tidak ditimpa, kecuali paksa.
  function isiDariLichess(s, w, paksa) {
    const l = lichessMinggu(s, w), c = s.cek[w] || {}; if (!l) return false;
    if (paksa || c.asal === 'lichess' || (!ada(c.bullet) && !ada(c.blitz))) { s.cek[w] = { ...c, ...l, asal: 'lichess' }; return true; }
    return false;
  }
  const ratingPatokan = s => s.lichess.rating?.rapid || null; // patokannya selalu rapid: rencana di Lichess paling lama 15+10
  // Rating dari partai ke partai, urut waktu. jenis: 'rapid' atau 'classical'
  const riwayatRating = (s, jenis) => Object.entries(s.lichess.riwayat || {}).filter(([, r]) => r.jenis === jenis).map(([id, r]) => ({ id, ...r, sesudah: r.sebelum + r.selisih })).sort((a, b) => a.t - b.t);
  // Hari dengan bullet, atau blitz padahal kuota minggu itu nol
  const kebablasan = (s, t) => { const k = s.lichess.kilat[t]; return !!k && t >= s.atur.mulai && (k.bullet > 0 || (k.blitz > 0 && kuotaBlitz(s, mingguKe(s, t)) === 0)); };
  // Berapa hari sejak terakhir kebablasan (atau sejak rencana mulai)
  function hariBersih(s, t) {
    if (!s.lichess.terakhir || t < s.atur.mulai) return null;
    const x = Object.keys(s.lichess.kilat).filter(d => d <= t && kebablasan(s, d)).sort().pop();
    return x ? keHari(t) - keHari(x) : keHari(t) - keHari(s.atur.mulai) + 1;
  }

  /* ---------- kalkulator FIDE ---------- */
  function normsinv(p) { // Acklam, galat relatif < 1,2e-9
    if (p <= 0 || p >= 1) return NaN;
    const a = [-39.69683028665376, 220.9460984245205, -275.9285104469687, 138.357751867269, -30.66479806614716, 2.506628277459239],
      b = [-54.47609879822406, 161.5858368580409, -155.6989798598866, 66.80131188771972, -13.28068155288572],
      c = [-0.007784894002430293, -0.3223964580411365, -2.400758277161838, -2.549732539343734, 4.374664141464968, 2.938163982698783],
      d = [0.007784695709041462, 0.3224671290700398, 2.445134137142996, 3.754408661907416];
    if (p < 0.02425) { const q = Math.sqrt(-2 * Math.log(p)); return (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1); }
    if (p > 0.97575) return -normsinv(1 - p);
    const q = p - 0.5, r = q * q;
    return (((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * q / (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1);
  }
  function kalkulatorFide({ partai, rata, skor }) {
    const mentah = Math.round((partai * rata + 2 * 1800) / (partai + 2) + normsinv((skor + 1) / (partai + 2)) * 282.84);
    const hasil = skor > partai ? 'Skor melebihi jumlah partai'
      : skor === 0 ? 'Skor nol di event pertama tidak dihitung'
      : partai < 5 ? 'Belum cukup, minimal 5 partai'
      : mentah < 1400 ? 'Di bawah 1400, belum terbit'
      : Math.min(2200, mentah);
    return { hasil, mentah: Number.isFinite(mentah) ? mentah : null };
  }
  const langkahFide = s => R.fide.langkah.map((l, i) => ({ ...l, batas: akhirMinggu(s, l.minggu), ok: !!s.fide.langkah[i]?.ok, catatan: s.fide.langkah[i]?.catatan || '' }));

  /* ---------- rapikan data yang dipulihkan ---------- */
  function rapikan(x) {
    if (!x || typeof x !== 'object' || !x.atur || !Array.isArray(x.log)) throw new Error('Ini bukan data cadangan Menuju 2200.');
    const k = kosong();
    const s = { ...k, ...x, atur: { ...k.atur, ...x.atur }, fide: { kalk: { ...k.fide.kalk, ...(x.fide?.kalk || {}) }, langkah: x.fide?.langkah || {} } };
    for (const key of ['hari', 'cek', 'rencana', 'materi', 'waktu']) if (!s[key] || typeof s[key] !== 'object') s[key] = {};
    if (!Array.isArray(s.godaan)) s.godaan = [];
    s.lichess = { ...k.lichess, ...(x.lichess && typeof x.lichess === 'object' ? x.lichess : {}) };
    if (!/^\d{4}-\d{2}-\d{2}$/.test(s.atur.mulai)) s.atur.mulai = k.atur.mulai;
    s.log = s.log.filter(p => p && /^\d{4}-\d{2}-\d{2}$/.test(p.tanggal)).map((p, i) => ({ id: p.id || 'p' + i + p.tanggal, ...p }));
    const web = u => /^https?:\/\//i.test(u || '') ? u : '';
    s.log.forEach(p => { p.tautan = web(p.tautan); });
    for (const m of Object.values(s.materi)) if (m && 'tautan' in m) m.tautan = web(m.tautan);
    delete s.__rev;
    return s;
  }

  return { keHari, geser, wd, hariIni, namaHari, tglPanjang, tglPendek, HARI, kosong, jangkar, mulaiMinggu, akhirMinggu, mingguKe, tglHari, nomorHari, hariMinggu, materi, tugas, tautan, targetPartai, menitRencana, menitSelesai, targetRating, partaiMinggu, kuotaBlitz, checkin, semuaCheckin, skor, titikEvaluasi, penyebab, normsinv, kalkulatorFide, langkahFide, rapikan, ada, lichessMinggu, selisihLichess, isiDariLichess, ratingPatokan, riwayatRating, kebablasan, hariBersih };
})();
if (typeof module !== 'undefined') module.exports = { Hitung };
