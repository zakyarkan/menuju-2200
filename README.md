# Menuju 2200

Planner dan tracker catur 26 minggu (30 Desember 2026 sampai 27 Juni 2027): 2200 Lichess dan rating FIDE pertama.

Aplikasi web statis tanpa server. Buka `index.html` lewat GitHub Pages, lalu pasang di HP dari menu Chrome, "Tambahkan ke layar utama". Setelah dibuka sekali, aplikasi jalan tanpa internet.

## Data

Centang, hasil, log partai, dan check-in tersimpan di browser masing-masing perangkat. Tidak ada catatan pribadi di repo ini. Pindah perangkat atau membuat cadangan: halaman **Data & cadangan**.

## Mengubah isi rencana

| File | Isi |
| --- | --- |
| `js/data-rencana.js` | 180 tugas harian, 26 minggu, materi, aturan, jalur FIDE |
| `js/hitung.js` | Semua rumus: status check-in, target rating, kalkulator FIDE |
| `js/partai.js` | Pembaca PGN, waktu pikir, pemeriksaan Stockfish |
| `js/lichess.js` | Mengambil jumlah partai dan rating dari API publik Lichess |
| `js/app.js` | Halaman-halaman |
| `css/gaya.css` | Tampilan |

Setiap kali mengubah file, naikkan `VERSI` di `sw.js` supaya HP mengambil versi baru.

## Lisensi pihak ketiga

- Stockfish.js 10.0.2 (`vendor/stockfish.js`, `vendor/stockfish.wasm`): GPL-3.0. Kode sumber: https://github.com/nmrugg/stockfish.js
- chess.js 1.4.0 (`vendor/chess.min.js`): BSD-2-Clause, Jeff Hlywa. https://github.com/jhlywa/chess.js
- Buah catur (`vendor/buah.js`): Cburnett dan Rfc1394 (Wikimedia Commons), CC BY-SA 3.0, versi cm-chessboard oleh shaack.
- Sofia Sans dan Sofia Sans Extra Condensed (`fonts/`): SIL Open Font License 1.1, Lettersoup.
