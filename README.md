# Menuju 2200

Planner dan tracker catur 26 minggu (30 Desember 2026 sampai 27 Juni 2027): 2200 Lichess dan rating FIDE pertama.

Aplikasi web statis tanpa server. Buka `index.html` lewat GitHub Pages, lalu pasang di HP dari menu Chrome, "Tambahkan ke layar utama". Setelah dibuka sekali, aplikasi jalan tanpa internet.

## Data

Centang, hasil, log partai, dan check-in tersimpan di browser. Tidak ada catatan pribadi di repo ini. Cadangan: halaman **Data & cadangan**.

Sinkron antar perangkat (pilihan) memakai Firebase, project `kasir-usaha-92940`, koleksi `catur`. Masuk dengan akun Google yang sama di setiap perangkat. Kalau hal yang sama diubah di dua perangkat, yang terakhir diubah yang dipakai. Aturan Firestore harus mengizinkan koleksi `catur` hanya untuk pemiliknya.

## Sambungan Lichess

Isi nama pengguna sekali di beranda atau halaman **Data & cadangan**. Setiap aplikasi dibuka (paling sering 10 menit sekali), aplikasi membaca [API publik Lichess](https://lichess.org/api): jumlah bullet dan blitz, partai rapid dan klasik beserta PGN, rating, serta puzzle dan latihan per hari. Tanpa kata sandi atau token, dan tidak bisa mengubah apa pun di akun. Angka yang diketik sendiri tidak ditimpa.

## Mengubah isi rencana

| File | Isi |
| --- | --- |
| `js/data-rencana.js` | 180 tugas harian, 26 minggu, materi, aturan, jalur FIDE |
| `js/hitung.js` | Semua rumus: status check-in, target rating, kalkulator FIDE |
| `js/partai.js` | Pembaca PGN, waktu pikir, pemeriksaan Stockfish |
| `js/gabung.js` | Menggabungkan catatan dua perangkat |
| `js/awan.js` | Login Google dan sinkron Firebase |
| `js/lichess.js` | Mengambil jumlah partai dan rating dari API publik Lichess |
| `js/app.js` | Halaman-halaman |
| `css/gaya.css` | Tampilan |

Setiap kali mengubah file, naikkan `VERSI` di `sw.js` dan semua angka `?v=` di `index.html` (serta satu di `js/awan.js`), supaya HP mengambil versi baru dan tidak mencampur file lama.

## Lisensi pihak ketiga

- Stockfish.js 10.0.2 (`vendor/stockfish.js`, `vendor/stockfish.wasm`): GPL-3.0. Kode sumber: https://github.com/nmrugg/stockfish.js
- Firebase JS SDK 13.5.1 (`vendor/firebase-lite.js`): Apache-2.0, Google LLC. https://github.com/firebase/firebase-js-sdk
- chess.js 1.4.0 (`vendor/chess.min.js`): BSD-2-Clause, Jeff Hlywa. https://github.com/jhlywa/chess.js
- Buah catur (`vendor/buah.js`): Cburnett dan Rfc1394 (Wikimedia Commons), CC BY-SA 3.0, versi cm-chessboard oleh shaack.
- Sofia Sans dan Sofia Sans Extra Condensed (`fonts/`): SIL Open Font License 1.1, Lettersoup.
