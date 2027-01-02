// ============================================================
//  ALAT TAMPILAN: pembuat elemen, papan catur, grafik, jam, pemberitahuan
// ============================================================
const SVGNS = 'http://www.w3.org/2000/svg';
function isi(el, anak) { for (const c of anak.flat(Infinity)) if (c !== null && c !== undefined && c !== false) el.append(c.nodeType ? c : document.createTextNode(c)); return el; }
function pasang(el, a) {
  for (const [k, v] of Object.entries(a || {})) {
    if (v === null || v === undefined || v === false) continue;
    if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else if (k === 'style') Object.assign(el.style, v);
    else if (k === 'value') el.value = v;
    else el.setAttribute(k, v === true ? '' : v);
  }
  return el;
}
const h = (tag, a, ...c) => { const [t, ...kl] = tag.split('.'), el = document.createElement(t || 'div'); if (kl.length) el.className = kl.join(' '); isi(el, c); return pasang(el, a); };
const s = (tag, a, ...c) => pasang(isi(document.createElementNS(SVGNS, tag), c), a);
const ikon = (id, kelas) => s('svg', { viewBox: '0 0 40 40', 'aria-hidden': 'true', class: kelas }, s('use', { href: '#' + id }));
const cek = () => s('svg', { viewBox: '0 0 18 18', 'aria-hidden': 'true' }, s('path', { d: 'M3 9.5 7.2 14 15 4.5', fill: 'none', stroke: 'currentColor', 'stroke-width': 3 }));
// Ikon garis: satu ketebalan untuk semua tombol dan tanda
const RUPA = { kiri: 'M11.5 3 5.5 9l6 6', kanan: 'M6.5 3l6 6-6 6', awal: 'M14 3 8 9l6 6M4 3v12', akhir: 'M4 3l6 6-6 6M14 3v12', bawah: 'M3 6l6 6 6-6', cek: 'M3 9.5 7.2 14 15 4.5', silang: 'M4 4l10 10M14 4 4 14',
  // menu kiri, digambar dengan garis lebih tipis
  bidak: 'M9 2.4a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM5.8 7.6h6.4M7.5 7.8c0 2.8-1 4.3-2.9 5.5h8.8c-1.9-1.2-2.9-2.7-2.9-5.5M3.2 15.6h11.6',
  daftar: 'M2.2 3.7h2.4M2.2 9h2.4M2.2 14.3h2.4M7 3.7h9M7 9h9M7 14.3h9', papan: 'M2.5 2.5h13v13h-13zM9 2.5v13M2.5 9h13M9 4.1h6.5M9 5.7h6.5M9 7.3h6.5M2.5 10.7H9M2.5 12.3H9M2.5 13.9H9',
  lapor: 'M6 3.6H3.3v12h11.4v-12H12M6 2.1h6v3H6zM6 10.3l2.3 2.3 4-4.6', grafik: 'M2.5 2v13.5H16M5.3 11.7l3.2-3.9 2.6 2.3 4.4-5.6',
  kalender: 'M2.5 3.9h13v11.6h-13zM2.5 7.9h13M6 1.6v4M12 1.6v4', buku: 'M9 4.4C7 3.1 4.6 2.7 2 2.9v11.3c2.6-.2 5 .2 7 1.5 2-1.3 4.4-1.7 7-1.5V2.9c-2.6-.2-5 .2-7 1.5zv11.3',
  jam: 'M9 2a7 7 0 1 1 0 14A7 7 0 0 1 9 2zM9 4.9v4.4l3 1.8', piala: 'M5 2.4h8v4.4a4 4 0 0 1-8 0zM5 3.9H2.2c0 2.6 1 4 3.1 4.3M13 3.9h2.8c0 2.6-1 4-3.1 4.3M9 10.8v4.6M5.4 15.5h7.2',
  tanya: 'M2.5 2.5h13v13h-13zM6.8 7.2c0-1.4 1-2.2 2.3-2.2s2.2.8 2.2 2c0 1.7-2.3 1.7-2.3 3.5M9 11.9v1.7', simpan: 'M3 4.5c0-1.3 2.7-2.3 6-2.3s6 1 6 2.3-2.7 2.3-6 2.3-6-1-6-2.3zv9c0 1.3 2.7 2.3 6 2.3s6-1 6-2.3v-9M3 9c0 1.3 2.7 2.3 6 2.3s6-1 6-2.3',
  awan: 'M5 14.4a3.3 3.3 0 0 1-.3-6.6 4.5 4.5 0 0 1 8.7-.6 3.6 3.6 0 0 1 .2 7.2z', larang: 'M9 2a7 7 0 1 1 0 14A7 7 0 0 1 9 2zM4.1 4.1l9.8 9.8' };
