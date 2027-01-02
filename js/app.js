// ============================================================
//  MENUJU 2200: halaman-halaman aplikasi
//  Isi rencana ada di data-rencana.js, rumus di hitung.js.
// ============================================================
const R = RENCANA, H = Hitung, KUNCI = 'menuju2200.v1';
document.body.insertAdjacentHTML('afterbegin', BUAH_SVG);
document.body.append(kiat);

/* ---------- penyimpanan ---------- */
let S, simpanGagal = false;
let bayang = {}; // potret butir catatan terakhir, untuk mengetahui apa yang berubah
function muat() { try { const t = localStorage.getItem(KUNCI); S = t ? H.rapikan(JSON.parse(t)) : H.kosong(); } catch { S = H.kosong(); } S.__rev = 1; bayang = Gabung.potret(S); for (const k of Object.keys(bayang)) S.waktu[k] = S.waktu[k] || 1; }
let mintaTetap = false;
// otomatis: perubahan hasil hitungan aplikasi (misalnya dari Lichess), bukan ketikan Anda
function simpan(otomatis = false) { bayang = Gabung.catat(S, bayang, otomatis); tulis(); Awan.berubah(); }
const simpanGabungan = () => { bayang = Gabung.potret(S); tulis(); }; // setelah menerima data dari perangkat lain
function tulis() {
  S.__rev++;
  try { const { __rev, ...d } = S; localStorage.setItem(KUNCI, JSON.stringify(d)); simpanGagal = false; } catch { simpanGagal = true; kabar('Browser menolak menyimpan. Keluar dari mode penyamaran, lalu coba lagi.'); }
  if (!mintaTetap) { mintaTetap = true; navigator.storage?.persist?.().catch(() => {}); }
}
const ubah = (fn, gambar = true, otomatis = false) => { fn(S); simpan(otomatis); if (gambar) tampil(true); };
// Mengganti seluruh catatan, misalnya saat memulihkan cadangan
const gantiSemua = x => { x.waktu = { ...S.waktu }; S = x; S.__rev = 1; simpan(); };
muat();
addEventListener('storage', e => { if (e.key === KUNCI) { muat(); if (!sedangMengisi()) tampil(true); } });
const sedangMengisi = () => /^#\/log\/(baru|.+\/ubah)/.test(location.hash) || /INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName) || !!document.querySelector('dialog[open]');
let gambarGrafik = null; // diisi halaman yang punya grafik

const sudahMulai = () => localStorage.getItem(KUNCI) !== null;
let kini = H.hariIni();
const nIni = () => H.nomorHari(S, kini);
const mIni = () => H.mingguKe(S, kini);
const kelasStatus = st => st === 'Lolos' ? 'baik' : /Bullet|Blitz/.test(st) ? 'buruk' : st ? 'awas' : '';
const capStatus = st => h('span', { class: 'cap-status ' + kelasStatus(st) }, st || 'Belum check-in');
const kapital = t => t[0].toUpperCase() + t.slice(1);

/* ---------- menu ---------- */
const MENU = [
  ['', 'Hari ini', 'bidak', 'p'], ['harian', 'Harian', 'daftar', 'r'], ['log', 'Log Partai', 'papan', 'n'], ['checkin', 'Check-in', 'lapor', 'b'], ['ringkasan', 'Ringkasan', 'grafik', 'q'],
  ['rencana', 'Rencana 26 Minggu', 'kalender'], ['materi', 'Materi Mingguan', 'buku'], ['jadwal', 'Jadwal & Aturan', 'jam'], ['fide', 'Jalur FIDE', 'piala'], ['cara', 'Cara Pakai', 'tanya'], ['data', 'Data & cadangan', 'simpan']
]; // alamat, nama, ikon di menu kiri, buah catur di bilah bawah HP
const TAB = { 'Log Partai': 'log', 'Check-in': 'checkin', 'Ringkasan': 'ringkasan', 'Harian': 'harian', 'Materi Mingguan': 'materi', 'Jadwal & Aturan': 'jadwal', 'Jalur FIDE': 'fide', 'Rencana 26 Minggu': 'rencana' };
// Nama tab dan alamat web di dalam teks rencana dijadikan tautan
function kaitkan(teks) {
  const out = []; let a = 0;
  for (const m of teks.matchAll(/ratings\.fide\.com|Log Partai|Check-in|Materi Mingguan|(?<=tab )(?:Ringkasan|Harian)/g)) { out.push(teks.slice(a, m.index), m[0] === 'ratings.fide.com' ? h('a', luar('https://ratings.fide.com/'), m[0]) : h('a', { href: '#/' + TAB[m[0]] }, m[0])); a = m.index + m[0].length; }
  out.push(teks.slice(a)); return out;
}
// Tinta fase yang sedang berjalan mewarnai seluruh aplikasi, termasuk bilah browser di HP
const faseKe = w => R.minggu[w - 1].fase;
function warnai() { const akar = document.documentElement; akar.dataset.fase = faseKe(mIni()); document.querySelector('meta[name=theme-color]').content = getComputedStyle(akar).getPropertyValue('--rel').trim(); }
function menu(jalur) {
  warnai(); const akt = jalur === 'hari' ? '' : jalur, li = ([id, nama, r]) => h('li', {}, h('a', { href: '#/' + id, 'aria-current': akt === id ? 'page' : null }, rupa(r, 1.7), h('span', {}, nama)));
  sisi.replaceChildren(h('a.merek', { href: '#/' }, h('span', {}, 'Menuju'), ' 2200'), h('ul.bagian', {}, MENU.slice(0, 5).map(li)), h('ul.bagian', {}, MENU.slice(5).map(li)), h('.sisi-bawah', {}, Awan.aktif ? h('a.awan', { href: '#/data' }, rupa('awan', 1.7), h('span', { 'data-awan': '' })) : null, h('button.tahan', { type: 'button', onclick: bukaTahan }, rupa('larang', 1.7), h('span', {}, 'Pengen main bullet?'))));
  const lain = MENU.slice(4).some(m => m[0] === akt);
  document.getElementById('bawah').replaceChildren(...MENU.slice(0, 4).map(([id, nama, , b]) => h('a', { href: '#/' + id, 'aria-current': akt === id ? 'page' : null }, ikon((akt === id ? 'p-' : 'i-') + b), nama)), h('button', { type: 'button', 'aria-current': lain ? 'page' : null, onclick: bukaLain }, ikon((lain ? 'p-' : 'i-') + 'q'), 'Lainnya'));
}
// Menu kiri hanya ikon. Tetikus dan keyboard membukanya lewat CSS. Di layar sentuh, ketukan pertama membuka menunya dan ketukan berikutnya memilih.
const sisi = document.getElementById('sisi'); let jari = false;
addEventListener('pointerdown', e => { jari = e.pointerType !== 'mouse'; if (!sisi.contains(e.target)) sisi.classList.remove('buka'); });
sisi.addEventListener('click', e => { if (!e.detail) return; document.activeElement.blur(); if (!jari) return; if (!sisi.classList.contains('buka')) { e.preventDefault(); e.stopPropagation(); sisi.classList.add('buka'); } else if (e.target.closest('a, button')) sisi.classList.remove('buka'); }, true);
function dialog(kelas, ...c) {
  const d = h('dialog', { class: kelas }, ...c); document.body.append(d);
  d.addEventListener('close', () => setTimeout(() => d.remove(), 240)); d.addEventListener('click', e => { if (e.target === d) d.close(); }); d.showModal(); return d;
}
function bukaLain() {
  const d = dialog('', h('.dlg', {}, h('h2', {}, 'Halaman lain'), h('ul.halaman-lain', {}, MENU.slice(4).map(([id, nama]) => h('li', {}, h('a', { href: '#/' + id, onclick: () => d.close() }, nama)))), Awan.aktif ? h('p.awan', { 'data-awan': '' }, Awan.teks()) : null, h('button.tmb.merah', { type: 'button', onclick: () => { d.close(); bukaTahan(); } }, 'Pengen main bullet?'), h('button.tmb', { type: 'button', onclick: () => d.close() }, 'Tutup')));
}

/* ---------- papan perjalanan 180 hari ---------- */
const JH = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'];
let pionTerakhir = null;
const petak = n => { const t = H.tglHari(S, n); return [R.hari[n - 1].minggu, H.wd(t)]; };
const labelHari = n => { const t = H.tglHari(S, n), d = R.hari[n - 1]; return `${H.namaHari(t)} ${H.tglPendek(t, false)}, minggu ${d.minggu}, ${d.menit} menit${S.hari[n]?.ok ? ', selesai' : t < kini ? ', terlewat' : ''}${H.kebablasan(S, t) ? ', ' + sebut(S.lichess.kilat[t]) : ''}`; };
function papanJalan(pilih) {
  const n0 = nIni(), w0 = mIni(), selesai = R.hari.filter(d => S.hari[d.n]?.ok).length, akhir = H.akhirMinggu(S, 26), sisa = H.keHari(akhir) - H.keHari(kini);
  const peta = {}; R.hari.forEach(d => { const [w, y] = petak(d.n); peta[w + '-' + y] = d.n; });
  const papan = h('.papan', { role: 'group', 'aria-label': 'Papan 180 hari. Pindah dengan tombol panah, buka dengan Enter.' }), fokus = pilih || n0 || 1;
  for (let w = 1; w <= 26; w++) for (let y = 1; y <= 7; y++) {
    const n = peta[w + '-' + y], g = (w + y) % 2 ? ' g' : '';
    if (!n) { papan.append(h('span.luar')); continue; }
    const ok = S.hari[n]?.ok;
    papan.append(h('button', { type: 'button', tabindex: n === fokus ? 0 : -1, 'data-n': n, 'data-fase': faseKe(w), 'aria-label': labelHari(n), class: (n === n0 ? 'kini ' : '') + (ok ? 'ok' : H.tglHari(S, n) < kini ? 'lewat' : '') + (H.kebablasan(S, H.tglHari(S, n)) ? ' jebol' : '') + g + (n === pilih && n !== n0 ? ' pilih' : '') }));
  }
  const fase = R.fase.map((nama, i) => { const m = R.minggu.filter(x => x.fase === i + 1).map(x => x.minggu); return { nama, a: m[0], b: m[m.length - 1] }; });
  fase.slice(1).forEach(f => papan.append(h('i.batasfase', { style: { left: (f.a - 1) / 26 * 100 + '%' } })));
  if (n0) {
    const pos = n => { const [w, y] = petak(n); return { transform: `translate(${(w - 1) * 100}%, ${(y - 1) * 100}%)` }; };
    const pion = h('.pion-lajur', { style: pos(pionTerakhir || n0) }, h('.pion', {}, ikon('b-wp'))); papan.append(pion); // lajurnya seukuran satu petak, jadi geser 100% = pindah satu petak
    if (pionTerakhir !== n0) requestAnimationFrame(() => requestAnimationFrame(() => Object.assign(pion.style, pos(n0)))); pionTerakhir = n0;
    try { localStorage.setItem('menuju2200.pion', n0); } catch {}
  }
  const baca = h('output', {}), beri = n => { baca.textContent = kapital(labelHari(n)); };
  papan.addEventListener('pointermove', e => { const n = e.target.dataset?.n; if (n) beri(n); }); papan.addEventListener('pointerleave', () => { baca.textContent = ''; });
  papan.addEventListener('focusin', e => e.target.dataset.n && beri(e.target.dataset.n));
  papan.addEventListener('click', e => { const n = e.target.dataset?.n; if (n) location.hash = Number(n) === n0 ? '#/' : '#/hari/' + n; });
  papan.addEventListener('keydown', e => { const d = { ArrowRight: 7, ArrowLeft: -7, ArrowDown: 1, ArrowUp: -1 }[e.key]; if (!d || !e.target.dataset.n) return; e.preventDefault(); const n = Math.min(180, Math.max(1, Number(e.target.dataset.n) + d)); e.target.tabIndex = -1; const b = papan.querySelector(`[data-n="${n}"]`); b.tabIndex = 0; b.focus(); });
  const titik = new Set(R.titikEvaluasi.map(t => t.minggu));
  return h('section.jalan', { 'aria-label': 'Perjalanan 26 minggu' },
    h('.jalan-atas', {}, h('h2', {}, n0 ? `Hari ke-${n0} dari 180` : kini < S.atur.mulai ? 'Belum mulai' : '26 minggu selesai'), h('.promosi', { 'aria-hidden': 'true' }, ikon('p-q'), h('span.besar', {}, S.atur.target))),
    h('p', {}, h('b', {}, `${selesai} hari selesai. `), n0 ? `Minggu ${w0}, fase ${R.fase[R.minggu[w0 - 1].fase - 1]}. ${sisa} hari lagi sampai ${H.tglPanjang(akhir)}.` : kini < S.atur.mulai ? `Rencana berjalan mulai ${H.tglPanjang(S.atur.mulai)}.` : 'Bandingkan hasilnya di Ringkasan.'),
    h('.papan-bungkus', {},
      h('.papan-minggu', { 'aria-hidden': 'true' }, R.minggu.map(({ minggu: w }) => h('span', { class: (titik.has(w) ? 'titik ' : w === 1 ? '' : 'sela ') + (w === w0 && n0 ? 'kini' : '') }, w))),
      h('.papan-hari', { 'aria-hidden': 'true', style: { gridColumn: 1 } }, JH.map(x => h('span', {}, x.slice(0, 3)))), papan,
      h('.papan-fase', {}, fase.map((f, i) => h('div', { 'data-fase': i + 1, style: { gridColumn: `${f.a} / ${f.b + 1}` }, class: n0 && R.minggu[w0 - 1].fase === i + 1 ? 'kini' : '' }, f.nama)))),
    h('.papan-kaki', {}, h('div', {}, h('span.kunci', {}, h('i.ok'), 'Selesai'), h('span.kunci', {}, h('i.lewat'), 'Terlewat'), h('span.kunci', {}, h('i'), 'Belum tiba'), R.hari.some(d => H.kebablasan(S, H.tglHari(S, d.n))) ? h('span.kunci', {}, h('i.jebol'), 'Kebablasan') : null, h('span.kunci', {}, h('i.titik'), 'Minggu evaluasi')), baca));
}

