// ============================================================
//  LICHESS: membaca data publik akun lewat API resmi (https://lichess.org/api).
//  Tanpa kata sandi, tanpa token, dan tidak bisa mengubah apa pun di akun Anda.
//  Lichess meminta satu permintaan pada satu waktu, jadi semuanya berurutan.
// ============================================================
const Lichess = (() => {
  const PUSAT = 'https://lichess.org';
  async function minta(jalur, terima = 'application/json') {
    let r;
    try { r = await fetch(PUSAT + jalur, { headers: { Accept: terima } }); }
    catch { throw new Error('Lichess tidak bisa dihubungi. Periksa internet, atau isi angkanya sendiri.'); }
    if (r.status === 404) throw new Error('Nama pengguna itu tidak ada di Lichess.');
    if (r.status === 429) throw new Error('Lichess membatasi permintaan. Tunggu satu menit, lalu coba lagi.');
    if (!r.ok) throw new Error(`Lichess menjawab dengan kode ${r.status}. Coba lagi nanti.`);
    return r;
  }
  const ms = t => { const [y, m, d] = t.split('-').map(Number); return new Date(y, m - 1, d).getTime(); };
  const batal = g => ['aborted', 'noStart', 'created', 'started'].includes(g.status);

  async function partai(nama, sejak, jenis, pgn) {
    const q = new URLSearchParams({ since: ms(sejak), perfType: jenis, moves: pgn, pgnInJson: pgn, clocks: pgn, evals: pgn, opening: pgn });
    const teks = await (await minta(`/api/games/user/${encodeURIComponent(nama)}?${q}`, 'application/x-ndjson')).text();
    return teks.split('\n').filter(Boolean).map(b => JSON.parse(b)).filter(g => !batal(g));
  }

  // Nama asli dan rating akun
  async function akun(nama) {
    const u = await (await minta(`/api/user/${encodeURIComponent(nama)}`)).json(), p = k => { const x = u.perfs?.[k]; return x && x.games ? { rating: x.rating, partai: x.games, sementara: !!x.prov } : null; };
    if (u.disabled) throw new Error('Akun Lichess itu sudah ditutup.');
    return { nama: u.username, rating: { rapid: p('rapid'), classical: p('classical'), blitz: p('blitz'), bullet: p('bullet'), puzzle: p('puzzle') } };
  }
  // Jumlah bullet dan blitz per tanggal sejak tanggal tertentu
  async function kilat(nama, sejak) {
    const hari = {};
    for (const g of await partai(nama, sejak, 'ultraBullet,bullet,blitz', false)) { const t = Hitung.hariIni(new Date(g.createdAt)), h = hari[t] = hari[t] || { bullet: 0, blitz: 0 }; g.speed === 'blitz' ? h.blitz++ : h.bullet++; }
    return hari;
  }
  // Partai rapid dan klasik lengkap dengan PGN, plus rating sebelum partai dan perubahannya (hanya partai rated)
  const serius = async (nama, sejak) => (await partai(nama, sejak, 'rapid,classical', true)).filter(g => g.pgn).map(g => {
    const sisi = (g.players?.white?.user?.name || '').toLowerCase() === nama.toLowerCase() ? 'white' : 'black', saya = g.players?.[sisi], lawan = g.players?.[sisi === 'white' ? 'black' : 'white'];
    const rating = g.rated && g.variant === 'standard' && Number.isFinite(saya?.rating) && Number.isFinite(saya?.ratingDiff)
      ? { t: g.lastMoveAt || g.createdAt, jenis: g.speed, sebelum: saya.rating, selisih: saya.ratingDiff, sementara: !!saya.provisional, lawan: lawan?.user?.name || 'Anonim', ratingLawan: lawan?.rating ?? null, hasil: !g.winner ? 'Remis' : g.winner === sisi ? 'Menang' : 'Kalah' } : null;
    return { id: g.id, pgn: g.pgn, rating };
  });
  // Puzzle dan latihan per hari. Lichess memakai hari UTC dan hanya menyediakan sekitar satu minggu terakhir.
  async function aktivitas(nama) {
    const out = {};
    for (const a of await (await minta(`/api/user/${encodeURIComponent(nama)}/activity`)).json()) {
      const t = new Date(a.interval.start).toISOString().slice(0, 10), sk = a.puzzles?.score, o = {};
      if (sk) o.puzzle = { benar: sk.win + (sk.draw || 0), salah: sk.loss, rating: sk.rp?.after ?? null };
      if (a.practice?.length) o.latihan = a.practice.map(x => ({ nama: x.name, posisi: x.nbPositions }));
      if (o.puzzle || o.latihan) out[t] = o;
    }
    return out;
  }
  // Daftar pemain FIDE yang disimpan Lichess
  const cariFide = async nama => (await (await minta(`/api/fide/player?q=${encodeURIComponent(nama)}`)).json()).slice(0, 12);

  return { akun, kilat, serius, aktivitas, cariFide };
})();