const rupa = (n, tebal = 2.6) => s('svg', { viewBox: '0 0 18 18', 'aria-hidden': 'true', class: 'rupa' }, s('path', { d: RUPA[n], fill: 'none', stroke: 'currentColor', 'stroke-width': tebal }));
const halus = () => matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
const koma = (x, d = 1) => x.toFixed(d).replace('.', ',');
const tanda = n => n > 0 ? '+' + n : n < 0 ? '−' + Math.abs(n) : '0';
// Tautan keluar hanya boleh http atau https, supaya isi file cadangan tidak bisa menyisipkan skrip
const luar = u => ({ href: /^https?:\/\//i.test(u || '') ? u : null, target: '_blank', rel: 'noopener noreferrer' });

/* ---------- kiat (tooltip) ---------- */
const kiat = h('.kiat', { hidden: true, role: 'presentation' });
function tampilKiat(x, y, judul, ...baris) {
  kiat.replaceChildren(h('b', {}, judul), ...baris.filter(Boolean).map(b => h('div', {}, b))); kiat.hidden = false;
  const r = kiat.getBoundingClientRect();
  kiat.style.left = Math.max(8, Math.min(innerWidth - r.width - 8, x + 14)) + 'px'; kiat.style.top = Math.max(8, y - r.height - 14) + 'px';
}
const tutupKiat = () => { kiat.hidden = true; };

/* ---------- pemberitahuan ---------- */
let kabarT;
function kabar(teks, tombol, aksi) {
  const k = document.getElementById('kabar'), el = h('.kabar-isi', {}, h('span', {}, teks)); clearTimeout(kabarT);
  if (tombol) el.append(h('button', { type: 'button', onclick: () => { k.replaceChildren(); aksi(); } }, tombol)); k.replaceChildren(el);
  kabarT = setTimeout(() => { el.classList.add('tutup'); setTimeout(() => el.remove(), 200); }, tombol ? 7000 : 4000);
}

/* ---------- papan catur ---------- */
function papanCatur(fen, { balik = false, jejak = [], panah = null } = {}) {
  const el = h('.catur', { role: 'img', 'aria-label': 'Posisi papan: ' + fen.split(' ')[0] }), baris = fen.split(' ')[0].split('/').map(r => r.replace(/\d/g, d => ' '.repeat(d)));
  for (let i = 0; i < 64; i++) {
    const y = balik ? 7 - (i >> 3) : i >> 3, x = balik ? 7 - (i & 7) : i & 7, p = baris[y][x], nama = 'abcdefgh'[x] + (8 - y);
    const k = h('div', { class: ((x + y) % 2 ? 'g ' : '') + (jejak.includes(nama) ? 'jejak' : '') });
    if (p !== ' ') k.append(ikon('b-' + (p === p.toUpperCase() ? 'w' : 'b') + p.toLowerCase(), 'b'));
    if ((i & 7) === 0) k.append(h('small.r', {}, 8 - y)); if (i >> 3 === 7) k.append(h('small.f', {}, 'abcdefgh'[x]));
    el.append(k);
  }
  if (panah) {
    const t = q => { const x = 'abcdefgh'.indexOf(q[0]), y = 8 - Number(q[1]); return balik ? [7.5 - x, 7.5 - y] : [x + .5, y + .5]; }, [x1, y1] = t(panah[0]), [x2, y2] = t(panah[1]);
    const L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L, ex = x2 - ux * .42, ey = y2 - uy * .42;
    el.append(s('svg', { viewBox: '0 0 8 8', class: 'panah' }, s('line', { x1, y1, x2: ex, y2: ey, stroke: '#17694B', 'stroke-width': .16, opacity: .9 }), s('path', { d: `M${x2 - ux * .1} ${y2 - uy * .1}L${ex - uy * .24} ${ey + ux * .24}L${ex + uy * .24} ${ey - ux * .24}Z`, fill: '#17694B', opacity: .95 })));
  }
  return el;
}

/* ---------- grafik ---------- */
// Penunjuk per minggu yang bisa disentuh, diarahkan, atau digeser dengan panah kiri/kanan
function sentuhMinggu(svg, W, kiri, kanan, isiKiat, rambut) {
  let kini = 0;
  const pilih = (w, cx, cy) => { kini = w; const x = kiri + (w - .5) * (W - kiri - kanan) / 26, r = svg.getBoundingClientRect(); rambut?.setAttribute('x1', x); rambut?.setAttribute('x2', x); rambut?.removeAttribute('visibility'); tampilKiat(cx ?? r.left + x, cy ?? r.top + 30, ...isiKiat(w)); };
  const lepas = () => { rambut?.setAttribute('visibility', 'hidden'); tutupKiat(); };
  const gerak = e => { const r = svg.getBoundingClientRect(), w = Math.ceil(((e.clientX - r.left) * W / r.width - kiri) / ((W - kiri - kanan) / 26)); if (w >= 1 && w <= 26) pilih(w, e.clientX, e.clientY); else lepas(); };
  pasang(svg, { tabindex: 0, onpointermove: gerak, onpointerdown: gerak, onpointerleave: lepas, onblur: lepas, onfocus: () => svg.matches(':focus-visible') && pilih(kini || 1), onkeydown: e => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); pilih(Math.min(26, Math.max(1, kini + (e.key === 'ArrowRight' ? 1 : -1)))); } } });
}
const sumbuMinggu = (W, H, kiri, kanan) => [1, 4, 9, 14, 17, 22, 26].map(w => s('text', { x: kiri + (w - .5) * (W - kiri - kanan) / 26, y: H - 6, 'text-anchor': 'middle' }, w));