/* ---------- satu hari ---------- */
function daftarLangkah(n, onSemua) {
  const teks = H.tugas(S, n).split('\n'), ada = S.hari[n]?.langkah || [], ok = S.hari[n]?.ok;
  return h('ol.langkah', {}, teks.map(b => {
    const m = b.match(/^(\d+)\) (.*)$/), t = m ? m[2] : b, mt = t.match(/^(\d+) menit\b|^Analisis (\d+) menit|^Ulangan singkat (\d+) menit/), menit = mt && Number(mt[1] || mt[2] || mt[3]);
    const jam = menit ? h('div', {}, h('button.tmb.mungil', { type: 'button', onclick: () => Jam.mulai(menit, t.length > 60 ? t.slice(0, 57) + '...' : t) }, `Jalankan jam ${menit} menit`)) : null;
    if (!m) return h('li.bebas', {}, h('.isi', {}, kaitkan(t), jam));
    const i = Number(m[1]), sudah = ok || ada.includes(i), li = h('li', { class: sudah ? 'ok' : '' });
    const kotak = h('button.kotak', { type: 'button', role: 'checkbox', 'aria-checked': String(!!sudah), 'aria-label': `Langkah ${i}`, onclick: () => {
      const d = S.hari[n] = S.hari[n] || {}, set = new Set(ok ? teks.map((_, k) => k + 1) : d.langkah || []); if (d.ok) return; set.has(i) ? set.delete(i) : set.add(i); d.langkah = [...set].sort(); simpan();
      const y = set.has(i); li.classList.add('baru'); li.classList.toggle('ok', y); kotak.setAttribute('aria-checked', String(y)); kotak.replaceChildren(y ? cek2() : m[1]);
      if (y && set.size === teks.filter(x => /^\d+\)/.test(x)).length) onSemua?.();
    } }, sudah ? cek2() : m[1]);
    return isi(li, [kotak, h('.isi', {}, kaitkan(t), jam)]);
  }));
}
const cek2 = () => rupa('cek');
function tandai(n, ok) {
  ubah(x => { x.hari[n] = { ...(x.hari[n] || {}), ok }; });
  const w = R.hari[n - 1].minggu, dm = H.hariMinggu(w), sel = dm.filter(d => S.hari[d.n]?.ok).length;
  if (ok) {
    const p = document.querySelector('.papan'); p?.querySelector(`[data-n="${n}"]`)?.classList.add('cap'); if (n === nIni()) p?.querySelector('.pion')?.classList.add('loncat');
    kabar(sel === dm.length ? `Minggu ${w} penuh: ${sel} dari ${sel} hari.` : `Selesai. ${sel} dari ${dm.length} hari di minggu ${w}.`, 'Batalkan', () => tandai(n, false));
  }
}
const isianHasil = (n, id) => h('.isian', {}, h('label', { for: id }, 'Hasil atau catatan'), h('input', { type: 'text', id, value: S.hari[n]?.hasil || '', placeholder: 'Misalnya 3/4 benar', maxlength: 300, onchange: e => { ubah(x => { x.hari[n] = { ...(x.hari[n] || {}), hasil: e.target.value.trim() }; }, false); } }));
function tautanHari(n) { const t = H.tautan(S, n); return t.length ? h('.tautan', {}, t.map(x => h('a.tmb.mungil', luar(x.url), x.judul))) : null; }
function ajakanPartai(n) {
  const d = R.hari[n - 1], t = H.tglHari(S, n), sudah = S.log.filter(p => p.tanggal === t).length; if (!d.partai || t > kini) return null;
  return h('p.redup', { style: { marginTop: '14px' } }, `Partai tercatat hari ini: ${sudah} dari ${d.partai}. `, sudah < d.partai ? h('a', { href: '#/log/baru/' + t }, 'Catat partai') : null);
}
function lembarHari(n, sambut) {
  const t = H.tglHari(S, n), d = R.hari[n - 1], ok = S.hari[n]?.ok, ini = n === nIni(), sel = h('button.tmb.utama', { type: 'button', onclick: () => tandai(n, true) }, 'Tandai selesai');
  return h('section', { 'aria-label': 'Tugas ' + H.tglPanjang(t) },
    h('.hari-kepala', {}, h('div', {}, h('h1', {}, `${H.namaHari(t)}, ${H.tglPendek(t, false).replace(' ', '\u00a0')}`), h('p', {}, ini ? 'Hari ini' : t < kini ? 'Sudah lewat' : 'Akan datang', `, ${d.menit} menit`, d.partai ? `, ${d.partai} partai serius` : '')),
      h('.geser', {}, h('a.tmb', { href: n > 1 ? '#/hari/' + (n - 1) : '#/hari/1', 'aria-label': 'Hari sebelumnya' }, rupa('kiri')), h('a.tmb', { href: '#/hari/' + Math.min(180, n + 1), 'aria-label': 'Hari berikutnya' }, rupa('kanan')))), sambut,
    daftarLangkah(n, () => { sel.scrollIntoView({ block: 'nearest', behavior: halus() }); kabar('Semua langkah beres. Cek syaratnya, lalu tandai selesai.'); }), tautanHari(n),
    h('p.syarat', {}, h('b', {}, 'Selesai kalau: '), d.selesaiKalau), isianHasil(n, 'hasil'),
    h('.hari-aksi', {}, ok ? [h('span.tmb.sudah', {}, cek2(), 'Selesai'), h('button.tmb.tipis', { type: 'button', onclick: () => tandai(n, false) }, 'Batalkan centang')] : sel), buktiHari(t), ajakanPartai(n),
    ini && n < 180 ? h('.besok', {}, h('h3', {}, `Besok, ${H.namaHari(H.tglHari(S, n + 1))} (${R.hari[n].menit} menit)`), h('p.redup', {}, H.tugas(S, n + 1).split('\n').slice(0, 2).map(x => x.replace(/^\d+\) /, '')).join(' '), ' ', h('a', { href: '#/hari/' + (n + 1) }, 'Baca lengkap'))) : null,
    h('.besok', {}, h('h3', {}, 'Sebelum setiap langkah'), ritual()));
}

/* ---------- panel minggu ---------- */
function takar(c) {
  const b = (nama, isi, maks, teks, kelas, batas) => h('li', {}, h('span', {}, nama), h('b', {}, teks), h('.batang', {}, h('i', { class: kelas, style: { width: Math.min(100, maks ? isi / maks * 100 : isi > 0 ? 100 : 0) + '%' } }), batas ? h('u', { style: { left: batas + '%' } }) : null));
  return h('ul.takar', {},
    b('Jam latihan', c.jam, c.jamRencana, `${koma(c.jam)} dari ${koma(c.jamRencana)}`, c.jam >= c.jamMinimal ? 'penuh' : '', S.atur.porsi * 100),
    b('Partai serius', c.partai, c.targetPartai, `${c.partai} dari ${c.targetPartai}`, c.partai >= c.targetPartai ? 'penuh' : ''),
    b('Blitz', c.blitz || 0, c.kuotaBlitz, c.kuotaBlitz ? `${c.blitz ?? 0} dari maksimal ${c.kuotaBlitz}` : `${c.blitz ?? 0}, kuota nol`, (c.blitz || 0) > c.kuotaBlitz ? 'lebih' : ''),
    b('Bullet', c.bullet || 0, 0, `${c.bullet ?? 0}, selalu nol`, c.bullet ? 'lebih' : ''));
}
const belumHabis = c => c.status && c.status !== 'Lolos' && !/Bullet|Blitz/.test(c.status) && H.akhirMinggu(S, c.minggu) >= kini ? h('p.kecil.redup', { style: { marginTop: '6px' } }, `Masih sementara. Minggu ini ditutup ${H.tglPendek(H.akhirMinggu(S, c.minggu), false)}.`) : null;
function panelMinggu(w) {
  const c = H.checkin(S, w), m = H.materi(S, w);
  return h('section', {}, h('h2', {}, 'Minggu ' + w), h('p.minggu-fokus', {}, m.fokus), takar(c), h('div', { style: { marginTop: '14px' }, class: 'deret' }, capStatus(c.status), h('a', { href: '#/checkin/' + w }, 'Buka check-in')), belumHabis(c), bedaLichess(w),
    h('dl.rinci', {}, [['Taktik & hitungan', m.temaPuzzle], ['Endgame', m.endgame], ['Strategi & repertoar', m.strategi], ['Aksi FIDE', m.aksiFide], ['Fokus saat main', m.fokusMain]].map(([a, b]) => h('div', {}, h('dt', {}, a), h('dd', {}, kaitkan(b))))));
}
const ritual = () => h('ol.ritual', {}, R.rutinitas.map(r => h('li', {}, r)));

/* ---------- mulai pertama kali ---------- */
function sambutan() {
  if (sudahMulai() && H.ada(S.atur.awal)) return null;
  const nil = h('input', { type: 'number', id: 'aw', min: 400, max: 3200, inputmode: 'numeric', placeholder: 'Misalnya 1500', style: { maxWidth: '200px' } });
  return h('section.sambut', {}, h('h2', {}, 'Isi rating awal dulu'), h('p.redup', {}, 'Semua target mingguan dihitung dari angka ini. Sudah punya data di perangkat lain? Masuk dengan Google, isinya langsung sama.'),
    h('form.deret', { onsubmit: e => { e.preventDefault(); const v = Number(nil.value); if (v >= 400 && v <= 3200) ubah(x => { x.atur.awal = v; }); else kabar('Isi rating antara 400 dan 3200.'); } }, h('label', { for: 'aw' }, 'Rating rapid Lichess'), nil, h('button.tmb.utama', {}, 'Simpan'), tombolMasuk(''), h('a.tmb.tipis', { href: '#/data' }, 'Pulihkan dari file')));
}

/* ========== HALAMAN ========== */
const HAL = {};
HAL[''] = HAL.hari = arg => {
  const n = arg ? Math.min(180, Math.max(1, Number(arg) || 1)) : nIni();
  const w = n ? R.hari[n - 1].minggu : mIni();
  return [h('.meja', {}, h('.meja-tugas', {},
    n ? lembarHari(n, sambutan()) : h('section.luar-jadwal', {}, sambutan(), h('h1', {}, kini < S.atur.mulai ? `Mulai ${H.namaHari(S.atur.mulai)}, ${H.tglPanjang(S.atur.mulai)}` : 'Di luar jadwal 26 minggu'), h('p', { style: { margin: '10px 0 16px' } }, kini < S.atur.mulai ? 'Hari pertama sudah bisa dibaca sekarang.' : 'Semua catatan tetap tersimpan. Lihat hasil akhirnya di Ringkasan.'), h('a.tmb.utama', { href: kini < S.atur.mulai ? '#/hari/1' : '#/ringkasan' }, kini < S.atur.mulai ? 'Baca hari pertama' : 'Buka Ringkasan'))),
    h('aside.meja-samping', {}, papanJalan(arg ? n : null), panelMinggu(w), panelLichess(), h('section.goda', {}, h('h3', {}, 'Pengen main bullet atau blitz?'), h('p', {}, 'Tekan ini sebelum membuka Lichess.'), h('button.tmb.merah', { type: 'button', onclick: bukaTahan }, 'Tahan 10 menit'))))];
};

/* ---------- menahan godaan ---------- */
function bukaTahan() {
  const akhir = Date.now() + 6e5; let pemicu = '', t;
  const w = mIni(), ditahan = S.godaan.filter(g => g.hasil === 'tahan').length;
  const angka = h('.hitung', { role: 'timer' }), detik = () => { const x = Math.max(0, Math.round((akhir - Date.now()) / 1000)); angka.textContent = `${Math.floor(x / 60)}.${String(x % 60).padStart(2, '0')}`; if (x) t = setTimeout(detik, 500); };
  const bebas = h('input', { type: 'text', id: 'pemicu', placeholder: 'Tulis dengan kata sendiri', maxlength: 160 });
  const chip = h('.chip', {}, ['Baru kalah', 'Bosan', 'Capek', 'Cuma sebentar', 'Lihat orang lain main'].map(x => h('button', { type: 'button', 'aria-pressed': 'false', onclick: e => { pemicu = pemicu === x ? '' : x; chip.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b === e.target && !!pemicu))); } }, x)));
  const isiPemicu = () => [pemicu, bebas.value.trim()].filter(Boolean).join(': ');
  const catat = (x, teks) => { const c = x.cek[w] = x.cek[w] || {}; c.catatan = [c.catatan, teks].filter(Boolean).join('; '); };
  const tahan = () => { const p = isiPemicu(); d.close(); ubah(x => { x.godaan.push({ t: new Date().toISOString(), pemicu: p, hasil: 'tahan' }); if (p) catat(x, `Ditahan (${p})`); }); kabar(`Ditahan. Sudah ${ditahan + 1} kali Anda menang lawan godaan.`); };
  const jebol = () => {
    if (S.cek[w]?.asal === 'lichess' && navigator.onLine) { d.close(); const p = isiPemicu(); ubah(x => { x.godaan.push({ t: new Date().toISOString(), pemicu: p, hasil: 'main' }); if (p) catat(x, `Kebablasan (${p})`); }); sinkron().then(() => { segarkan(); const k = S.lichess.kilat[kini]; kabar(k ? `Lichess mencatat ${sebut(k)} hari ini. Rencana jalan terus besok.` : 'Tercatat. Rencana jalan terus besok.'); }).catch(e => kabar(e.message)); return; }
    const bl = h('input', { type: 'number', id: 'jb', min: 0, max: 200, value: 0, inputmode: 'numeric' }), bz = h('input', { type: 'number', id: 'jz', min: 0, max: 200, value: 0, inputmode: 'numeric' });
    bawah.replaceChildren(h('p', {}, R.aturan.find(a => a.nama === 'Kalau kebablasan').isi + '.'), h('.tiga', { style: { gridTemplateColumns: '1fr 1fr' } }, h('.isian', {}, h('label', { for: 'jb' }, 'Partai bullet'), bl), h('.isian', {}, h('label', { for: 'jz' }, 'Partai blitz'), bz)),
      h('button.tmb.utama', { type: 'button', onclick: () => { const a = Math.max(0, Number(bl.value) || 0), b = Math.max(0, Number(bz.value) || 0), p = isiPemicu(); if (!a && !b) return kabar('Isi jumlah partainya.'); d.close(); ubah(x => { x.godaan.push({ t: new Date().toISOString(), pemicu: p, hasil: 'main', bullet: a, blitz: b }); const c = x.cek[w] = x.cek[w] || {}; c.bullet = (c.bullet || 0) + a; c.blitz = (c.blitz || 0) + b; if (p) catat(x, `Kebablasan (${p})`); }); kabar(`Tercatat di check-in minggu ${w}. Rencana jalan terus besok.`); } }, 'Catat ke check-in')); };
  const bawah = h('.dlg', {}, h('p', {}, h('b', {}, 'Gantinya: '), kaitkan(R.aturan.find(a => a.nama === 'Pengganti saat ingin main').isi + '.')), h('.deret', {}, h('a.tmb', luar('https://lichess.org/training/mix'), 'Buka puzzle campuran')),
    h('.isian', {}, h('label', { for: 'pemicu' }, 'Apa pemicunya?'), chip, bebas), h('.deret', {}, h('button.tmb.utama', { type: 'button', onclick: tahan }, 'Saya tahan'), h('button.tmb', { type: 'button', onclick: jebol }, 'Terlanjur main')));
  const d = dialog('tahan', h('.atasan', {}, h('h2', {}, 'Tahan 10 menit'), h('p', {}, 'Keinginan main biasanya reda sendiri. Tutup Lichess, taruh ponsel, tunggu angkanya habis.'), angka), bawah);
  d.addEventListener('close', () => clearTimeout(t)); detik();
}

