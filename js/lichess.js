// ============================================================
//  LICHESS: mengambil jumlah partai, rating, dan PGN dari akun publik.
//  Tidak butuh kata sandi atau token. Hanya berjalan saat tombolnya ditekan.
// ============================================================
const Lichess = (() => {
  const PUSAT = 'https://lichess.org';
  async function minta(jalur, terima) {
    let r;
    try { r = await fetch(PUSAT + jalur, { headers: { Accept: terima } }); }
    catch { throw new Error('Lichess tidak bisa dihubungi. Periksa internet, atau isi angkanya sendiri.'); }
    if (r.status === 404) throw new Error('Nama pengguna itu tidak ada di Lichess. Periksa di Data & cadangan.');
    if (r.status === 429) throw new Error('Lichess membatasi permintaan. Tunggu satu menit, lalu coba lagi.');
    if (!r.ok) throw new Error(`Lichess menjawab dengan kode ${r.status}. Coba lagi nanti.`);
    return r;
  }
  const ms = t => { const [y, m, d] = t.split('-').map(Number); return new Date(y, m - 1, d).getTime(); };

  async function partai(nama, dari, sampai, jenis, denganPgn) {
    const q = new URLSearchParams({ since: ms(dari), until: ms(Hitung.geser(sampai, 1)) - 1, perfType: jenis, max: 300, moves: denganPgn, pgnInJson: denganPgn, clocks: denganPgn, evals: denganPgn, opening: denganPgn });
    const teks = await (await minta(`/api/games/user/${encodeURIComponent(nama)}?${q}`, 'application/x-ndjson')).text();
    return teks.split('\n').filter(Boolean).map(b => JSON.parse(b)).filter(g => g.variant === 'standard' || !denganPgn);
  }
  // Angka untuk check-in satu minggu
  async function minggu(nama, dari, sampai, patokan) {
    const g = await partai(nama, dari, sampai, 'ultraBullet,bullet,blitz', false);
    const u = await (await minta(`/api/user/${encodeURIComponent(nama)}`, 'application/json')).json();
    const p = u.perfs?.[/klasik/i.test(patokan) ? 'classical' : 'rapid'];
    return { bullet: g.filter(x => /bullet/i.test(x.speed)).length, blitz: g.filter(x => x.speed === 'blitz').length, rating: p?.games ? p.rating : null, sementara: !!p?.prov };
  }
  // Partai rapid dan klasik yang belum ada di Log Partai
  async function partaiBaru(nama, dari, sampai, log) {
    const g = await partai(nama, dari, sampai, 'rapid,classical', true);
    const punya = new Set(log.flatMap(p => [p.id, (p.tautan || '').match(/lichess\.org\/(?:game\/)?(\w{8})/)?.[1]]));
    return g.filter(x => !punya.has(x.id) && x.pgn && x.status !== 'aborted' && x.status !== 'started' && x.status !== 'noStart').map(x => ({ id: x.id, pgn: x.pgn }));
  }
  return { minggu, partaiBaru };
})();