function grafikRating(S, W) {
  const c = Hitung.semuaCheckin(S), data = c.filter(x => x.rating !== null), H = W < 520 ? 250 : 300, L = 46, Rr = W < 520 ? 20 : 26, T = 26, B = 30;
  const nilai = [S.atur.awal, S.atur.target, ...data.map(d => d.rating)], lo = Math.floor((Math.min(...nilai) - 30) / 100) * 100, hi = Math.ceil((Math.max(...nilai) + 30) / 100) * 100, langkah = hi - lo > (W < 520 ? 600 : 1100) ? 200 : 100;
  const X = w => L + (w - .5) * (W - L - Rr) / 26, Y = r => T + (hi - r) / (hi - lo) * (H - T - B);
  const svg = s('svg', { viewBox: `0 0 ${W} ${H}`, height: H, role: 'img', 'aria-label': `Rating Lichess per minggu dibanding garis target ${S.atur.awal} ke ${S.atur.target}. Angka lengkap ada di tabel Check-in.` });
  for (let r = lo; r <= hi; r += langkah) svg.append(s('line', { class: 'kisi', x1: L, x2: W - Rr, y1: Y(r), y2: Y(r) }), s('text', { x: L - 8, y: Y(r) + 5, 'text-anchor': 'end' }, r));
  svg.append(...sumbuMinggu(W, H, L, Rr), s('path', { class: 'acuan', d: c.map((x, i) => (i ? 'L' : 'M') + X(x.minggu) + ' ' + Y(x.targetRating)).join('') }), s('text', { class: 'kuat', x: X(26) + 4, y: Y(S.atur.target) - 11, 'text-anchor': 'end' }, 'Target ' + S.atur.target));
  const rambut = s('line', { class: 'rambut', y1: T, y2: H - B, visibility: 'hidden' }); svg.append(rambut);
  if (data.length > 1) svg.append(s('path', { class: 'garisdata', d: data.map((x, i) => (i ? 'L' : 'M') + X(x.minggu) + ' ' + Y(x.rating)).join('') }));
  data.forEach((d, i) => svg.append(s('circle', { class: 'dot', cx: X(d.minggu), cy: Y(d.rating), r: i === data.length - 1 ? 5.5 : 3, 'stroke-width': i === data.length - 1 ? 2 : 0, style: { strokeWidth: i === data.length - 1 ? 2 : 0 } })));
  if (data.length) { const d = data[data.length - 1], atas = d.selisih >= 0 && d.minggu > 2; svg.append(s('text', { class: 'kuat', x: X(d.minggu) + (d.minggu < 3 ? -4 : 0), y: Y(d.rating) + (atas ? -13 : 23), 'text-anchor': d.minggu < 3 ? 'start' : 'middle' }, d.rating)); }
  sentuhMinggu(svg, W, L, Rr, w => { const x = c[w - 1]; return [x.rating === null ? 'Belum diisi' : x.rating, 'Target ' + x.targetRating + (x.selisih === null ? '' : `, selisih ${tanda(x.selisih)}`), 'Minggu ' + w]; }, rambut);
  return svg;
}
// Rating setelah setiap partai. Titik ke-0 adalah rating sebelum partai pertama.
function grafikPerPartai(l, W, buka) {
  const n = l.length, H = W < 520 ? 250 : 290, L = 46, Rr = 26, T = 30, B = 30, nilai = [l[0].sebelum, ...l.map(x => x.sesudah)], rentang = Math.max(...nilai) - Math.min(...nilai);
  const langkah = [10, 25, 50, 100, 200, 500].find(x => Math.max(rentang, 60) / x <= 5) || 500, lo = Math.floor((Math.min(...nilai) - langkah * .3) / langkah) * langkah, hi = Math.ceil((Math.max(...nilai) + langkah * .3) / langkah) * langkah;
  const X = i => L + 14 + i * (W - L - Rr - 28) / Math.max(1, n), Y = r => T + (hi - r) / (hi - lo) * (H - T - B), tgl = x => Hitung.tglPendek(Hitung.hariIni(new Date(x.t)), false);
  const svg = s('svg', { viewBox: `0 0 ${W} ${H}`, height: H, role: 'img', tabindex: 0, 'aria-label': `Rating dari partai ke partai, mulai ${nilai[0]}, sekarang ${nilai[n]}. Angka lengkap ada di tabel di bawahnya.` });
  for (let r = lo; r <= hi; r += langkah) svg.append(s('line', { class: 'kisi', x1: L, x2: W - Rr, y1: Y(r), y2: Y(r) }), s('text', { x: L - 8, y: Y(r) + 5, 'text-anchor': 'end' }, r));
  svg.append(s('text', { x: X(0), y: H - 6, 'text-anchor': n > 1 ? 'middle' : 'start' }, 'Awal'));
  const muat = Math.max(1, Math.floor((W - L - Rr) / 74) - 1), tiap = Math.max(1, Math.ceil(n / muat)); for (let i = n; i > 0; i -= tiap) if (X(i) - X(0) > 58) svg.append(s('text', { x: X(i), y: H - 6, 'text-anchor': i === n && n < 3 ? 'end' : 'middle' }, tgl(l[i - 1])));
  const rambut = s('line', { class: 'rambut', y1: T, y2: H - B, visibility: 'hidden' }); svg.append(rambut, s('path', { class: 'garisdata', d: nilai.map((r, i) => (i ? 'L' : 'M') + X(i) + ' ' + Y(r)).join('') }));
  nilai.forEach((r, i) => { const akhir = i === n; if (n > 40 && !akhir && i) return; const smt = i ? l[i - 1].sementara : l[0].sementara; svg.append(s('circle', { cx: X(i), cy: Y(r), r: akhir ? 6 : n > 20 ? 3.5 : 5, style: { fill: smt ? 'var(--lembar)' : 'var(--f)', stroke: smt ? 'var(--f)' : 'var(--lembar)', strokeWidth: 2 } })); });
  const taruh = (i, teks, naik) => svg.append(s('text', { class: 'kuat', x: X(i) + (i === 0 ? 11 : 0), y: Y(nilai[i]) + (naik ? -13 : 24), 'text-anchor': i === 0 ? 'start' : i === n ? 'end' : 'middle' }, teks));
  taruh(0, nilai[0], n ? nilai[1] <= nilai[0] : true); const ekor = nilai.slice(Math.max(0, n - Math.ceil(n * .2)), n); taruh(n, `${nilai[n]} (${tanda(l[n - 1].selisih)})`, ekor.reduce((a, b) => a + b, 0) / ekor.length <= nilai[n]); // di sisi yang tidak dilewati garis
  let kini = n; const lepas = () => { rambut.setAttribute('visibility', 'hidden'); tutupKiat(); };
  const pilih = (i, cx, cy) => { kini = i; const r = svg.getBoundingClientRect(), k = r.width / W; rambut.setAttribute('x1', X(i)); rambut.setAttribute('x2', X(i)); rambut.removeAttribute('visibility'); const p = l[i - 1]; tampilKiat(cx ?? r.left + X(i) * k, cy ?? r.top + Y(nilai[i]) * k, String(nilai[i]), i ? `${tanda(p.selisih)}, ${p.hasil.toLowerCase()} lawan ${p.lawan}${p.ratingLawan ? ` (${p.ratingLawan})` : ''}` : 'Rating sebelum partai pertama', i && tgl(p), i && p.sementara && 'Masih sementara'); };
  const dekat = e => { const r = svg.getBoundingClientRect(); return Math.max(0, Math.min(n, Math.round(((e.clientX - r.left) * W / r.width - X(0)) / (X(1) - X(0))))); };
  pasang(svg, { onpointermove: e => pilih(dekat(e), e.clientX, e.clientY), onpointerdown: e => pilih(dekat(e), e.clientX, e.clientY), onpointerleave: lepas, onblur: lepas, onfocus: () => svg.matches(':focus-visible') && pilih(kini), onkeydown: e => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); pilih(Math.max(0, Math.min(n, kini + (e.key === 'ArrowRight' ? 1 : -1)))); } else if (e.key === 'Enter' && kini) buka(l[kini - 1].id); } });
  return svg;
}
function grafikJam(S, W) {
  const c = Hitung.semuaCheckin(S), H = W < 520 ? 210 : 230, L = 32, Rr = 8, T = 14, B = 30, hi = Math.max(10, Math.ceil(Math.max(...c.map(x => x.jamRencana)) / 2) * 2), langkah = hi > 12 ? 4 : 2;
  const lebar = (W - L - Rr) / 26, bw = Math.min(24, lebar - 2), X = w => L + (w - .5) * lebar, Y = j => T + (hi - j) / hi * (H - T - B);
  const svg = s('svg', { viewBox: `0 0 ${W} ${H}`, height: H, role: 'img', 'aria-label': 'Jam latihan per minggu dibanding batas minimalnya. Angka lengkap ada di tabel Check-in.' });
  for (let j = 0; j <= hi; j += langkah) svg.append(s('line', { class: 'kisi', x1: L, x2: W - Rr, y1: Y(j), y2: Y(j) }), s('text', { x: L - 8, y: Y(j) + 5, 'text-anchor': 'end' }, j));
  c.forEach(x => { if (x.jam > 0) { const y = Y(x.jam), t = Y(0) - y, r = 0, a = X(x.minggu) - bw / 2, b = a + bw; svg.append(s('path', { d: `M${a} ${Y(0)}V${y + r}Q${a} ${y} ${a + r} ${y}H${b - r}Q${b} ${y} ${b} ${y + r}V${Y(0)}Z`, fill: `var(--t${RENCANA.minggu[x.minggu - 1].fase})` })); } });
  const batas = c.map(x => `M${X(x.minggu) - lebar / 2} ${Y(x.jamMinimal)}H${X(x.minggu) + lebar / 2}`).join('');
  svg.append(s('path', { class: 'batasjam tepi', d: batas }), s('path', { class: 'batasjam', d: batas }), ...sumbuMinggu(W, H, L, Rr));
  sentuhMinggu(svg, W, L, Rr, w => { const x = c[w - 1]; return [koma(x.jam) + ' jam', 'Minimal ' + koma(x.jamMinimal) + ' jam', 'Minggu ' + w]; });
  return svg;
}
// Peluang menang sepanjang partai, dengan waktu pikir Anda di bawahnya
function grafikPartai(u, n, kini, W, pilih) {
  const H1 = u.adaNilai ? 96 : 0, H2 = u.berjam ? 74 : 0, sela = H1 && H2 ? 22 : 0, H = H1 + sela + H2, X = i => (i + .5) * W / n, pakai = u.sisi === 'w' ? x => x : x => 100 - x;
  const svg = s('svg', { viewBox: `0 0 ${W} ${H + 2}`, height: H + 2, role: 'img', 'aria-label': 'Peluang menang Anda dan waktu pikir per langkah. Klik untuk lompat ke langkah itu.', style: { cursor: 'pointer', touchAction: 'manipulation' } });
  if (H1) {
    const t = u.P.map((p, i) => p === null ? null : [X(i), H1 - pakai(p) / 100 * H1]).filter(Boolean);
    svg.append(s('rect', { x: 0, y: 0, width: W, height: H1, fill: 'var(--garis2)' }), s('path', { d: `M${t[0][0]} ${H1}` + t.map(p => 'L' + p.join(' ')).join('') + `L${t[t.length - 1][0]} ${H1}Z`, fill: 'var(--f)', opacity: .28 }), s('path', { d: 'M' + t.map(p => p.join(' ')).join('L'), stroke: 'var(--f)', 'stroke-width': 2, fill: 'none' }), s('line', { x1: 0, x2: W, y1: H1 / 2, y2: H1 / 2, stroke: 'var(--tinta2)', 'stroke-width': 1, opacity: .45 }));
    u.momen.forEach(m => { const p = u.P[m.i]; svg.append(s('circle', { cx: X(m.i), cy: H1 - pakai(p) / 100 * H1, r: 5, fill: 'var(--merah-isi)', stroke: 'var(--lembar)', 'stroke-width': 2 })); });
  }
  if (H2) {
    const maks = Math.max(20, ...u.saya.map(l => l.pikir || 0)), y0 = H, bw = Math.min(14, W / n * 2 - 2);
    u.saya.forEach(l => { if (l.pikir === null) return; const t = Math.max(2, l.pikir / maks * (H2 - 4)); svg.append(s('rect', { x: X(l.i) - bw / 2, y: y0 - t, width: bw, height: t, fill: l.no <= 6 ? 'var(--garis)' : l.pikir <= 4 ? 'var(--merah-isi)' : 'var(--f)' })); });
    svg.append(s('line', { x1: 0, x2: W, y1: y0 + .5, y2: y0 + .5, stroke: 'var(--garis)' }));
  }
  if (kini >= 0) svg.append(s('line', { x1: X(kini), x2: X(kini), y1: 0, y2: H, stroke: 'var(--tinta)', 'stroke-width': 3 }));
  const ke = e => { const r = svg.getBoundingClientRect(); return Math.max(0, Math.min(n - 1, Math.floor((e.clientX - r.left) / r.width * n))); };
  svg.addEventListener('click', e => pilih(ke(e)));
  svg.addEventListener('pointermove', e => { if (e.pointerType === 'touch') return; const i = ke(e), l = u.saya.find(x => x.i === i || x.i === i + 1) || u.saya[0], p = u.P[i]; tampilKiat(e.clientX, e.clientY, `${l.no}${l.sisi === 'w' ? '.' : '...'} ${l.san}`, l.pikir !== null && `${l.pikir} detik berpikir`, u.adaNilai && p !== null && `Peluang menang Anda ${Math.round(pakai(p))}%`); });
  svg.addEventListener('pointerleave', tutupKiat);
  return svg;
}