/* ---------- Harian ---------- */
const harianS = { mode: 'semua', cari: '', buka: null };
HAL.harian = () => {
  const w0 = mIni(); if (!harianS.buka) harianS.buka = new Set([w0]);
  const daftar = h('div'), MODE = [['semua', 'Semua'], ['belum', 'Belum dicentang'], ['lewat', 'Terlewat'], ['partai', 'Ada partai'], ['sudah', 'Selesai']];
  const cocok = d => { const t = H.tglHari(S, d.n), ok = !!S.hari[d.n]?.ok; if ({ belum: ok, lewat: ok || t >= kini, partai: !d.partai, sudah: !ok }[harianS.mode]) return false; const q = harianS.cari.toLowerCase(); return !q || [H.tugas(S, d.n), d.selesaiKalau, H.namaHari(t), H.tglPanjang(t), S.hari[d.n]?.hasil || '', ...H.tautan(S, d.n).map(x => x.judul)].join(' ').toLowerCase().includes(q); };
  function gambar() {
    const sar = harianS.mode !== 'semua' || harianS.cari; let jml = 0;
    const g = R.minggu.map(({ minggu: w }) => {
      const hr = H.hariMinggu(w), cc = hr.filter(cocok); if (!cc.length) return null; jml += cc.length;
      const c = H.checkin(S, w), m = H.materi(S, w), pos = Array(7).fill('luar'); hr.forEach(d => { pos[H.wd(H.tglHari(S, d.n)) - 1] = S.hari[d.n]?.ok ? 'ok' : ''; });
      const det = h('details.mgg', { 'data-fase': faseKe(w), open: sar ? jml < 40 : harianS.buka.has(w) }, h('summary', {}, h('span.no', { 'aria-label': 'Minggu ' + w }, w), h('div', {}, h('span.judul', {}, m.fokus), h('small', {}, `${H.tglPendek(c.mulai, false)} sampai ${H.tglPendek(H.akhirMinggu(S, w))}`)), c.status ? capStatus(c.status) : h('span'), h('.tujuh', { role: 'img', 'aria-label': `${pos.filter(x => x === 'ok').length} dari ${hr.length} hari selesai` }, pos.map(x => h('i', { class: x }))), rupa('bawah')));
      const isiMinggu = () => { if (det.dataset.isi) return; det.dataset.isi = 1; cc.forEach(d => det.append(barisHari(d))); };
      if (det.open) isiMinggu(); det.addEventListener('toggle', () => { if (det.open) isiMinggu(); if (!sar) det.open ? harianS.buka.add(w) : harianS.buka.delete(w); }); return det;
    }).filter(Boolean);
    daftar.replaceChildren(...(g.length ? g : [h('.kosong', {}, h('h3', {}, 'Tidak ada hari yang cocok'), h('p', {}, harianS.mode === 'lewat' ? 'Belum ada hari yang terlewat. Pertahankan.' : 'Ubah saringan atau kata pencariannya.'))]));
  }
  gambar();
  return [h('.kepala', {}, h('div', {}, h('h1', {}, 'Harian'), h('p', {}, R.catatanTab.harian))),
    h('.saring', {}, h('.pilihan', { role: 'group', 'aria-label': 'Saring hari' }, MODE.map(([id, nama]) => h('button', { type: 'button', 'aria-pressed': String(harianS.mode === id), onclick: e => { harianS.mode = id; e.target.parentNode.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b === e.target))); gambar(); } }, nama))),
      h('input', { type: 'search', 'aria-label': 'Cari di 180 tugas', placeholder: 'Cari: Lucena, garpu, Percasi', value: harianS.cari, oninput: e => { harianS.cari = e.target.value.trim(); gambar(); } })), daftar];
};
function barisHari(d) {
  const n = d.n, t = H.tglHari(S, n), ok = !!S.hari[n]?.ok, teks = H.tugas(S, n).split('\n').map(x => x.replace(/^\d+\) /, '')), id = 'brs' + n;
  const el = h('.brs', { class: 'brs' + (t === kini ? ' kini' : '') }), dalam = h('.brs-isi', { id, hidden: true });
  const buka = h('button.brs-buka', { type: 'button', 'aria-expanded': 'false', 'aria-controls': id, onclick: () => { const y = dalam.hidden; if (y && !dalam.childNodes.length) dalam.append(daftarLangkah(n), ...[tautanHari(n)].filter(Boolean), h('p.syarat', { style: { marginTop: '12px' } }, h('b', {}, 'Selesai kalau: '), d.selesaiKalau), isianHasil(n, 'h' + n), ...[buktiHari(t)].filter(Boolean)); dalam.hidden = !y; buka.setAttribute('aria-expanded', String(y)); } }, h('span', {}, teks[0]), h('small', {}, S.hari[n]?.hasil ? 'Hasil: ' + S.hari[n].hasil : teks.slice(1).join(' ')));
  return isi(el, [h('.brs-atas', {}, h('button.centang', { type: 'button', role: 'checkbox', 'aria-checked': String(ok), 'aria-label': `Selesai, ${H.namaHari(t)} ${H.tglPanjang(t)}`, 'data-fokus': 'c' + n, onclick: () => tandai(n, !S.hari[n]?.ok) }, h('i', {}, cek())), h('time', { datetime: t }, h('b', {}, H.namaHari(t)), ' ', H.tglPendek(t, false)), buka, h('span.mnt', {}, d.menit + ' mnt')), dalam]);
}

/* ---------- Log Partai ---------- */
const pilihS = (id, opsi, nilai, kosongkan, on) => h('select', { id, name: id, onchange: on }, kosongkan !== null ? h('option', { value: '' }, kosongkan) : null, opsi.map(o => h('option', { value: o, selected: o === nilai }, o)));
HAL.log = (a, b) => {
  if (a === 'baru') return borangPartai(null, b); if (a && b === 'ubah') return borangPartai(S.log.find(p => p.id === a)); if (a) return halPartai(S.log.find(p => p.id === a));
  const l = [...S.log].sort((x, y) => y.tanggal.localeCompare(x.tanggal)), belum = l.filter(p => p.dianalisis !== 'Ya').length;
  return [h('.kepala', {}, h('div', {}, h('h1', {}, 'Log Partai'), h('p', {}, R.catatanTab.log)), h('.deret', {}, h('a.tmb.utama', { href: '#/log/baru' }, 'Catat partai'), h('button.tmb', { type: 'button', onclick: e => perbarui(e.target) }, 'Ambil dari Lichess'))),
    l.length ? [h('p', { style: { marginBottom: '12px' } }, `${l.length} partai tercatat. `, belum ? `${belum} belum dianalisis.` : 'Semua sudah dianalisis.'), h('div', {}, l.map(p => h('a.partai-brs', { href: '#/log/' + p.id }, h('span.tg.angka', {}, H.tglPendek(p.tanggal, false)), h('span', { class: 'hsl ' + p.hasil }, p.hasil || '-'), h('div', {}, h('div.p1', {}, h('i', { class: 'warna ' + p.warna }), `${p.warna || 'Warna?'} lawan ${p.lawan || 'tanpa rating'}, ${p.kontrol || '-'}`, p.pembukaan ? `, ${p.pembukaan}` : ''), h('div.p2', {}, p.momen || 'Pelajaran belum ditulis')), h('span.st', {}, p.dianalisis === 'Ya' ? h('span.cap-status', {}, p.penyebab || 'Dianalisis') : h('span.cap-status.awas', {}, 'Belum dianalisis')))))]
      : h('.kosong', {}, h('h3', {}, 'Belum ada partai'), h('p', {}, 'Main 1 partai rapid 15+10, lalu tempel PGN-nya di sini. Tanggal, warna, rating lawan, dan waktu pikir Anda terisi sendiri.'), h('a.tmb.utama', { href: '#/log/baru' }, 'Catat partai pertama'))];
};
async function denganTombol(btn, teks, fn) { const asli = btn.textContent; btn.disabled = true; btn.textContent = teks; try { await fn(); } catch (e) { kabar(e.message); } finally { btn.disabled = false; btn.textContent = asli; } }

