// ============================================================
//  AWAN: menyamakan catatan antar perangkat lewat Firebase (project "kasir-usaha").
//  Catatan tetap disimpan di perangkat dulu, jadi aplikasi jalan tanpa internet.
//  Isi server: catur/{akun} untuk semua butir kecil, catur/{akun}/partai/{id} untuk partai.
//  Kunci di CONFIG memang boleh terlihat umum. Yang menjaga data adalah login Google dan aturan Firestore.
// ============================================================
const Awan = (() => {
  const K = 'menuju2200.awan';
  const CONFIG = { apiKey: 'AIzaSyDhBWamVyb09mN3xOH6o0BgM4plzGIUtyY', authDomain: 'kasir-usaha-92940.firebaseapp.com', projectId: 'kasir-usaha-92940', appId: '1:625136089977:web:a3aa47dc70674ca4d00da8' };
  const kosong = () => ({ aktif: false, email: '', uid: '', tahu: {}, sampai: 0, terakhir: null });
  let m = kosong(), auth, db, user = null, galat = '', jalan = null, lagi = false, tunda = null, siapP = null;
  const bacaMeta = () => { try { m = { ...kosong(), ...JSON.parse(localStorage.getItem(K) || '{}') }; } catch { m = kosong(); } };
  const simpanMeta = () => { try { localStorage.setItem(K, JSON.stringify(m)); } catch {} };
  bacaMeta();

  const muatSdk = () => window.FB ? Promise.resolve() : new Promise((ok, gagal) => { const s = document.createElement('script'); s.src = 'vendor/firebase-lite.js?v=5'; s.onload = ok; s.onerror = () => gagal(new Error('Bagian sinkron gagal dimuat. Periksa internet, lalu coba lagi.')); document.head.append(s); });
  // Nama 'catur' memisahkan login ini dari login aplikasi kasir di browser yang sama
  function siap() {
    return siapP = siapP || (async () => {
      await muatSdk();
      const app = FB.initializeApp(CONFIG, 'catur');
      auth = FB.initializeAuth(app, { persistence: [FB.indexedDBLocalPersistence, FB.browserLocalPersistence], ...(m.aktif ? {} : { popupRedirectResolver: FB.browserPopupRedirectResolver }) });
      db = FB.getFirestore(app); await auth.authStateReady(); user = auth.currentUser;
    })().catch(e => { siapP = null; throw e; });
  }
  const pesan = e => {
    const c = String(e?.code || '');
    if (/permission-denied/.test(c)) return 'Server menolak akun ini. Pastikan aturan Firebase sudah dipasang dan akun Google-nya benar.';
    if (/unavailable|network|failed-precondition|aborted/.test(c) || !navigator.onLine || e instanceof TypeError || /fetch|network/i.test(e?.message || '')) return 'Belum tersambung ke server. Dicoba lagi sendiri.';
    if (/resource-exhausted/.test(c)) return 'Kuota gratis Firebase hari ini habis. Lanjut sendiri besok.';
    return e?.message || 'Sinkron gagal.';
  };

  async function masuk() {
    await siap();
    const p = new FB.GoogleAuthProvider(); p.setCustomParameters({ prompt: 'select_account' });
    let h; try { h = await FB.signInWithPopup(auth, p, FB.browserPopupRedirectResolver); }
    catch (e) {
      const c = String(e?.code || '');
      if (/popup-closed-by-user|cancelled-popup/.test(c)) return false;
      if (/popup-blocked/.test(c)) throw new Error('Jendela login diblokir browser. Izinkan pop-up untuk situs ini, lalu coba lagi.');
      if (/network/.test(c)) throw new Error('Google tidak bisa dihubungi. Periksa internet, lalu coba lagi.');
      throw new Error('Login gagal (' + (c || e.message) + ').');
    }
    user = h.user; if (m.uid !== user.uid) m = kosong();
    Object.assign(m, { aktif: true, uid: user.uid, email: user.email }); simpanMeta(); galat = '';
    await selaraskan(); if (galat) throw new Error(galat); return true;
  }
  async function keluar() { clearTimeout(tunda); m = kosong(); simpanMeta(); galat = ''; user = null; gambar(); try { await siap(); await FB.signOut(auth); } catch {} }

  // Satu putaran: ambil perubahan dari server, gabungkan, lalu kirim yang lebih baru di sini
  function selaraskan() {
    if (!m.aktif) return Promise.resolve();
    if (jalan) { lagi = true; return jalan; }
    jalan = (async () => {
      await null; // supaya "jalan" sudah terisi sebelum blok finally mengosongkannya
      try {
        if (!navigator.onLine) throw Object.assign(new Error(), { code: 'unavailable' });
        await siap(); if (!user) { galat = 'Login Google sudah berakhir. Masuk lagi untuk melanjutkan sinkron.'; return; }
        const utama = FB.doc(db, 'catur', user.uid), kol = FB.collection(db, 'catur', user.uid, 'partai');
        const a = await FB.getDoc(utama), b = await FB.getDocs(m.sampai ? FB.query(kol, FB.where('s', '>', FB.Timestamp.fromMillis(m.sampai - 60000))) : kol);
        if (!m.aktif) return;
        const jauh = { ...(a.data()?.e || {}) }; let sampai = m.sampai;
        b.forEach(d => { const x = d.data(); jauh['partai.' + decodeURIComponent(d.id)] = { t: x.t, v: x.v }; if (x.s) sampai = Math.max(sampai, x.s.toMillis()); });
        const n = Gabung.terima(S, jauh); simpanGabungan();
        for (const [k, r] of Object.entries(jauh)) m.tahu[k] = Math.max(m.tahu[k] || 0, r.t);
        m.sampai = sampai; simpanMeta(); if (n) segarkan();
        // kirim, paling banyak 80 partai sekali jalan
        for (let putaran = 0; putaran < 20; putaran++) {
          const kt = Gabung.kotor(S, m.tahu); if (!kt.length || !m.aktif) break;
          const partai = kt.filter(k => k.startsWith('partai.')).slice(0, 80), kecil = kt.filter(k => !k.startsWith('partai.')), kirim = Gabung.bungkus(S, [...kecil, ...partai]), ref = k => FB.doc(kol, encodeURIComponent(k.slice(7)));
          await FB.runTransaction(db, async tx => {
            const u = (await tx.get(utama)).data()?.e || {}, ps = await Promise.all(partai.map(k => tx.get(ref(k)))), e = {};
            for (const k of kecil) if ((u[k]?.t || 0) < kirim[k].t) e[k] = kirim[k]; else lagi = true;
            if (kecil.length) tx.set(utama, { e, s: FB.serverTimestamp() }, { merge: true });
            partai.forEach((k, i) => { if ((ps[i].data()?.t || 0) < kirim[k].t) tx.set(ref(k), { ...kirim[k], s: FB.serverTimestamp() }); else lagi = true; });
          });
          for (const k of Object.keys(kirim)) m.tahu[k] = kirim[k].t; simpanMeta();
        }
        galat = ''; m.terakhir = new Date().toISOString(); simpanMeta();
      } catch (e) { galat = pesan(e); } finally { jalan = null; gambar(); if (lagi) { lagi = false; jadwalkan(1500); } }
    })();
    gambar(); return jalan;
  }
  const jadwalkan = ms => { if (!m.aktif) return; clearTimeout(tunda); tunda = setTimeout(selaraskan, ms); };
  const berubah = () => { if (m.aktif) { jadwalkan(2500); gambar(); } }; // dipanggil setiap catatan disimpan

  const jamT = t => { const d = new Date(t); return `${Hitung.hariIni(d) === Hitung.hariIni() ? 'pukul ' : Hitung.tglPendek(Hitung.hariIni(d), false) + ' pukul '}${String(d.getHours()).padStart(2, '0')}.${String(d.getMinutes()).padStart(2, '0')}`; };
  function teks() {
    if (!m.aktif) return ''; const n = Gabung.kotor(S, m.tahu).length;
    if (jalan) return 'Menyelaraskan...'; if (galat) return galat; if (n) return `${n} perubahan menunggu dikirim.`;
    return m.terakhir ? `Tersinkron ${jamT(m.terakhir)}` : 'Menunggu sambungan.';
  }
  const gambar = () => document.querySelectorAll('[data-awan]').forEach(e => { e.textContent = teks(); e.classList.toggle('galat', !!galat && !jalan); });

  // Selama aplikasi terlihat, periksa server tiap 45 detik; juga saat kembali dibuka dan saat internet kembali
  setInterval(() => { if (m.aktif && !document.hidden && !jalan) selaraskan(); }, 45000);
  document.addEventListener('visibilitychange', () => { if (m.aktif && (!document.hidden || Gabung.kotor(S, m.tahu).length)) selaraskan(); });
  addEventListener('online', () => jadwalkan(300));
  addEventListener('storage', e => { if (e.key === K) { bacaMeta(); gambar(); } });

  return { masuk, keluar, selaraskan, berubah, teks, gambar, siapkan: () => siap().catch(() => {}), get aktif() { return m.aktif; }, get email() { return m.email; }, get galat() { return galat; } };
})();