/* ---------- jam sesi: tetap berjalan walau halaman ditutup ---------- */
const Jam = (() => {
  const K = 'menuju2200.jam'; let t, d = null, bunyiKe = null;
  try { d = JSON.parse(localStorage.getItem(K)); } catch {}
  const simpan = () => { try { d ? localStorage.setItem(K, JSON.stringify(d)) : localStorage.removeItem(K); } catch {} };
  const sisa = () => d.jeda !== null ? d.jeda : Math.max(0, Math.round((d.akhir - Date.now()) / 1000));
  const teks = x => `${Math.floor(x / 60)}.${String(x % 60).padStart(2, '0')}`;
  function bunyi() { try { const a = new (window.AudioContext || window.webkitAudioContext)(); [0, .25, .5].forEach(w => { const o = a.createOscillator(), g = a.createGain(); o.frequency.value = 880; g.gain.setValueAtTime(.2, a.currentTime + w); g.gain.exponentialRampToValueAtTime(.001, a.currentTime + w + .2); o.connect(g).connect(a.destination); o.start(a.currentTime + w); o.stop(a.currentTime + w + .2); }); } catch {} navigator.vibrate?.([200, 100, 200]); }
  function gambar() {
    const el = document.getElementById('jam'); clearTimeout(t); el.hidden = !d; if (!d) return; const x = sisa(), habis = x === 0;
    if (habis && bunyiKe !== d.akhir) { if (!d.sudah) bunyi(); bunyiKe = d.akhir; d.sudah = true; simpan(); }
    if (el.dataset.k !== `${d.akhir}${d.jeda}${habis}`) {
      el.dataset.k = `${d.akhir}${d.jeda}${habis}`; el.classList.toggle('habis', habis);
      el.replaceChildren(...[h('span', {}, habis ? 'Waktu habis: ' + d.nama : d.nama), h('.besar', { role: 'timer' }, teks(x)), !habis && h('button', { type: 'button', onclick: jeda }, d.jeda !== null ? 'Lanjut' : 'Jeda'), h('button', { type: 'button', onclick: henti }, habis ? 'Tutup' : 'Stop')].filter(Boolean));
    } else el.querySelector('.besar').textContent = teks(x);
    if (!habis && d.jeda === null) t = setTimeout(gambar, 500);
  }
  function mulai(menit, nama) { d = { akhir: Date.now() + menit * 6e4, jeda: null, nama }; simpan(); gambar(); }
  function jeda() { if (d.jeda !== null) { d.akhir = Date.now() + d.jeda * 1000; d.jeda = null; } else d.jeda = sisa(); simpan(); gambar(); }
  function henti() { d = null; simpan(); gambar(); }
  return { mulai, gambar };
})();