/* ---------- sambungan Lichess ---------- */
const butuhNama = () => { if (S.atur.lichess) return false; kabar('Sambungkan akun Lichess dulu.', 'Sambungkan', () => { location.hash = '#/data'; }); return true; };
const idLichess = p => (p.tautan || '').match(/lichess\.org\/(?:game\/)?(\w{8})/)?.[1] || (/^\w{8}$/.test(p.id) ? p.id : null);
let sedangSinkron = null, gagalSinkron = '';
// Membaca akun, bullet dan blitz, partai rapid, lalu puzzle. Hasilnya: jumlah partai baru yang masuk ke log.
function sinkron() {
  if (sedangSinkron) return sedangSinkron;
  const nama = S.atur.lichess;
  return sedangSinkron = (async () => {
    try {
      const l = S.lichess, mulai = S.atur.mulai, ulang = !l.terakhir || !l.sejak || l.sejak > mulai || !l.riwayat, senin = l.terakhir ? H.mulaiMinggu(S, H.mingguKe(S, H.hariIni(new Date(l.terakhir)))) : mulai, sejak = ulang ? mulai : senin;
      const akun = await Lichess.akun(nama), jalan = kini >= mulai, kilat = jalan ? await Lichess.kilat(nama, sejak) : {}, serius = jalan ? await Lichess.serius(nama, sejak) : [], aktif = await Lichess.aktivitas(nama);
      if (S.atur.lichess !== nama) return 0;
      let baru = 0;
      ubah(x => {
        const q = x.lichess, punya = new Set([...x.log.map(idLichess), ...(q.abaikan || [])]);
        for (const d of Object.keys(q.kilat)) if (d >= sejak) delete q.kilat[d];
        Object.assign(q.kilat, kilat); Object.assign(q.aktif, aktif); q.rating = akun.rating; q.sejak = ulang ? mulai : q.sejak; q.riwayat = ulang ? {} : q.riwayat; for (const g of serius) if (g.rating) q.riwayat[g.id] = g.rating; q.terakhir = new Date().toISOString();
        for (const g of serius) if (!punya.has(g.id)) { let i; try { i = Partai.isian(g.pgn, nama); } catch { continue; } baru++; x.log.push({ id: g.id, tanggal: i.tanggal || kini, kontrol: i.kontrol || 'Lainnya', warna: i.warna, lawan: i.lawan, hasil: i.hasil, penyebab: '', momen: '', dianalisis: 'Belum', pembukaan: i.pembukaan, tempat: 'Online', tautan: 'https://lichess.org/' + g.id, pgn: g.pgn }); }
        if (jalan) for (let w = 1; w <= mIni(); w++) H.isiDariLichess(x, w);
        const w = mIni(), rt = H.ratingPatokan(x), c = x.cek[w];
        if (jalan && c && rt && !rt.sementara && (!H.ada(c.rating) || c.asalRating === 'lichess')) { c.rating = rt.rating; c.asalRating = 'lichess'; }
      }, false, true);
      gagalSinkron = ''; return baru;
    } catch (e) { gagalSinkron = e.message; throw e; } finally { sedangSinkron = null; }
  })();
}
// Halaman yang aman digambar ulang tanpa menghapus isian yang belum disimpan
const segarkan = () => { if (!sedangMengisi() && !/^#\/(log\/.|data|fide|materi)/.test(location.hash)) tampil(true); };
function sinkronOtomatis() {
  if (!S.atur.lichess || S.atur.otomatis === false || !navigator.onLine || (S.lichess.terakhir && S.lichess.riwayat && Date.now() - new Date(S.lichess.terakhir) < 6e5)) return;
  sinkron().then(n => { segarkan(); if (n) kabar(`${n} partai rapid baru masuk ke Log Partai. Tulis momen kritisnya dulu, baru buka mesin.`, 'Buka log', () => { location.hash = '#/log'; }); }).catch(segarkan);
}
const perbarui = (btn, lalu) => { if (butuhNama()) return; denganTombol(btn, 'Mengambil...', async () => { const n = await sinkron(); lalu ? lalu(n) : (tampil(true), kabar(n ? `${n} partai baru masuk ke Log Partai.` : 'Sudah yang terbaru.')); }); };
const sebut = l => [l.bullet && `${l.bullet} bullet`, l.blitz && `${l.blitz} blitz`].filter(Boolean).join(' dan ') || 'nol bullet dan blitz';
function pakaiLichess(w) { ubah(x => { H.isiDariLichess(x, w, true); }); const c = S.cek[w]; kabar(`Check-in minggu ${w} memakai angka Lichess: ${c.bullet} bullet, ${c.blitz} blitz.`); }
// Peringatan saat isian sendiri lebih kecil daripada catatan Lichess
function bedaLichess(w) {
  const l = H.selisihLichess(S, w); if (!l) return null; const c = S.cek[w];
  return h('.pesan', { style: { margin: '14px 0 0' } }, h('p', {}, `Lichess mencatat ${sebut(l)} di minggu ${w}. Isian Anda: ${c.bullet ?? 0} bullet, ${c.blitz ?? 0} blitz.`), h('button.tmb.mungil', { type: 'button', style: { marginTop: '8px' }, onclick: () => pakaiLichess(w) }, 'Pakai angka Lichess'));
}
// Bukti latihan satu hari: puzzle, latihan endgame, partai
function buktiHari(t) {
  if (!S.lichess.terakhir || t > kini) return null;
  const k = S.lichess.kilat[t], a = S.lichess.aktif[t] || {}, n = S.log.filter(p => p.tanggal === t && p.tempat !== 'OTB').length;
  const isiB = [a.puzzle && `${a.puzzle.benar + a.puzzle.salah} puzzle, ${a.puzzle.benar} benar`, ...(a.latihan || []).map(x => `Latihan ${x.nama}, ${x.posisi} posisi`), n && `${n} partai serius`, k && k.blitz && `${k.blitz} blitz`, k && k.bullet && `${k.bullet} bullet`].filter(Boolean);
  return isiB.length ? h('.bukti', {}, h('h3', {}, 'Tercatat di Lichess'), h('ul', {}, isiB.map(x => h('li', { class: / (blitz|bullet)$/.test(x) && H.kebablasan(S, t) ? 'langgar' : '' }, x)))) : null;
}
function panelLichess() {
  if (!S.atur.lichess) return h('section', {}, h('h3', {}, 'Sambungkan Lichess'), h('p.redup', { style: { margin: '4px 0 10px' } }, 'Bullet, blitz, puzzle, dan partai rapid terisi sendiri. Tanpa kata sandi.'), formLichess('lcd'));
  const b = H.hariBersih(S, kini), nol = !H.kuotaBlitz(S, mIni()), q = S.lichess, jam = q.terakhir && new Date(q.terakhir), rt = H.ratingPatokan(S), akhirR = H.riwayatRating(S, 'rapid').pop();
  return h('section.lichess', {}, b !== null ? h('p.bersih', {}, h('span.besar', {}, b), h('span', {}, b === 0 ? (nol ? 'Hari ini sudah main bullet atau blitz' : 'Hari ini sudah main bullet') : nol ? 'hari tanpa bullet dan blitz' : 'hari tanpa bullet')) : null,
    rt ? h('p', {}, `Rating rapid ${rt.rating}`, akhirR ? `, ${akhirR.selisih === 0 ? 'tidak berubah' : `${akhirR.selisih > 0 ? 'naik' : 'turun'} ${Math.abs(akhirR.selisih)}`} di partai terakhir. ` : '. ', akhirR ? h('a', { href: '#/ringkasan' }, 'Lihat grafik') : null) : null,
    rt?.sementara ? h('p.kecil.redup', { style: { marginTop: '2px' } }, `Masih sementara (${rt.partai} partai), jadi belum dipakai di check-in.`) : null,
    h('p.kecil.redup', { style: { marginTop: '4px' } }, gagalSinkron && !sedangSinkron ? gagalSinkron + ' ' : '', jam ? `Dari akun ${S.atur.lichess}, ${H.hariIni(jam) === kini ? '' : H.tglPendek(H.hariIni(jam), false) + ' '}pukul ${String(jam.getHours()).padStart(2, '0')}.${String(jam.getMinutes()).padStart(2, '0')}. ` : `Mengambil data ${S.atur.lichess}. `, h('button.sebaris', { type: 'button', onclick: e => perbarui(e.target) }, 'Perbarui')));
}
function formLichess(id) {
  const inp = h('input', { type: 'text', id, value: S.atur.lichess, placeholder: 'Nama pengguna Lichess', autocapitalize: 'off', autocomplete: 'off', spellcheck: 'false', maxlength: 120 });
  return h('form.deret.sambung', { onsubmit: async e => {
    e.preventDefault(); const v = inp.value.trim().replace(/^.*lichess\.org\/@\//, '').replace(/^@/, '').replace(/[/?#].*$/, ''), btn = e.submitter || e.target.querySelector('button');
    if (!/^[\w-]{2,30}$/.test(v)) return kabar('Nama pengguna hanya huruf, angka, garis bawah, dan tanda hubung.');
    denganTombol(btn, 'Menyambungkan...', async () => {
      const a = await Lichess.akun(v);
      ubah(x => { if (x.atur.lichess.toLowerCase() !== a.nama.toLowerCase()) x.lichess = H.kosong().lichess; x.atur.lichess = a.nama; }, false);
      const n = await sinkron(); tampil(true); kabar(`Tersambung ke ${a.nama}.${n ? ` ${n} partai masuk ke Log Partai.` : ''}`);
    });
  } }, h('label.tanya', { for: id }, 'Nama pengguna Lichess'), inp, h('button.tmb.utama', {}, 'Sambungkan'));
}
function borangPartai(p, tgl) {
  const baru = !p, v = p || { tanggal: /^\d{4}-\d\d-\d\d$/.test(tgl || '') ? tgl : kini, kontrol: '15+10', warna: '', hasil: '', penyebab: '', dianalisis: 'Belum', tempat: 'Online' }, pesan = h('div');
  const f = h('form.borang', { onsubmit: e => {
    e.preventDefault(); const g = id => f.elements[id].value.trim(); if (!g('warna') || !g('hasil')) return kabar('Pilih warna dan hasilnya dulu.');
    if (g('pgn')) try { Partai.baca(g('pgn')); } catch (x) { pesan.replaceChildren(h('p.pesan.buruk', {}, x.message)); return; }
    const o = { id: p?.id || 'p' + Date.now().toString(36), tanggal: g('tanggal') || kini, kontrol: g('kontrol'), warna: g('warna'), lawan: Number(g('lawan')) || null, hasil: g('hasil'), penyebab: g('penyebab'), momen: g('momen'), dianalisis: g('dianalisis'), pembukaan: g('pembukaan'), tempat: g('tempat'), tautan: /^https?:\/\//.test(g('tautan')) ? g('tautan') : '', pgn: g('pgn') };
    if (p?.mesin && p.pgn === o.pgn) o.mesin = p.mesin;
    ubah(x => { const i = x.log.findIndex(q => q.id === o.id); i < 0 ? x.log.push(o) : x.log[i] = o; }, false); location.hash = '#/log/' + o.id; kabar(baru ? 'Partai tercatat.' : 'Perubahan disimpan.');
  } });
  const baca = () => {
    const t = f.elements.pgn.value.trim(); if (!t) return kabar('Tempel PGN-nya dulu.');
    try {
      const g = Partai.baca(t), i = Partai.isian(t, S.atur.lichess); for (const k of ['tanggal', 'kontrol', 'warna', 'lawan', 'hasil', 'pembukaan', 'tempat', 'tautan']) if (i[k]) f.elements[k].value = i[k];
      pesan.replaceChildren(h('p.pesan.baik', {}, `Terbaca: ${i.putih} lawan ${i.hitam}, ${Math.ceil(g.langkah.length / 2)} langkah. `, i.warna ? 'Isian di bawah sudah terisi. Tinggal penyebab dan pelajarannya.' : 'Nama Anda tidak ditemukan di PGN ini, jadi pilih warna dan hasilnya sendiri.'));
    } catch (e) { pesan.replaceChildren(h('p.pesan.buruk', {}, e.message)); }
  };
  const k = (kelas, id, label, el) => h('.isian', { class: 'isian ' + kelas }, h('label', { for: id }, label), pasang(el, { id, name: id }));
  isi(f, [
    h('.isian.l12', {}, h('label', { for: 'pgn' }, 'PGN dari Lichess (boleh dilewati)'), h('small', {}, 'Di halaman partai: Bagikan & ekspor, lalu salin PGN. Dengan PGN, partai bisa diputar ulang dan waktu pikir Anda terhitung.'), h('textarea', { id: 'pgn', name: 'pgn', rows: 4, value: v.pgn || '', spellcheck: 'false', placeholder: '[Event "rated rapid game"]' }), h('div', {}, h('button.tmb', { type: 'button', onclick: baca }, 'Baca PGN')), pesan),
    k('', 'tanggal', 'Tanggal', h('input', { type: 'date', value: v.tanggal, required: true })), k('s', 'kontrol', 'Kontrol waktu', pilihS('kontrol', R.pilihan.kontrol, v.kontrol, null)), k('s', 'warna', 'Warna', pilihS('warna', R.pilihan.warna, v.warna, 'Pilih')), k('s', 'hasil', 'Hasil', pilihS('hasil', R.pilihan.hasil, v.hasil, 'Pilih')),
    k('s', 'lawan', 'Rating lawan', h('input', { type: 'number', min: 100, max: 3600, inputmode: 'numeric', value: v.lawan || '' })), k('', 'penyebab', 'Penyebab utama', pilihS('penyebab', R.pilihan.penyebab, v.penyebab, 'Belum tahu')), k('s', 'dianalisis', 'Dianalisis', pilihS('dianalisis', R.pilihan.dianalisis, v.dianalisis, null)), k('s', 'tempat', 'Online / OTB', pilihS('tempat', R.pilihan.tempat, v.tempat, null)),
    k('l12', 'momen', 'Momen kritis & pelajaran (1 kalimat)', h('textarea', { rows: 2, value: v.momen || '', placeholder: 'Langkah berapa, apa yang terlewat, apa yang seharusnya dicek' })), k('l6', 'pembukaan', 'Pembukaan', h('input', { type: 'text', value: v.pembukaan || '' })), k('l6', 'tautan', 'Tautan partai', h('input', { type: 'url', value: v.tautan || '', placeholder: 'https://lichess.org/' })),
    h('.deret.l12', {}, h('button.tmb.utama', {}, 'Simpan partai'), h('a.tmb', { href: p ? '#/log/' + p.id : '#/log' }, 'Batal'), p ? h('button.tmb.merah', { type: 'button', style: { marginLeft: 'auto' }, onclick: () => { const i = S.log.findIndex(q => q.id === p.id), lama = S.log[i], idL = idLichess(lama); ubah(x => { x.log.splice(i, 1); if (idL) x.lichess.abaikan = [...(x.lichess.abaikan || []), idL]; }, false); location.hash = '#/log'; kabar('Partai dihapus.', 'Kembalikan', () => ubah(x => { x.log.splice(i, 0, lama); x.lichess.abaikan = (x.lichess.abaikan || []).filter(q => q !== idL); })); } }, 'Hapus partai') : null)
  ]);
  return [h('.kepala', {}, h('h1', {}, baru ? 'Catat partai' : 'Ubah partai')), h('.lembar', {}, f)];
}
const lihatNilai = new Set();
function halPartai(p) {
  if (!p) return h('.kosong', {}, h('h3', {}, 'Partai ini tidak ada'), h('p', {}, 'Mungkin sudah dihapus, atau tersimpan di perangkat lain.'), h('a.tmb', { href: '#/log' }, 'Kembali ke Log Partai'));
  const simpanP = o => ubah(x => Object.assign(x.log.find(q => q.id === p.id), o), false);
  const momen = h('textarea', { id: 'mm', rows: 3, value: p.momen, placeholder: 'Pilih langkahnya di papan, lalu tulis apa yang terlewat', onchange: e => { const dulu = !!p.momen; simpanP({ momen: e.target.value.trim() }); if (!dulu !== !p.momen) gambar(); } });
  const catatan = h('section.lembar', { style: { marginTop: '20px' } }, h('.borang', {},
    h('.isian.l12', {}, h('label', { for: 'mm' }, 'Momen kritis & pelajaran (1 kalimat)'), momen),
    h('.isian.l6', {}, h('label', { for: 'py' }, 'Penyebab utama'), pilihS('py', R.pilihan.penyebab, p.penyebab, 'Belum tahu', e => { simpanP({ penyebab: e.target.value }); tampil(true); }), R.penyebab.find(x => x.nama === p.penyebab) ? h('small', {}, h('b', {}, 'Obatnya: '), R.penyebab.find(x => x.nama === p.penyebab).obat) : null),
    h('.isian.l6', {}, h('span', {}, 'Dianalisis'), h('button.centang-teks', { type: 'button', role: 'checkbox', 'aria-checked': String(p.dianalisis === 'Ya'), 'data-fokus': 'dn', onclick: () => { simpanP({ dianalisis: p.dianalisis === 'Ya' ? 'Belum' : 'Ya' }); tampil(true); } }, h('span.centang', { 'aria-pressed': String(p.dianalisis === 'Ya'), style: { width: '30px' } }, h('i', {}, cek())), p.dianalisis === 'Ya' ? 'Ya, sudah dianalisis' : 'Belum. Tandai setelah selesai'))));
  const tempat = h('div'), gambar = () => g && tempat.replaceChildren(putarUlang(p, g, momen, simpanP, gambar));
  let g = null, rusak = ''; if (p.pgn) try { g = Partai.baca(p.pgn); } catch (e) { rusak = e.message; }
  gambar();
  return [h('.kepala', {}, h('div', {}, h('a', { href: '#/log' }, 'Log Partai'), h('h1', { style: { marginTop: '4px' } }, h('span', { class: p.hasil }, p.hasil), ` lawan ${p.lawan || '?'}`), h('p', {}, `${H.namaHari(p.tanggal)}, ${H.tglPanjang(p.tanggal)}. ${p.kontrol} sebagai ${p.warna}, ${p.tempat}.`, p.pembukaan ? ` Pembukaan: ${p.pembukaan}.` : '', S.lichess.riwayat?.[p.id] ? ` Rating ${S.lichess.riwayat[p.id].sebelum} menjadi ${S.lichess.riwayat[p.id].sebelum + S.lichess.riwayat[p.id].selisih} (${tanda(S.lichess.riwayat[p.id].selisih)}).` : '')), h('.deret', {}, p.tautan ? h('a.tmb', luar(p.tautan), 'Buka di Lichess') : null, h('a.tmb', { href: `#/log/${p.id}/ubah` }, 'Ubah data'))),
    g ? tempat : h('.kosong', {}, h('h3', {}, rusak ? 'PGN tidak terbaca' : 'Partai ini belum punya PGN'), h('p', {}, rusak || 'Tempel PGN-nya untuk memutar ulang partai, melihat waktu pikir per langkah, dan memeriksanya dengan mesin.'), h('a.tmb.utama', { href: `#/log/${p.id}/ubah` }, 'Tempel PGN')), catatan];
}
const posisiPartai = {};
function putarUlang(p, g, momen, simpanP, gambar) {
  const balik = p.warna === 'Hitam', n = g.langkah.length, terkunci = !p.momen && !lihatNilai.has(p.id), polos = { ...g, langkah: g.langkah.map(l => ({ ...l, nilai: null })) };
  const u = Partai.ulas(terkunci ? polos : g, p.warna, terkunci ? null : p.mesin); let i = posisiPartai[p.id] ?? (u.momen[0]?.i ?? n - 1);
  const wadah = h('div'), kiri = h('div'), graf = h('div'), notasi = h('.notasi', { role: 'group', 'aria-label': 'Daftar langkah' }), info = h('p', { style: { minHeight: '52px', marginTop: '10px' } }), nama = q => q === 'w' ? g.tajuk.White || 'Putih' : g.tajuk.Black || 'Hitam';
  const jamSisi = q => { for (let k = i; k >= 0; k--) if (g.langkah[k].sisi === q && g.langkah[k].jam !== null) return g.langkah[k].jam; return g.jamAwal; }, tj = x => x === null || x === undefined ? '' : `${Math.floor(x / 60)}.${String(Math.floor(x % 60)).padStart(2, '0')}`;
  const btn = g.langkah.map((l, k) => { const m = u.saya.find(x => x.i === k); return h('button', { type: 'button', onclick: () => ke(k) }, h('span', { style: { padding: 0, color: 'inherit', font: 'inherit' } }, l.san, m && m.turun >= 20 ? h('em', { title: m.jenis }, m.jenis === 'Blunder' ? '??' : '?') : null), l.pikir !== null ? h('small', {}, l.pikir + 's') : null); });
  g.langkah.forEach((l, k) => { if (l.sisi === 'w' || k === 0) notasi.append(h('span', {}, l.no)); if (k === 0 && l.sisi === 'b') notasi.append(h('span')); notasi.append(btn[k]); });
  const tm = u.momen.map(m => h('button', { type: 'button', onclick: () => ke(m.i) }, h('b', {}, `${m.no}${m.sisi === 'w' ? '.' : '...'} ${m.san}`), h('span', {}, `${m.jenis}, peluang menang turun ${Math.round(m.turun)}%.`, m.pikir !== null ? ` Dimainkan dalam ${m.pikir} detik.` : '', m.terbaik && m.terbaik !== m.san ? ` Lebih baik ${m.terbaik}.` : '')));
  function ke(k, gulir = true) {
    i = posisiPartai[p.id] = Math.max(-1, Math.min(n - 1, k)); const l = g.langkah[i], m = u.saya.find(x => x.i === i), a = balik ? 'w' : 'b', b = balik ? 'b' : 'w'; let panah = null;
    if (m?.terbaik && m.turun >= 10 && m.terbaik !== m.san) try { const c = new Chess(i ? g.langkah[i - 1].fen : g.awal), t = c.move(m.terbaik); panah = [t.from, t.to]; } catch {}
    kiri.replaceChildren(h('.pemain', {}, nama(a), h('span', {}, tj(jamSisi(a)))), papanCatur(i < 0 ? g.awal : l.fen, { balik, jejak: l ? [l.dari, l.ke] : [], panah }), h('.pemain', {}, nama(b), h('span', {}, tj(jamSisi(b)))));
    btn.forEach((x, q) => q === i ? x.setAttribute('aria-current', 'true') : x.removeAttribute('aria-current')); tm.forEach((x, q) => u.momen[q].i === i ? x.setAttribute('aria-current', 'true') : x.removeAttribute('aria-current'));
    if (gulir && btn[i]) notasi.scrollTop = btn[i].offsetTop - notasi.offsetTop - 110; else if (i < 0) notasi.scrollTop = 0;
    const nl = !terkunci && l ? Partai.tulisNilai(p.mesin?.nilai?.[i] || l.nilai, u.sisi) : '';
    info.replaceChildren(...isi(h('span'), l ? [h('b', {}, `${l.no}${l.sisi === 'w' ? '.' : '...'} ${l.san}`), nl ? ' ' + nl : '', l.pikir !== null ? ` ${l.pikir} detik berpikir.` : '', panah ? ` Panah hijau: ${m.terbaik}, pilihan yang lebih baik.` : ''] : ['Posisi awal']).childNodes);
    graf.replaceChildren(grafikPartai(u, n, i, Math.max(280, graf.clientWidth || 460), ke));
  }
  const pakai = () => { const l = u.saya.filter(x => x.i <= i).pop() || u.saya[0]; if (!l) return; const t = `Langkah ${l.no}${l.sisi === 'w' ? '.' : '...'}${l.san}: `; momen.value = momen.value.trim() ? momen.value.trim() + '\n' + t : t; momen.focus(); momen.setSelectionRange(momen.value.length, momen.value.length); momen.scrollIntoView({ block: 'center', behavior: halus() }); };
  const kem = h('progress', { max: 1, value: 0, 'aria-label': 'Kemajuan pemeriksaan' }), mes = h('div', { style: { marginTop: '16px' } });
  let batal = false;
  const jalankan = async () => {
    mes.replaceChildren(h('p', {}, 'Stockfish memeriksa setiap posisi di perangkat ini. Biasanya di bawah satu menit.'), kem, h('button.tmb.mungil', { type: 'button', style: { marginTop: '8px' }, onclick: () => { batal = true; } }, 'Hentikan'));
    try { const r = await Partai.periksa(g, { kemajuan: x => { kem.value = x; }, batal: () => batal || !wadah.isConnected }); if (r) { simpanP({ mesin: r }); delete posisiPartai[p.id]; if (wadah.isConnected) gambar(); kabar('Pemeriksaan selesai.'); } else if (wadah.isConnected) gambar(); } catch (e) { kabar(e.message); if (wadah.isConnected) gambar(); }
  };
  const adaMesin = !!p.mesin;
  isi(mes, terkunci ? [h('p.pesan', { style: { marginTop: 0 } }, 'Tulis dulu momen kritis menurut Anda sendiri. Penilaian mesin terbuka setelah itu, sesuai aturan hari Sabtu.'), h('.deret', { style: { marginTop: '10px' } }, h('button.tmb', { type: 'button', onclick: pakai }, 'Tulis pelajaran dari langkah ini'), h('button.tmb.tipis', { type: 'button', onclick: () => { lihatNilai.add(p.id); gambar(); } }, 'Buka saja sekarang'))]
    : [h('.deret', {}, h('button.tmb', { type: 'button', onclick: pakai }, 'Tulis pelajaran dari langkah ini'), !adaMesin ? h('button.tmb' + (u.adaNilai ? '' : '.utama'), { type: 'button', onclick: jalankan }, u.adaNilai ? 'Periksa ulang di sini' : 'Periksa dengan mesin') : null)]);
  const kalimat = [u.berjam ? `Setelah pembukaan, ${u.kilat} dari ${u.berjam} langkah Anda dimainkan dalam 4 detik atau kurang.` : '', u.adaNilai && u.kesalahan ? `${u.buruKesalahan} dari ${u.kesalahan} kesalahan besar terjadi pada langkah di bawah 10 detik.` : '', u.sisaJam !== null && u.berjam ? `Sisa jam Anda di akhir partai: ${tj(u.sisaJam)}.` : ''].filter(Boolean).join(' ');
  isi(wadah, [h('section.lembar', {}, h('.ulang', { tabindex: -1 }, h('div', {}, kiri, h('.kendali', {}, [['awal', 'Ke awal', () => ke(-1)], ['kiri', 'Mundur', () => ke(i - 1)], ['kanan', 'Maju', () => ke(i + 1)], ['akhir', 'Ke akhir', () => ke(n - 1)]].map(([t, l, f]) => h('button.tmb', { type: 'button', 'aria-label': l, onclick: f }, rupa(t)))), info),
    h('div', {}, u.momen.length ? [h('h3', {}, 'Momen yang membelokkan partai'), h('.temuan', {}, tm)] : u.adaNilai ? h('h3', {}, 'Tidak ada langkah yang membuang peluang besar') : null, kalimat ? h('p', { style: { marginTop: u.adaNilai ? '16px' : 0 } }, kalimat) : null, notasi, mes)),
    h('.jejakwaktu', {}, h('p.kecil.redup', { style: { marginBottom: '8px' } }, u.adaNilai ? 'Garis atas: peluang menang Anda. ' : '', u.berjam ? [u.adaNilai ? 'Batang bawah: ' : 'Batang: ', 'detik berpikir per langkah. Merah: 4 detik atau kurang setelah pembukaan.'] : ''), graf))]);
  wadah.addEventListener('keydown', e => { if (e.target.tagName === 'TEXTAREA') return; if (e.key === 'ArrowLeft') { e.preventDefault(); ke(i - 1); } if (e.key === 'ArrowRight') { e.preventDefault(); ke(i + 1); } });
  ke(i, false); setTimeout(() => wadah.isConnected && ke(i)); gambarGrafik = () => ke(i, false); return wadah;
}

/* ---------- Check-in ---------- */
HAL.checkin = a => {
  const w = Math.min(26, Math.max(1, Number(a) || mIni())), c0 = { ...H.checkin(S, w), asal: S.cek[w]?.asal }, panel = h('div'), tbody = h('tbody'), lewatMinggu = H.akhirMinggu(S, w) < kini;
  // Hanya status dan tabel yang digambar ulang, supaya kolom yang sedang diisi tidak kehilangan fokus
  const gambar = () => {
    const c = H.checkin(S, w), tunda = ok => ok || (lewatMinggu ? false : null);
    const uji = [['Bullet nol', c.bullet === null ? null : c.bullet === 0, c.bullet ?? '-'], [c.kuotaBlitz ? `Blitz maksimal ${c.kuotaBlitz}` : 'Blitz nol', c.blitz === null ? null : c.blitz <= c.kuotaBlitz, c.blitz ?? '-'], [`Latihan minimal ${koma(c.jamMinimal)} jam`, tunda(c.jam >= c.jamMinimal), koma(c.jam)], [`${c.targetPartai} partai serius`, tunda(c.partai >= c.targetPartai), c.partai], ['Semua partai dianalisis', c.partai ? tunda(c.dianalisis >= c.partai) : null, `${c.dianalisis}/${c.partai}`]];
    const nolKarena = w > 1 && ['Bullet lagi', 'Blitz lewat kuota'].includes(H.checkin(S, w - 1).status) && R.minggu[w - 1].kuotaBlitz;
    panel.replaceChildren(...isi(h('div'), [h('.deret', {}, h('h3', {}, 'Status'), capStatus(c.status)), belumHabis(c), bedaLichess(w), nolKarena ? h('p.pesan', {}, 'Kuota blitz minggu ini nol karena minggu lalu kebablasan.') : null, h('ul.uji', {}, uji.map(([t, ok, v]) => h('li', { class: ok === null ? '' : ok ? 'ya' : 'tidak' }, h('span.t', { role: 'img', 'aria-label': ok === null ? 'Belum' : ok ? 'Terpenuhi' : 'Tidak terpenuhi' }, ok === null ? '' : rupa(ok ? 'cek' : 'silang')), t, h('b', {}, v)))),
      c.targetRating !== null ? h('p', { style: { marginTop: '12px' } }, `Target rating minggu ini ${c.targetRating}. `, c.selisih === null ? '' : c.selisih === 0 ? 'Rating Anda tepat di target.' : `Anda ${Math.abs(c.selisih)} poin ${c.selisih > 0 ? 'di atas' : 'di bawah'}nya.`) : null]).childNodes);
    tbody.replaceChildren(...H.semuaCheckin(S).map(x => h('tr', { class: x.minggu === w ? 'kini' : '' }, h('th', { scope: 'row' }, h('a', { href: '#/checkin/' + x.minggu }, x.minggu)), h('td', { style: { whiteSpace: 'nowrap' } }, H.tglPendek(x.mulai)), h('td', {}, x.status ? capStatus(x.status) : ''), [koma(x.jam), x.bullet, x.blitz, x.kuotaBlitz, x.partai, x.targetPartai, x.dianalisis, x.rating, x.targetRating, x.selisih === null ? '' : tanda(x.selisih)].map(v => h('td.n', {}, v ?? '')), h('td', { style: { minWidth: '150px' } }, x.catatan))));
  };
  gambar();
  const isiC = (k, v) => { ubah(x => { const q = x.cek[w] = { ...(x.cek[w] || {}), [k]: v }; if (k === 'bullet' || k === 'blitz') delete q.asal; if (k === 'rating') delete q.asalRating; }, false); gambar(); };
  const angka = (k, label, maks) => h('.isian', {}, h('label', { for: 'c' + k }, label), h('input', { type: 'number', id: 'c' + k, min: 0, max: maks, inputmode: 'numeric', value: c0[k] ?? '', onchange: e => { const v = e.target.value.trim(), n = v === '' ? null : Math.max(0, Math.min(maks, Math.round(Number(v)) || 0)); e.target.value = n ?? ''; isiC(k, n); } }));
  const dariLichess = e => { if (H.mulaiMinggu(S, w) > kini) return kabar('Minggu ini belum mulai.'); perbarui(e.target, () => { const rt = H.ratingPatokan(S); if (!H.lichessMinggu(S, w)) return kabar('Minggu ini belum terbaca dari Lichess.'); pakaiLichess(w); if (w === mIni() && rt?.sementara) kabar(`Bullet dan blitz terisi. Rating ${rt.rating} belum dipakai karena masih sementara (${rt.partai} partai).`); }); };
  return [h('.kepala', {}, h('div', {}, h('h1', {}, 'Check-in minggu ' + w), h('p', {}, R.catatanTab.checkin)), h('.geser', {}, h('a.tmb', { href: '#/checkin/' + Math.max(1, w - 1), 'aria-label': 'Minggu sebelumnya' }, rupa('kiri')), h('a.tmb', { href: '#/checkin/' + Math.min(26, w + 1), 'aria-label': 'Minggu berikutnya' }, rupa('kanan')))),
    h('section.lembar.cek', {}, h('div', {}, h('.tiga', {}, angka('bullet', 'Partai bullet', 999), angka('blitz', 'Partai blitz', 999), angka('rating', 'Rating Lichess', 3500)), h('.deret', { style: { margin: '14px 0 20px' } }, h('button.tmb', { type: 'button', onclick: dariLichess }, 'Hitung dari Lichess'), h('span.kecil.redup', {}, c0.asal === 'lichess' ? 'Bullet dan blitz terisi dari Lichess.' : '')),
      h('.isian', {}, h('label', { for: 'cc' }, 'Pemicu ingin main bullet / catatan'), h('textarea', { id: 'cc', rows: 3, value: c0.catatan, onchange: e => isiC('catatan', e.target.value.trim()) }))), panel),
    h('section.blok', {}, h('h2', {}, 'Semua minggu'), h('.geserx', { tabindex: 0, role: 'region', 'aria-label': 'Tabel check-in 26 minggu' }, h('table.padat.lengket.angka', {}, h('thead', {}, h('tr', {}, ['Minggu', 'Mulai', 'Status'].map(x => h('th', { scope: 'col' }, x)), ['Jam latihan', 'Partai bullet', 'Partai blitz', 'Kuota blitz', 'Partai serius', 'Target partai', 'Sudah dianalisis', 'Rating Lichess', 'Target rating', 'Selisih rating'].map(x => h('th.n', { scope: 'col' }, x)), h('th', { scope: 'col' }, 'Pemicu / catatan'))), tbody)))];
};

/* ---------- Ringkasan ---------- */
HAL.ringkasan = () => { const atas = h('div'), gambar = () => atas.replaceChildren(...isi(h('div'), isiRingkasan()).childNodes); gambar(); gambarGrafik = gambar; return [atas, pengaturan(gambar)]; };
let jenisRating = null, semuaRiwayat = false;
function bagianRating(W) {
  const adaKlasik = H.riwayatRating(S, 'classical').length > 0, jenis = adaKlasik && jenisRating || 'rapid', l = H.riwayatRating(S, jenis), n = l.length, nama = jenis === 'rapid' ? 'rapid' : 'klasik', ganti = (id, t) => h('button', { type: 'button', 'aria-pressed': String(jenis === id), 'data-fokus': 'jr' + id, onclick: () => { jenisRating = id; semuaRiwayat = false; gambarGrafik?.(); document.querySelector(`[data-fokus="jr${id}"]`)?.focus({ preventScroll: true }); } }, t);
  const awal = n && l[0].sebelum, akhir = n && l[n - 1].sesudah, beda = akhir - awal, baris = [...l].reverse();
  let isiB;
  if (!S.atur.lichess) isiB = h('.kosong', {}, h('h3', {}, 'Sambungkan Lichess dulu'), h('p', {}, 'Rating sesudah setiap partai diambil otomatis dari akun Anda.'), formLichess('lcr'));
  else if (!n) isiB = h('.kosong', {}, h('h3', {}, S.lichess.riwayat ? `Belum ada partai ${nama} rated` : 'Mengambil data dari Lichess'), h('p', {}, 'Partai 15+10 rated masuk ke sini sendiri setelah selesai.'));
  else isiB = [h('.grafik', {}, h('h3', {}, `Mulai ${awal}, sekarang ${akhir}. ${beda === 0 ? 'Sama' : `${beda > 0 ? 'Naik' : 'Turun'} ${Math.abs(beda)}`} dalam ${n} partai.`), h('p', {}, l[n - 1].sementara ? 'Titik kosong: rating masih sementara, jadi naik turunnya besar. Angkanya tenang setelah beberapa belas partai.' : l.some(x => x.sementara) ? 'Titik kosong: rating waktu itu masih sementara.' : 'Setiap titik adalah rating sesudah satu partai.'), grafikPerPartai(l, W, id => { if (S.log.some(p => p.id === id)) location.hash = '#/log/' + id; })),
    h('.geserx', {}, h('table.angka.padat.riwayat', {}, h('thead', {}, h('tr', {}, ['Tanggal', 'Lawan', 'Hasil'].map(x => h('th', { scope: 'col' }, x)), ['Sebelum', 'Perubahan', 'Sesudah'].map(x => h('th.n' + (x === 'Sebelum' ? '.sblm' : ''), { scope: 'col' }, x)))), h('tbody', {}, (semuaRiwayat ? baris : baris.slice(0, 8)).map(x => h('tr', {}, h('td', { style: { whiteSpace: 'nowrap' } }, H.tglPendek(H.hariIni(new Date(x.t)), false)), h('td', {}, S.log.some(p => p.id === x.id) ? h('a', { href: '#/log/' + x.id }, x.lawan) : x.lawan, x.ratingLawan ? ` (${x.ratingLawan})` : ''), h('td', {}, h('b', { class: x.hasil }, x.hasil)), h('td.n.sblm', {}, x.sebelum), h('td.n', {}, h('b', {}, tanda(x.selisih))), h('td.n', {}, x.sesudah)))))),
    n > 8 ? h('button.tmb.mungil', { type: 'button', style: { marginTop: '10px' }, onclick: () => { semuaRiwayat = !semuaRiwayat; gambarGrafik?.(); } }, semuaRiwayat ? 'Tampilkan 8 terakhir' : `Tampilkan semua ${n} partai`) : null];
  return h('section.blok', {}, h('.deret', { style: { justifyContent: 'space-between', marginBottom: '14px' } }, h('h2', {}, 'Rating dari partai ke partai'), adaKlasik && h('.pilihan', { role: 'group', 'aria-label': 'Jenis rating' }, ganti('rapid', 'Rapid'), ganti('classical', 'Klasik'))), isiB);
}
function isiRingkasan() {
  const k = H.skor(S), py = H.penyebab(S), mx = Math.max(1, ...py.map(p => p.jumlah)), W = Math.max(290, lebarUtama() - (innerWidth < 760 ? 0 : 48)), w0 = mIni();
  const kotak = [[k.partai, 'partai serius'], [k.dianalisis === null ? '-' : Math.round(k.dianalisis * 100) + '%', 'sudah dianalisis'], [k.ratingAkhir ?? '-', 'rating terakhir'], [k.lolos, 'minggu berstatus Lolos', '/20'], [k.tanpaBullet, 'minggu tanpa bullet', '/26'], [tanda(k.bersih), 'kemenangan bersih (menang dikurangi kalah)'], [k.bersihPerlu ?? '-', 'kemenangan bersih yang dibutuhkan (perkiraan, 6 poin per partai)'], [S.godaan.filter(g => g.hasil === 'tahan').length, 'kali menahan godaan bullet atau blitz']];
  return [h('.kepala', {}, h('div', {}, h('h1', {}, 'Ringkasan'), h('p', {}, `${R.judul}. ${H.tglPanjang(S.atur.mulai)} sampai ${H.tglPanjang(H.akhirMinggu(S, 26))}.`))), sambutan(),
    h('section', {}, h('h2.tanya', {}, 'Skor sejauh ini'), h('.skor', {}, kotak.map(([a, b, c]) => h('div', {}, h('span.besar', {}, a, c ? h('small', {}, c) : null), h('span', {}, b))))),
    bagianRating(W),
    h('section.blok', {}, h('h2', {}, 'Target dan jam latihan'), H.ada(S.atur.awal) ? h('.grafik', {}, h('h3', {}, 'Rating Lichess tiap check-in'), h('p', {}, `Garis putus-putus: jalur dari ${S.atur.awal} ke ${S.atur.target}. Sumbu bawah: minggu.`), grafikRating(S, W)) : null,
      h('.grafik', { style: { marginTop: '6px' } }, h('h3', {}, 'Jam latihan per minggu'), h('p', {}, `Garis pendek: batas minimal ${Math.round(S.atur.porsi * 100)}% dari rencana.`), grafikJam(S, W))),
    h('section.blok', {}, h('h2', {}, 'Titik evaluasi'), h('.geserx', {}, h('table.tumpuk.angka', {}, h('thead', {}, h('tr', {}, ['Yang harus sudah terjadi', 'Batas'].map(x => h('th', { scope: 'col' }, x)), ['Target partai', 'Partai tercatat', 'Target rating', 'Rating aktual'].map(x => h('th.n', { scope: 'col' }, x)))), h('tbody', {}, H.titikEvaluasi(S).map((t, i, a) => h('tr', { class: w0 <= t.minggu && (i === 0 || w0 > a[i - 1].minggu) ? 'kini' : '' }, h('th', { scope: 'row', style: { fontWeight: 500 } }, h('b', {}, `Minggu ${t.minggu}: `), t.isi), h('td', { 'data-j': 'Batas', style: { whiteSpace: 'nowrap' } }, H.tglPendek(t.batas)), h('td.n', { 'data-j': 'Target partai' }, t.targetPartai), h('td.n', { 'data-j': 'Partai tercatat' }, t.partai), h('td.n', { 'data-j': 'Target rating' }, t.targetRating ?? '-'), h('td.n', { 'data-j': 'Rating aktual' }, t.rating ?? '-'))))))),
    h('section.blok', {}, h('h2', {}, 'Kenapa saya kalah, dan apa obatnya'), h('.geserx', {}, h('table.tumpuk', {}, h('thead', {}, h('tr', {}, ['Penyebab', 'Jumlah partai', 'Obat'].map(x => h('th', { scope: 'col' }, x)))), h('tbody', {}, py.map(p => h('tr', {}, h('th', { scope: 'row', style: { fontWeight: 650 } }, p.nama), h('td', {}, h('.batang-obat', {}, h('b.angka', {}, p.jumlah), h('i', { style: { width: p.jumlah / mx * 100 + '%' } }))), h('td', {}, p.obat)))))))];
}
function pengaturan(gambar) {
  const f = (id, label, el, ket) => h('.isian.l6', {}, h('label', { for: id }, label), pasang(el, { id }), ket ? h('small', {}, ket) : null), set = (k, v) => { ubah(x => { x.atur[k] = v; }, false); gambar(); };
  return h('section.blok', { id: 'pengaturan' }, h('h2', {}, 'Pengaturan'), h('p', {}, 'Boleh diubah kapan saja. Semua target ikut menyesuaikan.'), h('.lembar', {}, h('.borang', {},
    f('awal', 'Rating awal', h('input', { type: 'number', min: 400, max: 3200, inputmode: 'numeric', value: S.atur.awal ?? '', onchange: e => { const v = Number(e.target.value); v >= 400 && v <= 3200 ? set('awal', v) : kabar('Isi rating antara 400 dan 3200.'); } }), 'Rating rapid Lichess di hari pertama.'),
    f('target', 'Target rating', h('input', { type: 'number', min: 500, max: 3300, inputmode: 'numeric', value: S.atur.target, onchange: e => { const v = Number(e.target.value); v >= 500 && v <= 3300 ? set('target', v) : kabar('Isi target antara 500 dan 3300.'); } })),
    f('mulai', 'Tanggal mulai', h('input', { type: 'date', value: S.atur.mulai, onchange: e => e.target.value && set('mulai', e.target.value) }), 'Kalau digeser, geser per 7 hari supaya hari Kamis tetap hari pembukaan.'),
    f('porsi', 'Porsi menit latihan yang harus dicentang per minggu (%)', h('input', { type: 'number', min: 10, max: 100, step: 5, inputmode: 'numeric', value: Math.round(S.atur.porsi * 100), onchange: e => { const v = Number(e.target.value); v >= 10 && v <= 100 ? set('porsi', v / 100) : kabar('Isi antara 10 dan 100.'); } }), 'Di bawah porsi ini statusnya Jam kurang.'))));
}

/* ---------- Rencana ---------- */
HAL.rencana = () => {
  const w0 = nIni() ? mIni() : 0;
  return [h('.kepala', {}, h('div', {}, h('h1', {}, 'Rencana 26 Minggu'), h('p', {}, 'Lima fase, dari berhenti bullet sampai turnamen FIDE pertama.')), w0 > 2 ? h('button.tmb', { type: 'button', onclick: () => document.getElementById('mg' + w0).scrollIntoView({ block: 'center', behavior: halus() }) }, 'Ke minggu ini') : null),
    R.fase.map((nama, i) => { const m = R.minggu.filter(x => x.fase === i + 1); return h('section.fase', { 'data-fase': i + 1 }, h('.fase-kepala', {}, h('h2', {}, `Fase ${i + 1}: ${nama}`), h('span', {}, `Minggu ${m[0].minggu} sampai ${m[m.length - 1].minggu}`)), m.map(({ minggu: w }) => { const x = H.materi(S, w), kb = H.kuotaBlitz(S, w), ok = !!S.rencana[w];
      return h('article.renc', { id: 'mg' + w, class: 'renc' + (w === w0 ? ' kini' : '') }, h('div', {}, h('span.no', {}, w), h('span.tgl', {}, H.tglPendek(H.mulaiMinggu(S, w)))), h('div', {}, h('h3', {}, x.fokus), h('dl', {}, [['Taktik & hitungan', x.temaPuzzle], ['Endgame', x.endgame], ['Strategi & repertoar', x.strategi], ['Aksi FIDE / turnamen', x.aksiFide]].map(([a, b]) => h('div', {}, h('dt', {}, a), h('dd', {}, kaitkan(b)))))),
        h('.kanan', {}, h('div', {}, h('b', {}, H.targetPartai(w)), ' partai serius'), h('div', {}, kb ? [h('b', {}, kb), ' blitz maksimal'] : 'Blitz nol'), h('button.centang-teks', { type: 'button', role: 'checkbox', 'aria-checked': String(ok), 'aria-label': `Minggu ${w} selesai`, 'data-fokus': 'r' + w, onclick: () => ubah(z => { z.rencana[w] = !ok; }) }, h('span.centang', { 'aria-pressed': String(ok), style: { width: '30px' } }, h('i', {}, cek())), 'Selesai'))); })); })];
};

/* ---------- Materi ---------- */
HAL.materi = () => [h('.kepala', {}, h('div', {}, h('h1', {}, 'Materi Mingguan'), h('p', {}, R.pengantarMateri.repertoar), h('p', {}, R.pengantarMateri.polaUmum))),
  R.minggu.map(({ minggu: w }) => { const m = H.materi(S, w), ganti = !!S.materi[w];
    return h('article.renc', { 'data-fase': faseKe(w), class: 'renc' + (w === mIni() && nIni() ? ' kini' : '') }, h('div', {}, h('span.no', {}, w), h('span.tgl', {}, H.tglPendek(H.mulaiMinggu(S, w)))), h('div', {}, h('h3', {}, m.topik), h('dl', {}, [['Yang harus dikuasai', m.dikuasai], ['Fokus saat main', m.fokusMain], ['Tema puzzle (Senin & Rabu)', m.temaPuzzle]].map(([a, b]) => h('div', {}, h('dt', {}, a), h('dd', {}, b))))),
      h('.kanan', {}, m.tautan ? h('a.tmb.mungil', luar(m.tautan), 'Tonton video') : null, h('button.tmb.mungil.tipis', { type: 'button', 'aria-label': `Ganti materi minggu ${w}`, onclick: () => gantiMateri(w) }, ganti ? 'Ganti lagi' : 'Ganti'), ganti ? h('span.kecil.redup', {}, 'Sudah diganti') : null)); })];
function gantiMateri(w) {
  const m = H.materi(S, w), k = [['topik', 'Topik pembukaan (Kamis)'], ['dikuasai', 'Yang harus dikuasai'], ['tautan', 'Tautan'], ['temaPuzzle', 'Tema puzzle (Senin & Rabu)'], ['fokusMain', 'Fokus saat main']];
  const f = h('form.dlg', { onsubmit: e => { e.preventDefault(); const o = {}; k.forEach(([id]) => { const v = f.elements[id].value.trim(); if (v !== (R.minggu[w - 1][id] || '')) o[id] = v; }); if (o.tautan && !/^https?:\/\//.test(o.tautan)) return kabar('Tautan harus diawali https://'); d.close(); ubah(x => { Object.keys(o).length ? x.materi[w] = o : delete x.materi[w]; }); kabar('Materi disimpan. Tugas hari Kamis ikut berubah.'); } }, h('h2', {}, 'Materi minggu ' + w), h('p.redup', {}, 'Topik, target, dan tautan ini dipakai di tugas hari Kamis.'), k.map(([id, l]) => h('.isian', {}, h('label', { for: 'g' + id }, l), h(id === 'tautan' ? 'input' : 'textarea', { id: 'g' + id, name: id, type: id === 'tautan' ? 'url' : null, rows: 2, value: m[id] }))), h('.deret', {}, h('button.tmb.utama', {}, 'Simpan materi'), h('button.tmb', { type: 'button', onclick: () => d.close() }, 'Batal'), S.materi[w] ? h('button.tmb.tipis', { type: 'button', onclick: () => { d.close(); ubah(x => { delete x.materi[w]; }); kabar('Kembali ke materi asli.'); } }, 'Kembalikan yang asli') : null));
  const d = dialog('', f);
}

/* ---------- Jadwal, Cara Pakai ---------- */
const tabel = (kepala, baris, kelas = '') => h('.geserx', {}, h('table.tumpuk', { class: 'tumpuk ' + kelas }, h('thead', {}, h('tr', {}, kepala.map(x => h('th', { scope: 'col' }, x)))), h('tbody', {}, baris.map(b => h('tr', {}, b.map((x, i) => i ? h('td', { 'data-j': kepala[i].length < 9 && typeof x === 'string' ? kepala[i] : null }, x) : h('th', { scope: 'row' }, x)))))));
HAL.jadwal = () => {
  const tot = R.polaMinggu.hari.reduce((a, d) => a + d.menit, 0), paling = Math.max(...R.polaMinggu.hari.map(d => d.menit)), hi = H.namaHari(kini);
  return [h('.kepala', {}, h('div', {}, h('h1', {}, 'Jadwal & Aturan'), h('p', {}, R.polaMinggu.judul, '.'))),
    h('.geserx', {}, h('table.tumpuk.pola', {}, h('thead', {}, h('tr', {}, ['Hari', 'Menit', 'Sesi', 'Cara mengerjakan'].map(x => h('th', { scope: 'col' }, x)))), h('tbody', {}, R.polaMinggu.hari.map(d => h('tr', { class: d.hari === hi ? 'kini' : '' }, h('th', { scope: 'row' }, d.hari), h('td', {}, h('.bar', {}, h('span.angka', {}, d.menit), h('i', { style: { width: d.menit / paling * 100 + '%' } }))), h('td', { style: { fontWeight: 650 } }, d.sesi), h('td', {}, d.cara))), h('tr', {}, h('th', { scope: 'row' }, 'Total'), h('td.angka', {}, tot), h('td', { style: { fontWeight: 650 } }, `${koma(tot / 60)} jam per minggu`), h('td', {}))))),
    h('section.blok', {}, h('h2', {}, 'Aturan lepas dari bullet dan blitz'), tabel(['Aturan', 'Isi'], R.aturan.map(a => [a.nama, kaitkan(a.isi)])), h('.deret', { style: { marginTop: '14px' } }, h('button.tmb.merah', { type: 'button', onclick: bukaTahan }, 'Pengen main bullet?'))),
    h('section.blok', {}, h('h2', {}, 'Rutinitas setiap langkah'), h('.lembar', {}, ritual())),
    h('section.blok', {}, h('h2', {}, 'Buku dan alat (satu per bidang sudah cukup)'), tabel(['Bidang', 'Sumber', 'Catatan'], R.buku.map(b => [b.bidang, b.sumber, b.catatan])))];
};
HAL.cara = () => [h('.kepala', {}, h('h1', {}, R.caraPakai.judul.replace(' planner ini', ' aplikasi ini'))),
  h('section', {}, h('h2', { style: { marginBottom: '14px' } }, 'Yang Anda isi'), tabel(['Kapan', 'Tab', 'Apa yang dilakukan'], R.caraPakai.isi.map(x => [x.kapan, h('a', { href: '#/' + TAB[x.tab] }, x.tab), x.apa]))),
  h('section.blok', {}, h('h2', {}, 'Arti Status di Check-in'), tabel(['Status', 'Artinya'], R.caraPakai.status.map(x => [capStatus(x.status), kaitkan(x.arti)]))),
  h('section.blok', {}, h('h2', {}, 'Kalau jadwal berantakan'), tabel(['Situasi', 'Yang dilakukan'], R.caraPakai.berantakan.map(x => [x.situasi, kaitkan(x.lakukan)]))),
  h('section.blok', {}, h('h2', {}, 'Yang baru dibanding spreadsheet'), tabel(['Fitur', 'Gunanya'], [['Rating dari partai ke partai', 'Grafik dan tabel di Ringkasan: rating sebelum, naik turunnya, dan sesudah setiap partai, diambil dari Lichess'], ['Sinkron HP dan laptop', 'Masuk dengan akun Google yang sama di kedua perangkat, lewat halaman Data & cadangan'], ['Tempel PGN', 'Untuk partai di luar Lichess: isian Log Partai terisi sendiri, partainya bisa diputar ulang, dan waktu pikir tiap langkah terlihat'], ['Periksa dengan mesin', 'Stockfish berjalan di perangkat Anda. Terbuka setelah Anda menulis momen kritis sendiri'], ['Sambungan Lichess', 'Setiap aplikasi dibuka: bullet dan blitz masuk ke Check-in, partai rapid masuk ke Log Partai, dan jumlah puzzle terlihat di tugas harian'], ['Tahan 10 menit', 'Untuk saat ingin main bullet. Pemicunya otomatis masuk ke catatan Check-in'], ['Jam di langkah harian', 'Hitung mundur untuk langkah yang punya durasi, tetap jalan walau pindah halaman']]))];

/* ---------- Jalur FIDE ---------- */
HAL.fide = () => {
  const k = S.fide.kalk, jwb = h('.jwb'), gambar = () => { const r = H.kalkulatorFide(k), angka = typeof r.hasil === 'number'; jwb.className = 'jwb' + (angka ? '' : ' teks'); jwb.replaceChildren(h('p', {}, 'Perkiraan rating pertama'), h('.besar', { role: 'status' }, r.hasil), h('p', {}, r.mentah !== null && r.mentah !== r.hasil ? `Hasil hitungan mentah: ${r.mentah}` : r.mentah !== null ? `Hasil hitungan mentah juga ${r.mentah}` : '')); }; gambar();
  const inp = (id, label, key, a) => h('.isian', {}, h('label', { for: id }, label), h('input', { type: 'number', id, inputmode: 'decimal', value: k[key], ...a, oninput: e => { const v = Number(e.target.value); if (e.target.value !== '' && v >= 0) { S.fide.kalk[key] = v; simpan(); gambar(); } } }));
  return [h('.kepala', {}, h('div', {}, h('h1', {}, 'Jalur FIDE'), h('p', {}, 'Dari belum punya FIDE ID sampai rating pertama terbit.'))),
    h('section', {}, h('h2', { style: { marginBottom: '14px' } }, 'Langkah pendaftaran'), h('div', {}, H.langkahFide(S).map((l, i) => { const telat = !l.ok && l.batas < kini, set = o => ubah(x => { x.fide.langkah[i] = { ...(x.fide.langkah[i] || {}), ...o }; }, 'ok' in o);
      return h('.fide-l', { class: 'fide-l' + (telat ? ' telat' : '') + (l.ok ? ' ok' : '') }, h('button.centang', { type: 'button', role: 'checkbox', 'aria-checked': String(l.ok), 'aria-label': 'Selesai: ' + l.isi, 'data-fokus': 'f' + i, onclick: () => set({ ok: !l.ok }) }, h('i', {}, cek())), h('div', {}, h('.teks', {}, kaitkan(l.isi)), h('input', { type: 'text', 'aria-label': 'Catatan untuk langkah ini', placeholder: 'Catatan', value: l.catatan, onchange: e => set({ catatan: e.target.value.trim() }) })), h('.tgt', {}, l.ok ? 'Selesai' : (telat ? 'Lewat batas ' : 'Batas ') + H.tglPendek(l.batas))); }))),
    cariFide(),
    h('section.blok', {}, h('h2', {}, 'Kalkulator rating FIDE pertama'), h('.kalk', {}, h('div', {}, inp('kp', 'Partai lawan pemain berating', 'partai', { min: 0, max: 99, step: 1 }), inp('kr', 'Rata-rata rating lawan', 'rata', { min: 1000, max: 2900, step: 1 }), inp('ks', 'Skor Anda', 'skor', { min: 0, max: 99, step: .5 })), jwb), h('p.redup', { style: { marginTop: '12px', maxWidth: '72ch' } }, R.fide.catatanKalkulator)),
    h('section.blok', {}, h('h2', {}, R.fide.judulTurnamen), tabel(['Turnamen', 'Tanggal', 'Catatan', 'Sumber'], R.fide.turnamen.map(t => [t.nama, t.tanggal, t.catatan, t.url ? h('a', luar(t.url), t.sumber) : t.sumber]))),
    h('section.blok', {}, h('h2', {}, 'Aturan yang berlaku'), tabel(['Hal', 'Isi', 'Sumber'], R.fide.aturan.map(t => [t.hal, h('span', {}, t.isi), t.url ? h('a', luar(t.url), t.sumber) : t.sumber])))];
};

function cariFide() {
  const inp = h('input', { type: 'search', id: 'cf', placeholder: 'Nama belakang lalu nama depan', maxlength: 60 }), hasil = h('div', { role: 'status' });
  return h('section.blok', {}, h('h2', {}, 'Cari nama di daftar FIDE'), h('p', {}, 'Untuk langkah pertama di atas. Daftarnya diambil dari Lichess, jadi pastikan sekali lagi di ', h('a', luar('https://ratings.fide.com/'), 'ratings.fide.com'), '.'), h('form.deret.sambung', { onsubmit: e => {
    e.preventDefault(); const v = inp.value.trim(); if (v.length < 3) return kabar('Tulis minimal 3 huruf.');
    denganTombol(e.submitter || e.target.querySelector('button'), 'Mencari...', async () => { const l = await Lichess.cariFide(v), id = l.filter(x => x.federation === 'INA').length; hasil.replaceChildren(l.length ? h('div', {}, h('p', { style: { margin: '14px 0 8px' } }, `${l.length} nama ditemukan, ${id} dari Indonesia (INA).`), tabel(['Nama', 'Federasi', 'Lahir', 'Standar', 'FIDE ID'], l.sort((a, b) => (b.federation === 'INA') - (a.federation === 'INA')).map(x => [x.name, x.federation, String(x.year || '-'), String(x.standard || '-'), h('a', luar('https://ratings.fide.com/profile/' + Number(x.id)), String(x.id))]))) : h('p.pesan', {}, `"${v}" tidak ada di daftar ini. Coba satu kata saja, atau urutan nama yang berbeda.`)); });
  } }, h('label.tanya', { for: 'cf' }, 'Nama pemain'), inp, h('button.tmb.utama', {}, 'Cari nama')), hasil);
}

/* ---------- Data & cadangan ---------- */
let pasangan = null; addEventListener('beforeinstallprompt', e => { e.preventDefault(); pasangan = e; if (location.hash === '#/data' && !document.getElementById('tempel')?.value) tampil(true); });
function unduh(nama, isiF, tipe) { const a = h('a', { href: URL.createObjectURL(new Blob([isiF], { type: tipe })), download: nama }); document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); }
const cadangan = () => { const { __rev, ...d } = S; return JSON.stringify(d, null, 1); };
function pulihkan(teks) {
  let x; try { x = H.rapikan(JSON.parse(teks)); } catch (e) { return kabar(e instanceof SyntaxError ? 'Isinya tidak lengkap atau bukan data cadangan. Salin ulang seluruhnya.' : e.message); }
  const lama = cadangan(), punya = sudahMulai() && (Object.keys(S.hari).length || S.log.length);
  const jalan = () => { gantiSemua(x); terapkanTema(); location.hash = '#/'; tampil(); sinkronOtomatis(); kabar(`Data dipulihkan: ${Object.values(S.hari).filter(q => q.ok).length} hari selesai, ${S.log.length} partai.`, punya ? 'Batalkan' : null, () => { gantiSemua(H.rapikan(JSON.parse(lama))); tampil(); }); };
  if (!punya) return jalan();
  const d = dialog('', h('.dlg', {}, h('h2', {}, 'Ganti data di perangkat ini?'), h('p', {}, `Data sekarang (${Object.values(S.hari).filter(q => q.ok).length} hari selesai, ${S.log.length} partai) akan diganti dengan cadangan (${Object.values(x.hari).filter(q => q.ok).length} hari selesai, ${x.log.length} partai).`, Awan.aktif ? ' Perangkat lain yang tersinkron ikut berubah.' : ''), h('.deret', {}, h('button.tmb.utama', { type: 'button', onclick: () => { d.close(); jalan(); } }, 'Ganti data'), h('button.tmb', { type: 'button', onclick: () => d.close() }, 'Batal'))));
}
const csv = b => '\ufeff' + b.map(r => r.map(x => { let t = String(x ?? ''); if (/^[=+\-@\t]/.test(t) && !/^-?\d+([.,]\d+)?$/.test(t)) t = "'" + t; return /[";\n]/.test(t) ? `"${t.replace(/"/g, '""')}"` : t; }).join(';')).join('\r\n');
// Tombol login. SDK dimuat lebih dulu supaya jendela Google tidak diblokir browser HP.
function tombolMasuk(kelas = '.utama') {
  if (Awan.aktif) return null; if (navigator.onLine) Awan.siapkan();
  return h('button.tmb' + kelas, { type: 'button', onclick: e => denganTombol(e.target, 'Membuka Google...', async () => { if (!await Awan.masuk()) return; tampil(); sinkronOtomatis(); kabar(`Tersinkron dengan ${Awan.email}. Lakukan hal yang sama di perangkat lain.`); }) }, 'Masuk dengan Google');
}
function bagianAwan() {
  return h('.lembar', {}, h('h2', {}, 'Sinkron HP dan laptop'), Awan.aktif
    ? [h('p', { style: { margin: '10px 0 2px' } }, 'Masuk sebagai ', h('b', {}, Awan.email), '.'), h('p.awan', { 'data-awan': '', role: 'status' }), h('.deret', { style: { marginTop: '14px' } }, h('button.tmb', { type: 'button', onclick: e => denganTombol(e.target, 'Menyelaraskan...', async () => { await Awan.selaraskan(); if (Awan.galat) throw new Error(Awan.galat); kabar('Semua perangkat sudah sama.'); }) }, 'Selaraskan sekarang'), /Login Google/.test(Awan.galat) ? h('button.tmb.utama', { type: 'button', onclick: e => denganTombol(e.target, 'Membuka Google...', async () => { if (await Awan.masuk()) tampil(true); }) }, 'Masuk lagi') : null, h('button.tmb.tipis', { type: 'button', onclick: () => { Awan.keluar(); tampil(true); kabar('Sinkron dimatikan di perangkat ini. Catatannya tetap ada di sini.'); } }, 'Matikan di perangkat ini'))]
    : [h('p', { style: { margin: '10px 0 14px', maxWidth: '66ch' } }, 'Masuk dengan akun Google yang sama di HP dan laptop. Yang Anda centang di HP muncul juga di laptop, dan sebaliknya. Tanpa internet aplikasi tetap jalan, perubahannya menyusul.'), tombolMasuk()]);
}
HAL.data = () => {
  const tempel = h('textarea', { id: 'tempel', rows: 4, spellcheck: 'false', placeholder: 'Tempel data yang disalin dari perangkat lain' }), berkas = h('input', { type: 'file', accept: '.json,application/json', hidden: true, onchange: async e => { const f = e.target.files[0]; if (f) pulihkan(await f.text()); e.target.value = ''; } });
  const tema = [['ikut', 'Ikut perangkat'], ['terang', 'Terang'], ['gelap', 'Gelap']];
  return [h('.kepala', {}, h('div', {}, h('h1', {}, 'Data & cadangan'), h('p', {}, Awan.aktif ? 'Catatan tersimpan di perangkat ini dan di server Firebase Anda, tidak di GitHub.' : 'Catatan Anda hanya tersimpan di browser ini, tidak di GitHub. Nyalakan sinkron supaya HP dan laptop isinya sama.'))),
    bagianAwan(),
    h('.lembar', { style: { marginTop: '6px' } }, h('h2', {}, 'Cadangan'), h('.borang', { style: { marginTop: '16px' } }, h('div.l6', {}, h('h3', {}, 'Dari perangkat ini'), h('p.redup', { style: { margin: '4px 0 12px' } }, 'Simpan filenya di Google Drive, atau salin dan kirim ke WhatsApp Anda sendiri.'), h('.deret', {}, h('button.tmb.utama', { type: 'button', onclick: () => { unduh(`menuju-2200-${kini}.json`, cadangan(), 'application/json'); kabar('File cadangan diunduh.'); } }, 'Unduh cadangan'), h('button.tmb', { type: 'button', onclick: async () => { try { await navigator.clipboard.writeText(cadangan()); kabar('Data disalin. Tempel di perangkat lain.'); } catch { kabar('Browser menolak menyalin. Pakai Unduh cadangan.'); } } }, 'Salin data'))),
      h('div.l6', {}, h('h3', {}, 'Ke perangkat ini'), h('p.redup', { style: { margin: '4px 0 12px' } }, 'Pilih file cadangan, atau tempel datanya.'), h('.isian', {}, h('label.tanya', { for: 'tempel' }, 'Data dari perangkat lain'), tempel), h('.deret', { style: { marginTop: '10px' } }, h('button.tmb', { type: 'button', onclick: () => tempel.value.trim() ? pulihkan(tempel.value) : kabar('Tempel datanya dulu.') }, 'Pulihkan dari teks'), h('button.tmb', { type: 'button', onclick: () => berkas.click() }, 'Pilih file'), berkas)))),
    h('.lembar', { style: { marginTop: '6px' } }, h('h2', {}, 'Akun Lichess dan tampilan'), h('.borang', { style: { marginTop: '16px' } }, h('.isian.l6', {}, h('span', {}, S.atur.lichess ? `Tersambung ke ${S.atur.lichess}` : 'Nama pengguna Lichess'), formLichess('lc'), h('small', {}, 'Hanya membaca data publik. Tanpa kata sandi, dan aplikasi ini tidak bisa mengubah apa pun di akun Anda.'), S.atur.lichess ? h('button.centang-teks', { type: 'button', role: 'checkbox', 'aria-checked': String(S.atur.otomatis !== false), 'data-fokus': 'ot', onclick: () => ubah(x => { x.atur.otomatis = x.atur.otomatis === false; }) }, h('span.centang', { 'aria-pressed': String(S.atur.otomatis !== false), style: { width: '30px' } }, h('i', {}, cek())), 'Perbarui otomatis saat aplikasi dibuka') : null),
      h('.isian.l6', {}, h('span', {}, 'Tema'), h('.pilihan', { role: 'group', 'aria-label': 'Tema', style: { justifySelf: 'start' } }, tema.map(([id, n]) => h('button', { type: 'button', 'aria-pressed': String(S.atur.tema === id), onclick: () => { ubah(x => { x.atur.tema = id; }, false); terapkanTema(); tampil(true); } }, n)))))),
    h('.lembar', { style: { marginTop: '6px' } }, h('h2', {}, 'Buka di Excel atau pasang di HP'), h('p.redup', { style: { margin: '8px 0 14px', maxWidth: '66ch' } }, 'File CSV bisa dibuka di Excel dan Google Sheets.'), h('.deret', {}, h('button.tmb', { type: 'button', onclick: () => unduh('log-partai.csv', csv([['Tanggal', 'Kontrol waktu', 'Warna', 'Rating lawan', 'Hasil', 'Penyebab utama', 'Momen kritis & pelajaran', 'Dianalisis', 'Pembukaan', 'Online / OTB', 'Tautan partai'], ...S.log.map(p => [p.tanggal, p.kontrol, p.warna, p.lawan, p.hasil, p.penyebab, p.momen, p.dianalisis, p.pembukaan, p.tempat, p.tautan])]), 'text/csv') }, 'Unduh Log Partai'),
      h('button.tmb', { type: 'button', onclick: () => unduh('harian.csv', csv([['Selesai', 'Tanggal', 'Hari', 'Yang dikerjakan', 'Menit', 'Selesai kalau', 'Hasil / catatan', 'Minggu', 'Partai'], ...R.hari.map(d => { const t = H.tglHari(S, d.n); return [S.hari[d.n]?.ok ? 'Ya' : '', t, H.namaHari(t), H.tugas(S, d.n), d.menit, d.selesaiKalau, S.hari[d.n]?.hasil, d.minggu, d.partai]; })]), 'text/csv') }, 'Unduh Harian'),
      h('button.tmb', { type: 'button', onclick: () => unduh('check-in.csv', csv([['Minggu', 'Mulai', 'Jam latihan', 'Partai bullet', 'Partai blitz', 'Rating Lichess', 'Status', 'Kuota blitz', 'Target partai', 'Partai serius', 'Sudah dianalisis', 'Target rating', 'Selisih rating', 'Pemicu / catatan'], ...H.semuaCheckin(S).map(c => [c.minggu, c.mulai, koma(c.jam), c.bullet, c.blitz, c.rating, c.status, c.kuotaBlitz, c.targetPartai, c.partai, c.dianalisis, c.targetRating, c.selisih, c.catatan])]), 'text/csv') }, 'Unduh Check-in'),
      pasangan ? h('button.tmb.utama', { type: 'button', onclick: async () => { pasangan.prompt(); await pasangan.userChoice; pasangan = null; tampil(true); } }, 'Pasang sebagai aplikasi') : null), !pasangan && !matchMedia('(display-mode: standalone)').matches ? h('p.redup', { style: { marginTop: '14px' } }, 'Untuk memasang di HP: buka menu Chrome (titik tiga), lalu pilih Tambahkan ke layar utama.') : null),
    h('section.blok', {}, h('button.tmb.merah', { type: 'button', onclick: () => { const d = dialog('', h('.dlg', {}, h('h2', {}, 'Hapus semua catatan?'), h('p', {}, Awan.aktif ? 'Semua centang, partai, dan check-in di perangkat ini hilang, dan perangkat ini keluar dari sinkron. Catatan di perangkat lain dan di server tetap ada.' : 'Semua centang, partai, dan check-in di browser ini hilang. Unduh cadangan dulu kalau ragu.'), h('.deret', {}, h('button.tmb.merah', { type: 'button', onclick: () => { d.close(); const lama = cadangan(); Awan.keluar(); localStorage.removeItem(KUNCI); S = H.kosong(); S.__rev = 1; bayang = Gabung.potret(S); location.hash = '#/'; tampil(); kabar('Semua catatan dihapus.', 'Kembalikan', () => { S = H.rapikan(JSON.parse(lama)); S.__rev = 1; bayang = Gabung.potret(S); tulis(); tampil(); }); } }, 'Hapus catatan'), h('button.tmb', { type: 'button', onclick: () => d.close() }, 'Batal')))); } }, 'Hapus semua catatan'))];
};

/* ---------- penggerak ---------- */
const utama = document.getElementById('utama');
const lebarUtama = () => { const c = getComputedStyle(utama); return utama.clientWidth - parseFloat(c.paddingLeft) - parseFloat(c.paddingRight); };
function terapkanTema() { const g = S.atur.tema === 'gelap' || (S.atur.tema !== 'terang' && matchMedia('(prefers-color-scheme: dark)').matches); g ? document.documentElement.dataset.tema = 'gelap' : delete document.documentElement.dataset.tema; }
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => { terapkanTema(); warnai(); });
let jalurKini = null, lebarKini = innerWidth;
function tampil(tetap) {
  tutupKiat(); gambarGrafik = null; const [jalur, a, b] = location.hash.replace(/^#\/?/, '').split('/').map(x => { try { return decodeURIComponent(x); } catch { return ''; } }), id = Object.hasOwn(HAL, jalur) ? jalur : '';
  const y = scrollY, fk = document.activeElement?.dataset?.fokus, buka = tetap ? [...utama.querySelectorAll('.brs-isi:not([hidden])')].map(x => x.id) : [];
  menu(id); utama.className = id === '' || id === 'hari' ? 'depan' : ''; utama.replaceChildren(...isi(h('div'), [HAL[id](a, b)]).childNodes);
  document.title = (MENU.find(m => m[0] === (id === 'hari' ? '' : id))?.[1] || 'Hari ini') + ' | Menuju 2200';
  buka.forEach(x => document.querySelector(`[aria-controls="${x}"]`)?.click());
  if (tetap) { scrollTo(0, y); if (fk) utama.querySelector(`[data-fokus="${fk}"]`)?.focus({ preventScroll: true }); } else if (jalurKini !== null) { scrollTo(0, 0); utama.focus({ preventScroll: true }); }
  jalurKini = location.hash; Awan.gambar();
}
addEventListener('hashchange', () => { const dr = /^#\/hari(\/|$)|^#\/?$/, papanSaja = dr.test(jalurKini || '#/') && dr.test(location.hash || '#/'); tampil(papanSaja); });
// Saat layar diputar hanya grafik yang digambar ulang. Isian yang belum disimpan tidak boleh hilang.
addEventListener('resize', () => { if (Math.abs(innerWidth - lebarKini) > 8) { lebarKini = innerWidth; gambarGrafik?.(); } });
// Ganti hari: kalau aplikasi dibiarkan terbuka lewat tengah malam, pion pindah sendiri
const cekHari = () => { const t = H.hariIni(); if (t !== kini) { kini = t; if (!sedangMengisi()) tampil(true); } };
setInterval(cekHari, 60000); document.addEventListener('visibilitychange', () => { if (!document.hidden) { cekHari(); sinkronOtomatis(); } });
try { const p = Number(localStorage.getItem('menuju2200.pion')); if (p >= 1 && p <= 180) pionTerakhir = p; } catch {}
terapkanTema(); tampil(); Jam.gambar();
(Awan.aktif && navigator.onLine ? Awan.selaraskan() : Promise.resolve()).then(sinkronOtomatis); // catatan perangkat lain dulu, baru Lichess
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => {});
