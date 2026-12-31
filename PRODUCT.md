# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Satu pemain catur klub yang menjalankan rencana latihannya sendiri. Aplikasi paling sering terbuka di laptop saat latihan, di samping Lichess dan papan. HP dipakai juga, untuk melihat tugas dan mencentangnya.

## Product Purpose

Planner dan tracker catur 26 minggu (180 hari): dari berhenti main bullet sampai 2200 Lichess dan rating FIDE pertama. Berhasil kalau tugas hari ini jelas, dikerjakan, dan tercatat, setiap hari.

## Positioning

Rencana 180 hari digambar sebagai 180 petak. Satu bidak maju satu petak setiap hari sampai promosi di 2200. Aplikasi juga menahan godaan bullet dan blitz, dan membuka penilaian mesin hanya setelah pemain menulis momen kritisnya sendiri.

## Operating Context

- Harian: kerjakan langkah, jalankan jam sesi, centang, tulis hasil.
- Setelah partai: log terisi dari Lichess atau PGN, tulis pelajaran, baru periksa dengan mesin.
- Minggu malam: check-in berisi tiga angka, status dihitung sendiri.
- Saat tergoda: Tahan 10 menit.

## Capabilities and Constraints

- Web statis tanpa server dan tanpa proses build, di GitHub Pages, jalan tanpa internet lewat service worker.
- Catatan pengguna ada di localStorage (`menuju2200.v1`), pilihan sinkron lewat Firebase. Bentuk datanya tidak boleh berubah.
- Isi rencana (`js/data-rencana.js`), rumus (`js/hitung.js`), dan semua teks tidak diubah oleh pekerjaan tampilan.
- Kebijakan keamanan (CSP) hanya mengizinkan berkas dari situs ini: huruf dan gambar harus disimpan sendiri.
- Setiap perubahan berkas menaikkan `VERSI` di `sw.js` dan semua angka `?v=`.
- Bahasa antarmuka: Indonesia.

## Brand Commitments

- Nama: Menuju 2200.
- Papan 180 petak dengan bidak yang maju wajib tetap ada.

## Evidence on Hand

- 180 tugas harian, 26 minggu materi, aturan, dan jalur FIDE di `js/data-rencana.js`.
- Tidak ada testimoni, pelanggan, atau angka pemasaran. Jangan dibuat.

## Product Principles

1. Tugas hari ini adalah hal pertama yang terlihat.
2. Perjalanan selalu terasa dekat, tetapi mendukung tugas, bukan mendahuluinya.
3. Mencatat harus lebih cepat daripada menunda.
4. Jujur soal kebablasan, tanpa menghukum.

## Accessibility & Inclusion

Bisa dipakai penuh dengan keyboard, menghormati pengaturan gerak dikurangi, dan punya tema terang serta gelap.
