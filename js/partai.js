// ============================================================
//  PARTAI: membaca PGN, menghitung waktu pikir, mencari momen kritis,
//  dan memeriksa partai dengan Stockfish di dalam browser.
// ============================================================
const Partai = (() => {
  const ChessJs = typeof Chess !== 'undefined' ? Chess : null;
  const KONTROL = { '600+5': '10+5', '900+10': '15+10', '1800+20': '30+20', '2700+45': '45+45', '3600+30': '60+30', '5400+30': '90+30' };
  const kontrolDari = (awal, tambah) => KONTROL[`${awal}+${tambah}`] || 'Lainnya';

  /* ---------- membaca PGN ---------- */
  function bacaTajuk(pgn) {
    const o = {}; for (const m of pgn.matchAll(/^\s*\[(\w+)\s+"((?:[^"\\]|\\.)*)"\]/gm)) o[m[1]] = m[2].replace(/\\(.)/g, '$1');
    return o;
  }
  // Menghasilkan langkah garis utama beserta komentarnya. Varian di dalam kurung dilewati.
  function pecah(teks) {
    const out = []; let i = 0;
    while (i < teks.length) {
      const c = teks[i];
      if (c === '{') { const j = teks.indexOf('}', i); const isi = teks.slice(i + 1, j < 0 ? undefined : j); if (out.length) out[out.length - 1].komentar += ' ' + isi; i = j < 0 ? teks.length : j + 1; }
      else if (c === ';') { const j = teks.indexOf('\n', i); i = j < 0 ? teks.length : j + 1; }
      else if (c === '(') { let d = 0; for (; i < teks.length; i++) { if (teks[i] === '{') { const j = teks.indexOf('}', i); i = j < 0 ? teks.length : j; } else if (teks[i] === '(') d++; else if (teks[i] === ')' && --d === 0) { i++; break; } } }
      else if (/\s/.test(c)) i++;
      else {
        let j = i; while (j < teks.length && !/[\s{}()]/.test(teks[j])) j++;
        const tok = teks.slice(i, j).replace(/^\d+\.+/, ''); i = Math.max(j, i + 1);
        if (/^([KQRBN]?[a-h]?[1-8]?x?[a-h][1-8](=?[QRBN])?|O-O(-O)?|0-0(-0)?)[+#]?[!?]*$/.test(tok)) out.push({ san: tok.replace(/[!?]+$/, '').replace(/0/g, 'O'), komentar: '' });
      }
    }
    return out;
  }
  const detik = t => t.split(':').reduce((a, b) => a * 60 + Number(b), 0);

  function baca(pgn) {
    const tajuk = bacaTajuk(pgn), badan = pgn.replace(/^\s*\[\w+\s+"(?:[^"\\]|\\.)*"\]\s*$/gm, '');
    const papan = tajuk.FEN ? new ChessJs(tajuk.FEN) : new ChessJs();
    const langkah = [], awal = papan.fen();
    for (const p of pecah(badan)) {
      let m; try { m = papan.move(p.san); } catch { m = null; }
      if (!m) throw new Error(`Langkah ke-${Math.floor(langkah.length / 2) + 1} (${p.san}) tidak terbaca. Salin ulang PGN-nya secara utuh.`);
      const ev = p.komentar.match(/\[%eval\s+(#?-?[\d.]+)/), ck = p.komentar.match(/\[%clk\s+([\d:.]+)/), bs = p.komentar.match(/([\w+#=-]+) was best/);
      langkah.push({
        no: Math.floor(langkah.length / 2) + 1, sisi: m.color, san: m.san, dari: m.from, ke: m.to, uci: m.from + m.to + (m.promotion || ''), fen: m.after,
        nilai: ev ? (ev[1][0] === '#' ? { mat: Number(ev[1].slice(1)) } : { cp: Math.round(parseFloat(ev[1]) * 100) }) : null,
        jam: ck ? detik(ck[1]) : null, terbaik: bs ? bs[1] : null
      });
    }
    if (!langkah.length) throw new Error('Belum ada langkah di teks ini. Di Lichess buka partainya, pilih Bagikan & ekspor, lalu salin PGN.');
    if (papan.isCheckmate()) langkah[langkah.length - 1].nilai = { mat: 0, akhir: true };
    const tc = (tajuk.TimeControl || '').match(/^(\d+)\+(\d+)$/), tambah = tc ? Number(tc[2]) : 0;
    const jamAwal = tc ? Number(tc[1]) : null;
    langkah.forEach((l, i) => {
      const sebelum = i >= 2 ? langkah[i - 2].jam : jamAwal;
      l.pikir = l.jam === null || sebelum === null || sebelum === undefined ? null : Math.max(0, Math.round(sebelum - l.jam + (i >= 2 ? tambah : 0)));
    });
    return { tajuk, awal, langkah, jamAwal, tambah };
  }

  // Isian Log Partai dari tajuk PGN
  function isian(pgn, nama) {
    const g = baca(pgn), t = g.tajuk, n = (nama || '').trim().toLowerCase();
    const putih = (t.White || '').toLowerCase() === n, hitam = (t.Black || '').toLowerCase() === n;
    const warna = n && putih ? 'Putih' : n && hitam ? 'Hitam' : '';
    const pem = t.Result === '1-0' ? 'Putih' : t.Result === '0-1' ? 'Hitam' : t.Result === '1/2-1/2' ? 'Remis' : '';
    let tanggal = '';
    const utc = (t.UTCDate || '').replace(/\./g, '-');
    if (/^\d{4}-\d{2}-\d{2}$/.test(utc) && t.UTCTime) tanggal = Hitung.hariIni(new Date(`${utc}T${t.UTCTime}Z`));
    else if (/^\d{4}\.\d{2}\.\d{2}$/.test(t.Date || '')) tanggal = t.Date.replace(/\./g, '-');
    const elo = Number(warna === 'Putih' ? t.BlackElo : warna === 'Hitam' ? t.WhiteElo : NaN);
    return {
      tanggal, warna, kontrol: g.jamAwal !== null ? kontrolDari(g.jamAwal, g.tambah) : '', lawan: Number.isFinite(elo) && elo > 0 ? elo : null,
      hasil: !pem || !warna ? '' : pem === 'Remis' ? 'Remis' : pem === warna ? 'Menang' : 'Kalah',
      pembukaan: (t.Opening || '').split(':')[0].replace(/^\?$/, ''), tempat: /lichess|chess\.com/i.test(t.Site || '') ? 'Online' : '',
      tautan: /^https?:\/\//.test(t.Site || '') ? t.Site : '', putih: t.White || 'Putih', hitam: t.Black || 'Hitam'
    };
  }

  /* ---------- menilai langkah ---------- */
  // Peluang menang Putih dalam persen, rumus yang dipakai Lichess
  const peluang = n => !n ? null : 'mat' in n ? (n.akhir ? null : n.mat > 0 ? 100 : 0) : 50 + 50 * (2 / (1 + Math.exp(-0.00368208 * Math.max(-1000, Math.min(1000, n.cp)))) - 1);
  // Nilai posisi dari sudut pandang Anda
  const tulisNilai = (n, sisi) => { if (!n) return ''; const a = sisi === 'b' ? -1 : 1; if ('mat' in n) return n.akhir ? 'Skakmat.' : n.mat * a > 0 ? `Anda mengancam mat dalam ${Math.abs(n.mat)}.` : `Lawan mengancam mat dalam ${Math.abs(n.mat)}.`; const c = n.cp * a; return `Nilai ${c > 0 ? '+' : c < 0 ? '−' : ''}${(Math.abs(c) / 100).toFixed(1).replace('.', ',')} untuk Anda.`; };

  // nilai[i] = penilaian posisi setelah langkah ke-i. mesin (opsional) = hasil Stockfish di browser
  function ulas(g, warna, mesin) {
    const sisi = warna === 'Hitam' ? 'b' : 'w';
    const P = g.langkah.map((l, i) => {
      const n = mesin?.nilai?.[i] || l.nilai;
      if (n && n.akhir) return l.sisi === 'w' ? 100 : 0;
      return peluang(n);
    });
    const saya = [];
    g.langkah.forEach((l, i) => {
      if (l.sisi !== sisi) return;
      const sebelum = i === 0 ? 50 : P[i - 1], sesudah = P[i];
      const turun = sebelum === null || sesudah === null ? null : (sisi === 'w' ? sebelum - sesudah : sesudah - sebelum);
      saya.push({ i, ...l, turun, terbaik: mesin?.terbaik?.[i] || l.terbaik, jenis: turun === null ? '' : turun >= 30 ? 'Blunder' : turun >= 20 ? 'Kesalahan' : turun >= 10 ? 'Kurang tepat' : '' });
    });
    const adaNilai = P.filter(x => x !== null).length > g.langkah.length * 0.6;
    const berjam = saya.filter(l => l.pikir !== null), setelahBuka = berjam.filter(l => l.no > 6);
    return {
      sisi, P, saya, adaNilai,
      momen: adaNilai ? saya.filter(l => l.turun >= 10).sort((a, b) => b.turun - a.turun).slice(0, 4).sort((a, b) => a.i - b.i) : [],
      kilat: setelahBuka.filter(l => l.pikir <= 4).length, berjam: setelahBuka.length,
      buruKesalahan: saya.filter(l => l.turun >= 20 && l.pikir !== null && l.pikir < 10).length, kesalahan: saya.filter(l => l.turun >= 20).length,
      terlama: setelahBuka.length ? setelahBuka.reduce((a, b) => b.pikir > a.pikir ? b : a) : null,
      sisaJam: berjam.length ? berjam[berjam.length - 1].jam : null
    };
  }

  /* ---------- Stockfish di browser ---------- */
  let pekerja = null;
  function mesin() {
    if (pekerja) return pekerja;
    const w = new Worker('vendor/stockfish.js');
    const p = { w, dengar: null };
    w.onmessage = e => p.dengar && p.dengar(String(e.data));
    return pekerja = p;
  }
  const tunggu = (p, perintah, selesai, batas = 20000) => new Promise((ok, gagal) => {
    const baris = [], t = setTimeout(() => { p.dengar = null; gagal(new Error('Mesin tidak merespons.')); }, batas);
    p.w.onerror = () => { clearTimeout(t); gagal(new Error('Mesin gagal dimuat.')); };
    p.dengar = b => { baris.push(b); if (selesai(b)) { clearTimeout(t); p.dengar = null; ok(baris); } };
    perintah.forEach(x => p.w.postMessage(x));
  });
  async function periksa(g, { dalam = 16, kemajuan = () => {}, batal = () => false } = {}) {
    const p = mesin(); await tunggu(p, ['uci'], b => b.includes('uciok')); await tunggu(p, ['ucinewgame', 'isready'], b => b.includes('readyok'));
    const posisi = [g.awal, ...g.langkah.map(l => l.fen)], nilai = [], terbaik = [];
    for (let i = 0; i < posisi.length; i++) {
      if (batal()) { return null; }
      const c = new ChessJs(posisi[i]);
      if (c.isGameOver()) { nilai.push(c.isCheckmate() ? { mat: 0, akhir: true } : { cp: 0 }); terbaik.push(null); kemajuan((i + 1) / posisi.length); continue; }
      const b = await tunggu(p, ['position fen ' + posisi[i], `go depth ${dalam} movetime 1000`], x => x.startsWith('bestmove'));
      const info = b.filter(x => / score (cp|mate) /.test(x) && !/bound/.test(x)).pop() || '', m = info.match(/score (cp|mate) (-?\d+)/), tanda = c.turn() === 'w' ? 1 : -1;
      nilai.push(!m ? null : m[1] === 'cp' ? { cp: tanda * Number(m[2]) } : { mat: tanda * Number(m[2]) });
      const bm = b[b.length - 1].split(' ')[1]; let san = null; try { san = c.move({ from: bm.slice(0, 2), to: bm.slice(2, 4), promotion: bm[4] })?.san || null; } catch {}
      terbaik.push(san); kemajuan((i + 1) / posisi.length);
    }
    return { nilai: nilai.slice(1), terbaik: terbaik.slice(0, -1), dalam }; // terbaik[i] = langkah terbaik di posisi sebelum langkah ke-i
  }

  return { baca, isian, ulas, periksa, tulisNilai, kontrolDari, pecah };
})();
