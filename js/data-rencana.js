// ============================================================
//  ISI RENCANA 26 MINGGU (disalin utuh dari spreadsheet)
//  Mau mengubah tugas, materi, atau aturan? Ubah teks di sini saja.
//  - hari[]   : 180 tugas harian. "pembukaan" berarti teksnya dirangkai dari materi minggu itu.
//  - minggu[] : fokus, endgame, strategi, aksi FIDE, kuota blitz, dan materi pembukaan.
//  Isian Anda (centang, hasil, log partai) TIDAK ada di file ini. Itu tersimpan di browser.
// ============================================================
const RENCANA = {
"hari": [
  {"n": 1, "minggu": 1, "hari": "Rabu", "menit": 60, "partai": 0, "selesaiKalau": "Skor puzzle (x/20) tertulis di kolom Hasil", "tugas": "1) Hapus aplikasi catur dari ponsel. Mulai hari ini bullet dan blitz nol.\n2) Tulis rating rapid Lichess Anda di tab Ringkasan (bagian Pengaturan, Rating awal).\n3) Tes awal: 20 puzzle campuran tingkat Normal, tanpa timer.\n4) Tes endgame: kerjakan Opposition dan Basic Rook Endgames, catat posisi yang gagal.", "tautan": [{"judul": "Puzzle campuran", "url": "https://lichess.org/training"}, {"judul": "Latihan Opposition", "url": "https://lichess.org/practice/pawn-endgames/practicestnamopposition/A4ujYOer"}, {"judul": "Latihan Basic Rook Endgames", "url": "https://lichess.org/practice/rook-endgames/practicestnambasicrookendgames/pqUSUw8Y"}]},
  {"n": 2, "minggu": 1, "hari": "Kamis", "menit": 60, "partai": 1, "selesaiKalau": "1 baris Log Partai terisi", "tugas": "1) Main 1 partai rapid 15+10 rated.\n2) Sebelum membuka mesin, tulis 2 momen saat Anda paling ragu.\n3) Isi baris pertama di tab Log Partai.", "tautan": [{"judul": "Main rapid di Lichess", "url": "https://lichess.org/"}]},
  {"n": 3, "minggu": 1, "hari": "Jumat", "menit": 10, "partai": 0, "selesaiKalau": "Tahu apakah sudah punya FIDE ID", "tugas": "Libur main.\n10 menit admin: cari nama Anda di ratings.fide.com.", "tautan": [{"judul": "FIDE Ratings", "url": "https://ratings.fide.com/"}]},
  {"n": 4, "minggu": 1, "hari": "Sabtu", "menit": 150, "partai": 1, "selesaiKalau": "Catatan analisis sendiri selesai sebelum mesin dibuka", "tugas": "1) Main 1 partai panjang 30+20, ponsel di ruang lain. Fokus: jangan melangkah sebelum tahu ancaman lawan.\n2) Analisis 40 menit tanpa mesin: tulis varian yang Anda hitung.\n3) Isi Log Partai.", "tautan": [{"judul": "Main rapid di Lichess", "url": "https://lichess.org/"}]},
  {"n": 5, "minggu": 1, "hari": "Minggu", "menit": 75, "partai": 0, "selesaiKalau": "3 kebocoran terbesar tertulis", "tugas": "1) Periksa 2 partai minggu ini dengan mesin, isi pelajarannya di Log Partai, ubah Dianalisis jadi Ya.\n2) Buka 10 kekalahan rapid terakhir, beri masing-masing satu penyebab dari daftar di Log Partai.\n3) Tulis 3 penyebab terbanyak di kolom Hasil.\n4) Isi tab Check-in baris minggu 1.", "tautan": [{"judul": "Buka Lichess, lihat partai Anda", "url": "https://lichess.org/"}, {"judul": "Papan analisis Lichess", "url": "https://lichess.org/analysis"}]},
  {"n": 6, "minggu": 2, "hari": "Senin", "menit": 60, "partai": 0, "selesaiKalau": "4 varian tertulis, skor x/4 di kolom Hasil", "tugas": "1) 10 menit: 10 puzzle buah gantung sebagai pemanasan.\n2) 40 menit: 4 puzzle varian panjang tingkat Harder, 10 menit per posisi. Tulis varian di kertas sebelum menggerakkan buah.\n3) Catat berapa dari 4 yang benar.", "tautan": [{"judul": "Puzzle buah gantung", "url": "https://lichess.org/training/hangingPiece"}, {"judul": "Puzzle varian panjang", "url": "https://lichess.org/training/long"}]},
  {"n": 7, "minggu": 2, "hari": "Selasa", "menit": 90, "partai": 2, "selesaiKalau": "2 baris Log Partai terisi", "tugas": "1) Baca pelajaran terakhir di Log Partai (2 menit).\n2) Main 1 partai rapid 15+10. Fokus: cek skak, makan, dan ancaman sebelum setiap langkah.\n3) Tulis 2 momen kritis tanpa mesin.\n4) Main partai kedua 15+10, lalu isi 2 baris Log Partai.", "tautan": [{"judul": "Main rapid di Lichess", "url": "https://lichess.org/"}]},
  {"n": 8, "minggu": 2, "hari": "Rabu", "menit": 60, "partai": 0, "selesaiKalau": "Posisi endgame dimenangkan/ditahan 2 kali beruntun", "tugas": "1) 10 menit: 10 puzzle buah gantung.\n2) 30 menit endgame: bidak benteng di baris ke-7. Buka tautannya, lalu coba menangkan posisi yang sama lawan komputer.\n3) 15 menit: ulangi posisi yang gagal di tes 30 Desember.", "tautan": [{"judul": "Latihan 7th-Rank Rook Pawn", "url": "https://lichess.org/practice/pawn-endgames/practicestnam7thrankrookpawn/pt20yRkT"}, {"judul": "Latihan Key Squares", "url": "https://lichess.org/practice/pawn-endgames/practicestnamkeysquares/xebrDvFe"}]},
  {"n": 9, "minggu": 2, "hari": "Kamis", "menit": 75, "partai": 1, "selesaiKalau": "3 kalimat rencana tertulis, 1 baris Log Partai", "pembukaan": "penuh", "tautan": [{"materi": true, "judul": "Video pembukaan minggu ini"}, {"judul": "Main rapid di Lichess", "url": "https://lichess.org/"}]},
  {"n": 10, "minggu": 2, "hari": "Jumat", "menit": 10, "partai": 0, "selesaiKalau": "Admin selesai, bullet nol", "tugas": "Libur latihan. Kuota blitz minggu ini nol.\n10 menit admin: hubungi Percasi kota/provinsi, tanya syarat dan biaya FIDE ID.", "tautan": []},
  {"n": 11, "minggu": 2, "hari": "Sabtu", "menit": 150, "partai": 1, "selesaiKalau": "Catatan analisis sendiri selesai sebelum mesin dibuka", "tugas": "1) Main 1 partai panjang 30+20. Fokus: cek skak, makan, dan ancaman sebelum setiap langkah.\n2) Analisis 40 menit tanpa mesin: tulis varian yang Anda hitung dan titik baliknya.\n3) Isi Log Partai.", "tautan": [{"judul": "Main rapid di Lichess", "url": "https://lichess.org/"}, {"judul": "Papan analisis Lichess", "url": "https://lichess.org/analysis"}]},
  {"n": 12, "minggu": 2, "hari": "Minggu", "menit": 75, "partai": 0, "selesaiKalau": "Check-in minggu ini berstatus", "tugas": "1) Periksa 4 partai minggu ini dengan mesin, maksimal 15 menit per partai. Pakai Learn from your mistakes.\n2) Di Log Partai isi Penyebab utama, pelajaran 1 kalimat, dan ubah Dianalisis jadi Ya.\n3) Isi Check-in baris minggu 2.\n4) Baca tugas minggu 3 di tab ini.", "tautan": [{"judul": "Buka Lichess, lihat partai Anda", "url": "https://lichess.org/"}]},
  {"n": 13, "minggu": 3, "hari": "Senin", "menit": 75, "partai": 0, "selesaiKalau": "4 varian tertulis, skor x/4 di kolom Hasil", "tugas": "Tonton video di tautan 3, lalu:\n1) 10 menit: 10 puzzle garpu sebagai pemanasan.\n2) 40 menit: 4 puzzle varian sangat panjang tingkat Harder, 10 menit per posisi. Tulis varian di kertas sebelum menggerakkan buah.\n3) Catat berapa dari 4 yang benar.", "tautan": [{"judul": "Puzzle garpu", "url": "https://lichess.org/training/fork"}, {"judul": "Puzzle varian sangat panjang", "url": "https://lichess.org/training/veryLong"}, {"judul": "Video Checks, Captures, Threats", "url": "https://www.youtube.com/watch?v=K_-Yt2NxTU4"}]},
  {"n": 14, "minggu": 3, "hari": "Selasa", "menit": 90, "partai": 2, "selesaiKalau": "2 baris Log Partai terisi", "tugas": "1) Baca pelajaran terakhir di Log Partai (2 menit).\n2) Main 1 partai rapid 15+10. Fokus: di 3 momen penting, sebutkan 3 langkah kandidat.\n3) Tulis 2 momen kritis tanpa mesin.\n4) Main partai kedua 15+10, lalu isi 2 baris Log Partai.", "tautan": [{"judul": "Main rapid di Lichess", "url": "https://lichess.org/"}]},
  {"n": 15, "minggu": 3, "hari": "Rabu", "menit": 60, "partai": 0, "selesaiKalau": "Posisi endgame dimenangkan/ditahan 2 kali beruntun", "tugas": "1) 10 menit: 10 puzzle garpu.\n2) 30 menit endgame: oposisi dan petak kunci. Buka tautannya, lalu coba menangkan posisi yang sama lawan komputer.\n3) 20 menit partai model: Capablanca - Spielmann, New York 1927. Tebak langkah pemenang sebelum melihatnya.", "tautan": [{"judul": "Latihan Opposition", "url": "https://lichess.org/practice/pawn-endgames/practicestnamopposition/A4ujYOer"}, {"judul": "Latihan Key Squares", "url": "https://lichess.org/practice/pawn-endgames/practicestnamkeysquares/xebrDvFe"}, {"judul": "Cari di YouTube: Capablanca Spielmann New York 1927", "url": "https://www.youtube.com/results?search_query=Capablanca+Spielmann+New+York+1927"}]},
  {"n": 16, "minggu": 3, "hari": "Kamis", "menit": 75, "partai": 1, "selesaiKalau": "3 kalimat rencana tertulis, 1 baris Log Partai", "pembukaan": "penuh", "tautan": [{"materi": true, "judul": "Video pembukaan minggu ini"}, {"judul": "Main rapid di Lichess", "url": "https://lichess.org/"}]},
  {"n": 17, "minggu": 3, "hari": "Jumat", "menit": 10, "partai": 0, "selesaiKalau": "Admin selesai, bullet nol", "tugas": "Libur latihan. Kuota blitz minggu ini nol.\n10 menit admin: kirim berkas FIDE ID kalau syaratnya sudah jelas.", "tautan": []},
  {"n": 18, "minggu": 3, "hari": "Sabtu", "menit": 150, "partai": 1, "selesaiKalau": "Catatan analisis sendiri selesai sebelum mesin dibuka", "tugas": "1) Main 1 partai panjang 30+20. Fokus: di 3 momen penting, sebutkan 3 langkah kandidat.\n2) Analisis 40 menit tanpa mesin: tulis varian yang Anda hitung dan titik baliknya.\n3) Isi Log Partai.", "tautan": [{"judul": "Main rapid di Lichess", "url": "https://lichess.org/"}, {"judul": "Papan analisis Lichess", "url": "https://lichess.org/analysis"}]},
  {"n": 19, "minggu": 3, "hari": "Minggu", "menit": 75, "partai": 0, "selesaiKalau": "Check-in minggu ini berstatus", "tugas": "1) Periksa 4 partai minggu ini dengan mesin, maksimal 15 menit per partai. Pakai Learn from your mistakes.\n2) Di Log Partai isi Penyebab utama, pelajaran 1 kalimat, dan ubah Dianalisis jadi Ya.\n3) Isi Check-in baris minggu 3.\n4) Baca tugas minggu 4 di tab ini.", "tautan": [{"judul": "Buka Lichess, lihat partai Anda", "url": "https://lichess.org/"}]},
  {"n": 20, "minggu": 4, "hari": "Senin", "menit": 75, "partai": 0, "selesaiKalau": "4 varian tertulis, skor x/4 di kolom Hasil", "tugas": "Tonton video di tautan 3, lalu:\n1) 10 menit: 10 puzzle serangan terbuka sebagai pemanasan.\n2) 40 menit: 4 puzzle varian sangat panjang tingkat Harder, 10 menit per posisi. Tulis varian di kertas sebelum menggerakkan buah.\n3) Catat berapa dari 4 yang benar.", "tautan": [{"judul": "Puzzle serangan terbuka", "url": "https://lichess.org/training/discoveredAttack"}, {"judul": "Puzzle varian sangat panjang", "url": "https://lichess.org/training/veryLong"}, {"judul": "Video latihan visualisasi", "url": "https://lichess.org/video/xLuZJhsS9cI"}]},
  {"n": 21, "minggu": 4, "hari": "Selasa", "menit": 90, "partai": 2, "selesaiKalau": "2 baris Log Partai terisi", "tugas": "1) Baca pelajaran terakhir di Log Partai (2 menit).\n2) Main 1 partai rapid 15+10. Fokus: bayangkan posisi akhir sebelum memulai varian.\n3) Tulis 2 momen kritis tanpa mesin.\n4) Main partai kedua 15+10, lalu isi 2 baris Log Partai.", "tautan": [{"judul": "Main rapid di Lichess", "url": "https://lichess.org/"}]},
  {"n": 22, "minggu": 4, "hari": "Rabu", "menit": 60, "partai": 0, "selesaiKalau": "Posisi endgame dimenangkan/ditahan 2 kali beruntun", "tugas": "1) 10 menit: 10 puzzle serangan terbuka.\n2) 30 menit endgame: bidak bebas jauh dan breakthrough. Buka tautannya, lalu coba menangkan posisi yang sama lawan komputer.\n3) 20 menit partai model: Smyslov - Rudakovsky, Moscow 1945. Tebak langkah pemenang sebelum melihatnya.", "tautan": [{"judul": "Puzzle endgame bidak", "url": "https://lichess.org/training/pawnEndgame"}, {"judul": "Cari di YouTube: Smyslov Rudakovsky Moscow 1945", "url": "https://www.youtube.com/results?search_query=Smyslov+Rudakovsky+Moscow+1945"}]},
  {"n": 23, "minggu": 4, "hari": "Kamis", "menit": 75, "partai": 1, "selesaiKalau": "3 kalimat rencana tertulis, 1 baris Log Partai", "pembukaan": "penuh", "tautan": [{"materi": true, "judul": "Video pembukaan minggu ini"}, {"judul": "Main rapid di Lichess", "url": "https://lichess.org/"}]},
  {"n": 24, "minggu": 4, "hari": "Jumat", "menit": 10, "partai": 0, "selesaiKalau": "Admin selesai, bullet nol", "tugas": "Libur latihan. Kuota blitz minggu ini nol.\n10 menit admin: cari klub atau kopdar catur terdekat.", "tautan": []},
  {"n": 25, "minggu": 4, "hari": "Sabtu", "menit": 150, "partai": 1, "selesaiKalau": "Catatan analisis sendiri selesai sebelum mesin dibuka", "tugas": "1) Main 1 partai panjang 30+20. Fokus: bayangkan posisi akhir sebelum memulai varian.\n2) Analisis 40 menit tanpa mesin: tulis varian yang Anda hitung dan titik baliknya.\n3) Isi Log Partai.", "tautan": [{"judul": "Main rapid di Lichess", "url": "https://lichess.org/"}, {"judul": "Papan analisis Lichess", "url": "https://lichess.org/analysis"}]},
  {"n": 26, "minggu": 4, "hari": "Minggu", "menit": 75, "partai": 0, "selesaiKalau": "Check-in minggu ini berstatus", "tugas": "1) Periksa 4 partai minggu ini dengan mesin, maksimal 15 menit per partai. Pakai Learn from your mistakes.\n2) Di Log Partai isi Penyebab utama, pelajaran 1 kalimat, dan ubah Dianalisis jadi Ya.\n3) Isi Check-in baris minggu 4.\n4) Baca tugas minggu 5 di tab ini.", "tautan": [{"judul": "Buka Lichess, lihat partai Anda", "url": "https://lichess.org/"}]},
  {"n": 27, "minggu": 5, "hari": "Senin", "menit": 60, "partai": 0, "selesaiKalau": "4 varian tertulis, skor x/4 di kolom Hasil", "tugas": "1) 10 menit: 10 puzzle deflection sebagai pemanasan.\n2) 40 menit: 4 puzzle interference tingkat Harder, 10 menit per posisi. Tulis varian di kertas sebelum menggerakkan buah.\n3) Catat berapa dari 4 yang benar.", "tautan": [{"judul": "Puzzle deflection", "url": "https://lichess.org/training/deflection"}, {"judul": "Puzzle interference", "url": "https://lichess.org/training/interference"}]},
  {"n": 28, "minggu": 5, "hari": "Selasa", "menit": 90, "partai": 2, "selesaiKalau": "2 baris Log Partai terisi", "tugas": "1) Baca pelajaran terakhir di Log Partai (2 menit).\n2) Main 1 partai rapid 15+10. Fokus: cari buah lawan yang punya dua tugas.\n3) Tulis 2 momen kritis tanpa mesin.\n4) Main partai kedua 15+10, lalu isi 2 baris Log Partai.", "tautan": [{"judul": "Main rapid di Lichess", "url": "https://lichess.org/"}]},
  {"n": 29, "minggu": 5, "hari": "Rabu", "menit": 60, "partai": 0, "selesaiKalau": "Posisi endgame dimenangkan/ditahan 2 kali beruntun", "tugas": "1) 10 menit: 10 puzzle deflection.\n2) 30 menit endgame: Lucena dan Philidor. Buka tautannya, lalu coba menangkan posisi yang sama lawan komputer.\n3) 20 menit partai model: Rubinstein - Salwe, Lodz 1908. Tebak langkah pemenang sebelum melihatnya.", "tautan": [{"judul": "Video Lucena", "url": "https://lichess.org/video/7-LUSW1HX-w"}, {"judul": "Video Philidor", "url": "https://lichess.org/video/FXxgPK5AceU"}, {"judul": "Cari di YouTube: Rubinstein Salwe Lodz 1908", "url": "https://www.youtube.com/results?search_query=Rubinstein+Salwe+Lodz+1908"}]},
  {"n": 30, "minggu": 5, "hari": "Kamis", "menit": 75, "partai": 1, "selesaiKalau": "3 kalimat rencana tertulis, 1 baris Log Partai", "pembukaan": "penuh", "tautan": [{"materi": true, "judul": "Video pembukaan minggu ini"}, {"judul": "Main rapid di Lichess", "url": "https://lichess.org/"}]},
  {"n": 31, "minggu": 5, "hari": "Jumat", "menit": 10, "partai": 0, "selesaiKalau": "Admin selesai, bullet nol", "tugas": "Libur latihan. Boleh 1 sesi blitz (maksimal 6 partai, 3+2 atau 5+3) kalau semua partai minggu ini sudah tercatat di Log Partai. Kalah 2 kali beruntun, berhenti.\n10 menit admin: atur jadwal 2 partai papan asli bulan ini.", "tautan": []},
  {"n": 32, "minggu": 5, "hari": "Sabtu", "menit": 150, "partai": 1, "selesaiKalau": "Catatan analisis sendiri selesai sebelum mesin dibuka", "tugas": "1) Main 1 partai panjang 30+20. Fokus: cari buah lawan yang punya dua tugas.\n2) Analisis 40 menit tanpa mesin: tulis varian yang Anda hitung dan titik baliknya.\n3) Isi Log Partai.", "tautan": [{"judul": "Main rapid di Lichess", "url": "https://lichess.org/"}, {"judul": "Papan analisis Lichess", "url": "https://lichess.org/analysis"}]},
  {"n": 33, "minggu": 5, "hari": "Minggu", "menit": 75, "partai": 0, "selesaiKalau": "Check-in minggu ini berstatus", "tugas": "1) Periksa 4 partai minggu ini dengan mesin, maksimal 15 menit per partai. Pakai Learn from your mistakes.\n2) Di Log Partai isi Penyebab utama, pelajaran 1 kalimat, dan ubah Dianalisis jadi Ya.\n3) Isi Check-in baris minggu 5.\n4) Baca tugas minggu 6 di tab ini.", "tautan": [{"judul": "Buka Lichess, lihat partai Anda", "url": "https://lichess.org/"}]},
  {"n": 34, "minggu": 6, "hari": "Senin", "menit": 60, "partai": 0, "selesaiKalau": "4 varian tertulis, skor x/4 di kolom Hasil", "tugas": "1) 10 menit: 10 puzzle serangan sayap raja sebagai pemanasan.\n2) 40 menit: 4 puzzle pengorbanan tingkat Harder, 10 menit per posisi. Tulis varian di kertas sebelum menggerakkan buah.\n3) Catat berapa dari 4 yang benar.", "tautan": [{"judul": "Puzzle serangan sayap raja", "url": "https://lichess.org/training/kingsideAttack"}, {"judul": "Puzzle pengorbanan", "url": "https://lichess.org/training/sacrifice"}]},
  {"n": 35, "minggu": 6, "hari": "Selasa", "menit": 90, "partai": 2, "selesaiKalau": "2 baris Log Partai terisi", "tugas": "1) Baca pelajaran terakhir di Log Partai (2 menit).\n2) Main 1 partai rapid 15+10. Fokus: hitung jumlah penyerang dan pelindung di sekitar raja.\n3) Tulis 2 momen kritis tanpa mesin.\n4) Main partai kedua 15+10, lalu isi 2 baris Log Partai.", "tautan": [{"judul": "Main rapid di Lichess", "url": "https://lichess.org/"}]},
  {"n": 36, "minggu": 6, "hari": "Rabu", "menit": 60, "partai": 0, "selesaiKalau": "Posisi endgame dimenangkan/ditahan 2 kali beruntun", "tugas": "1) 10 menit: 10 puzzle serangan sayap raja.\n2) 30 menit endgame: benteng di belakang bidak bebas. Buka tautannya, lalu coba menangkan posisi yang sama lawan komputer.\n3) 20 menit partai model: Botvinnik - Vidmar, Nottingham 1936. Tebak langkah Putih sebelum melihatnya.", "tautan": [{"judul": "Video 10 tips endgame benteng", "url": "https://lichess.org/video/813QD5vW5-4"}, {"judul": "Latihan Intermediate Rook Endings", "url": "https://lichess.org/practice/rook-endgames/practicestnamintermediaterookendings/heQDnvq7"}, {"judul": "Video Botvinnik - Vidmar", "url": "https://lichess.org/video/L9t5v0V8XaQ"}]},
  {"n": 37, "minggu": 6, "hari": "Kamis", "menit": 75, "partai": 1, "selesaiKalau": "3 kalimat rencana tertulis, 1 baris Log Partai", "pembukaan": "penuh", "tautan": [{"materi": true, "judul": "Video pembukaan minggu ini"}, {"judul": "Main rapid di Lichess", "url": "https://lichess.org/"}]},
  {"n": 38, "minggu": 6, "hari": "Jumat", "menit": 10, "partai": 0, "selesaiKalau": "Admin selesai, bullet nol", "tugas": "Libur latihan. Boleh 1 sesi blitz (maksimal 6 partai, 3+2 atau 5+3) kalau semua partai minggu ini sudah tercatat di Log Partai. Kalah 2 kali beruntun, berhenti.\n10 menit admin: cek status FIDE ID.", "tautan": [{"judul": "FIDE Ratings", "url": "https://ratings.fide.com/"}]},
  {"n": 39, "minggu": 6, "hari": "Sabtu", "menit": 150, "partai": 1, "selesaiKalau": "Catatan analisis sendiri selesai sebelum mesin dibuka", "tugas": "1) Main 1 partai panjang 30+20. Fokus: hitung jumlah penyerang dan pelindung di sekitar raja.\n2) Analisis 40 menit tanpa mesin: tulis varian yang Anda hitung dan titik baliknya.\n3) Isi Log Partai.", "tautan": [{"judul": "Main rapid di Lichess", "url": "https://lichess.org/"}, {"judul": "Papan analisis Lichess", "url": "https://lichess.org/analysis"}]},
  {"n": 40, "minggu": 6, "hari": "Minggu", "menit": 75, "partai": 0, "selesaiKalau": "Check-in minggu ini berstatus", "tugas": "1) Periksa 4 partai minggu ini dengan mesin, maksimal 15 menit per partai. Pakai Learn from your mistakes.\n2) Di Log Partai isi Penyebab utama, pelajaran 1 kalimat, dan ubah Dianalisis jadi Ya.\n3) Isi Check-in baris minggu 6.\n4) Baca tugas minggu 7 di tab ini.", "tautan": [{"judul": "Buka Lichess, lihat partai Anda", "url": "https://lichess.org/"}]},
  {"n": 41, "minggu": 7, "hari": "Senin", "menit": 75, "partai": 0, "selesaiKalau": "4 varian tertulis, skor x/4 di kolom Hasil", "tugas": "Tonton video di tautan 3, lalu:\n1) 10 menit: 10 puzzle langkah bertahan sebagai pemanasan.\n2) 40 menit: 4 puzzle langkah tenang tingkat Harder, 10 menit per posisi. Tulis varian di kertas sebelum menggerakkan buah.\n3) Catat berapa dari 4 yang benar.", "tautan": [{"judul": "Puzzle langkah bertahan", "url": "https://lichess.org/training/defensiveMove"}, {"judul": "Puzzle langkah tenang", "url": "https://lichess.org/training/quietMove"}, {"judul": "Video visualisasi lanjutan", "url": "https://lichess.org/video/y2bAv7tFaTo"}]},
  {"n": 42, "minggu": 7, "hari": "Selasa", "menit": 90, "partai": 2, "selesaiKalau": "2 baris Log Partai terisi", "tugas": "1) Baca pelajaran terakhir di Log Partai (2 menit).\n2) Main 1 partai rapid 15+10. Fokus: tanya \"apa rencana lawan?\" setiap langkah.\n3) Tulis 2 momen kritis tanpa mesin.\n4) Main partai kedua 15+10, lalu isi 2 baris Log Partai.", "tautan": [{"judul": "Main rapid di Lichess", "url": "https://lichess.org/"}]},
  {"n": 43, "minggu": 7, "hari": "Rabu", "menit": 60, "partai": 0, "selesaiKalau": "Posisi endgame dimenangkan/ditahan 2 kali beruntun", "tugas": "1) 10 menit: 10 puzzle langkah bertahan.\n2) 30 menit endgame: sisi panjang, sisi pendek, dan Vancura. Buka tautannya, lalu coba menangkan posisi yang sama lawan komputer.\n3) 20 menit partai model: Karpov - Unzicker, Nice 1974. Tebak langkah pemenang sebelum melihatnya.", "tautan": [{"judul": "Video sisi panjang/pendek", "url": "https://lichess.org/video/xB_fuTcVVv0"}, {"judul": "Video Vancura", "url": "https://lichess.org/video/UikueUHFWlI"}, {"judul": "Cari di YouTube: Karpov Unzicker Nice 1974", "url": "https://www.youtube.com/results?search_query=Karpov+Unzicker+Nice+1974"}]},
  {"n": 44, "minggu": 7, "hari": "Kamis", "menit": 75, "partai": 1, "selesaiKalau": "3 kalimat rencana tertulis, 1 baris Log Partai", "pembukaan": "penuh", "tautan": [{"materi": true, "judul": "Video pembukaan minggu ini"}, {"judul": "Main rapid di Lichess", "url": "https://lichess.org/"}]},
  {"n": 45, "minggu": 7, "hari": "Jumat", "menit": 10, "partai": 0, "selesaiKalau": "Admin selesai, bullet nol", "tugas": "Libur latihan. Boleh 1 sesi blitz (maksimal 6 partai, 3+2 atau 5+3) kalau semua partai minggu ini sudah tercatat di Log Partai. Kalah 2 kali beruntun, berhenti.\n10 menit admin: siapkan buku notasi, latih mencatat 1 partai.", "tautan": []},
  {"n": 46, "minggu": 7, "hari": "Sabtu", "menit": 150, "partai": 1, "selesaiKalau": "Catatan analisis sendiri selesai sebelum mesin dibuka", "tugas": "1) Main 1 partai panjang 30+20. Fokus: tanya \"apa rencana lawan?\" setiap langkah.\n2) Analisis 40 menit tanpa mesin: tulis varian yang Anda hitung dan titik baliknya.\n3) Isi Log Partai.", "tautan": [{"judul": "Main rapid di Lichess", "url": "https://lichess.org/"}, {"judul": "Papan analisis Lichess", "url": "https://lichess.org/analysis"}]},
  {"n": 47, "minggu": 7, "hari": "Minggu", "menit": 75, "partai": 0, "selesaiKalau": "Check-in minggu ini berstatus", "tugas": "1) Periksa 4 partai minggu ini dengan mesin, maksimal 15 menit per partai. Pakai Learn from your mistakes.\n2) Di Log Partai isi Penyebab utama, pelajaran 1 kalimat, dan ubah Dianalisis jadi Ya.\n3) Isi Check-in baris minggu 7.\n4) Baca tugas minggu 8 di tab ini.", "tautan": [{"judul": "Buka Lichess, lihat partai Anda", "url": "https://lichess.org/"}]},
  {"n": 48, "minggu": 8, "hari": "Senin", "menit": 45, "partai": 0, "selesaiKalau": "Skor x/20 tertulis di kolom Hasil", "tugas": "1) Tes: 20 puzzle campuran tingkat Normal, tanpa timer, sama seperti 30 Desember.\n2) Bandingkan skornya dengan tes awal.", "tautan": [{"judul": "Puzzle campuran", "url": "https://lichess.org/training"}]},
  {"n": 49, "minggu": 8, "hari": "Selasa", "menit": 60, "partai": 1, "selesaiKalau": "1 baris Log Partai terisi", "tugas": "1) Main 1 partai rapid 15+10. Fokus: main santai, tanpa melihat rating.\n2) Tulis 2 momen kritis, isi Log Partai.", "tautan": [{"judul": "Main rapid di Lichess", "url": "https://lichess.org/"}]},
  {"n": 50, "minggu": 8, "hari": "Rabu", "menit": 50, "partai": 0, "selesaiKalau": "Lucena dan Philidor lulus tanpa salah", "tugas": "Tes endgame lawan komputer, tanpa bantuan:\n1) Oposisi dan petak kunci.\n2) Lucena dan Philidor.\n3) Praktik endgame benteng.\nUlangi hanya yang gagal.", "tautan": [{"judul": "Latihan Opposition", "url": "https://lichess.org/practice/pawn-endgames/practicestnamopposition/A4ujYOer"}, {"judul": "Latihan Basic Rook Endgames", "url": "https://lichess.org/practice/rook-endgames/practicestnambasicrookendgames/pqUSUw8Y"}, {"judul": "Latihan Practical Rook Endings", "url": "https://lichess.org/practice/rook-endgames/practicestnampracticalrookendings/wS23j5Tm"}]},
  {"n": 51, "minggu": 8, "hari": "Kamis", "menit": 30, "partai": 0, "selesaiKalau": "Ringkasan satu halaman diperbarui", "pembukaan": "ringkas", "tautan": [{"materi": true, "judul": "Video pembukaan minggu ini"}, {"judul": "Papan analisis Lichess", "url": "https://lichess.org/analysis"}]},
  {"n": 52, "minggu": 8, "hari": "Jumat", "menit": 10, "partai": 0, "selesaiKalau": "Admin selesai, bullet nol", "tugas": "Libur latihan. Boleh 1 sesi blitz (maksimal 6 partai, 3+2 atau 5+3) kalau semua partai minggu ini sudah tercatat di Log Partai. Kalah 2 kali beruntun, berhenti.\n10 menit admin: susun daftar turnamen Maret-Juni dari Percasi dan chess-results.", "tautan": []},
  {"n": 53, "minggu": 8, "hari": "Sabtu", "menit": 150, "partai": 1, "selesaiKalau": "Catatan analisis sendiri selesai sebelum mesin dibuka", "tugas": "1) Main 1 partai panjang 30+20. Fokus: main santai, tanpa melihat rating.\n2) Analisis 40 menit tanpa mesin: tulis varian yang Anda hitung dan titik baliknya.\n3) Isi Log Partai.", "tautan": [{"judul": "Main rapid di Lichess", "url": "https://lichess.org/"}, {"judul": "Papan analisis Lichess", "url": "https://lichess.org/analysis"}]},
  {"n": 54, "minggu": 8, "hari": "Minggu", "menit": 75, "partai": 0, "selesaiKalau": "Check-in minggu ini berstatus", "tugas": "1) Periksa 2 partai minggu ini dengan mesin, maksimal 15 menit per partai. Pakai Learn from your mistakes.\n2) Di Log Partai isi Penyebab utama, pelajaran 1 kalimat, dan ubah Dianalisis jadi Ya.\n3) Isi Check-in baris minggu 8.\n4) Baca tugas minggu 9 di tab ini.", "tautan": [{"judul": "Buka Lichess, lihat partai Anda", "url": "https://lichess.org/"}]},
  {"n": 55, "minggu": 9, "hari": "Senin", "menit": 60, "partai": 0, "selesaiKalau": "4 varian tertulis, skor x/4 di kolom Hasil", "tugas": "1) 10 menit: 10 puzzle attraction sebagai pemanasan.\n2) 40 menit: 4 puzzle varian sangat panjang tingkat Harder, 10 menit per posisi. Tulis varian di kertas sebelum menggerakkan buah.\n3) Catat berapa dari 4 yang benar.", "tautan": [{"judul": "Puzzle attraction", "url": "https://lichess.org/training/attraction"}, {"judul": "Puzzle varian sangat panjang", "url": "https://lichess.org/training/veryLong"}]},
  {"n": 56, "minggu": 9, "hari": "Selasa", "menit": 90, "partai": 2, "selesaiKalau": "2 baris Log Partai terisi", "tugas": "1) Baca pelajaran terakhir di Log Partai (2 menit).\n2) Main 1 partai rapid 15+10. Fokus: aktifkan benteng dan raja saat masuk endgame.\n3) Tulis 2 momen kritis tanpa mesin.\n4) Main partai kedua 15+10, lalu isi 2 baris Log Partai.", "tautan": [{"judul": "Main rapid di Lichess", "url": "https://lichess.org/"}]},
  {"n": 57, "minggu": 9, "hari": "Rabu", "menit": 60, "partai": 0, "selesaiKalau": "Posisi endgame dimenangkan/ditahan 2 kali beruntun", "tugas": "1) 10 menit: 10 puzzle attraction.\n2) 30 menit endgame: memotong raja lawan, benteng aktif. Buka tautannya, lalu coba menangkan posisi yang sama lawan komputer.\n3) 20 menit partai model: Capablanca - Tartakower, New York 1924. Tebak langkah pemenang sebelum melihatnya.", "tautan": [{"judul": "Video memotong raja", "url": "https://lichess.org/video/QUrqG-uAsFQ"}, {"judul": "Puzzle endgame benteng", "url": "https://lichess.org/training/rookEndgame"}, {"judul": "Cari di YouTube: Capablanca Tartakower New York 1924", "url": "https://www.youtube.com/results?search_query=Capablanca+Tartakower+New+York+1924"}]},
  {"n": 58, "minggu": 9, "hari": "Kamis", "menit": 75, "partai": 1, "selesaiKalau": "3 kalimat rencana tertulis, 1 baris Log Partai", "pembukaan": "penuh", "tautan": [{"materi": true, "judul": "Video pembukaan minggu ini"}, {"judul": "Main rapid di Lichess", "url": "https://lichess.org/"}]},
  {"n": 59, "minggu": 9, "hari": "Jumat", "menit": 10, "partai": 0, "selesaiKalau": "Admin selesai, bullet nol", "tugas": "Libur latihan. Boleh 1 sesi blitz (maksimal 6 partai, 3+2 atau 5+3) kalau semua partai minggu ini sudah tercatat di Log Partai. Kalah 2 kali beruntun, berhenti.\n10 menit admin: pilih turnamen pemanasan untuk April.", "tautan": []},
  {"n": 60, "minggu": 9, "hari": "Sabtu", "menit": 150, "partai": 1, "selesaiKalau": "Catatan analisis sendiri selesai sebelum mesin dibuka", "tugas": "1) Main 1 partai panjang 30+20. Fokus: aktifkan benteng dan raja saat masuk endgame.\n2) Analisis 40 menit tanpa mesin: tulis varian yang Anda hitung dan titik baliknya.\n3) Isi Log Partai.", "tautan": [{"judul": "Main rapid di Lichess", "url": "https://lichess.org/"}, {"judul": "Papan analisis Lichess", "url": "https://lichess.org/analysis"}]},
  {"n": 61, "minggu": 9, "hari": "Minggu", "menit": 75, "partai": 0, "selesaiKalau": "Check-in minggu ini berstatus", "tugas": "1) Periksa 4 partai minggu ini dengan mesin, maksimal 15 menit per partai. Pakai Learn from your mistakes.\n2) Di Log Partai isi Penyebab utama, pelajaran 1 kalimat, dan ubah Dianalisis jadi Ya.\n3) Isi Check-in baris minggu 9.\n4) Baca tugas minggu 10 di tab ini.", "tautan": [{"judul": "Buka Lichess, lihat partai Anda", "url": "https://lichess.org/"}]},
  {"n": 62, "minggu": 10, "hari": "Senin", "menit": 60, "partai": 0, "selesaiKalau": "4 varian tertulis, skor x/4 di kolom Hasil", "tugas": "1) 10 menit: 10 puzzle buah terjebak sebagai pemanasan.\n2) 40 menit: 4 puzzle clearance tingkat Harder, 10 menit per posisi. Tulis varian di kertas sebelum menggerakkan buah.\n3) Catat berapa dari 4 yang benar.", "tautan": [{"judul": "Puzzle buah terjebak", "url": "https://lichess.org/training/trappedPiece"}, {"judul": "Puzzle clearance", "url": "https://lichess.org/training/clearance"}]},
  {"n": 63, "minggu": 10, "hari": "Selasa", "menit": 90, "partai": 2, "selesaiKalau": "2 baris Log Partai terisi", "tugas": "1) Baca pelajaran terakhir di Log Partai (2 menit).\n2) Main 1 partai rapid 15+10. Fokus: tentukan sayap mana yang Anda serang sebelum langkah 15.\n3) Tulis 2 momen kritis tanpa mesin.\n4) Main partai kedua 15+10, lalu isi 2 baris Log Partai.", "tautan": [{"judul": "Main rapid di Lichess", "url": "https://lichess.org/"}]},
  {"n": 64, "minggu": 10, "hari": "Rabu", "menit": 60, "partai": 0, "selesaiKalau": "Posisi endgame dimenangkan/ditahan 2 kali beruntun", "tugas": "1) 10 menit: 10 puzzle buah terjebak.\n2) 30 menit endgame: benteng 4 lawan 3 di satu sisi. Buka tautannya, lalu coba menangkan posisi yang sama lawan komputer.\n3) 20 menit partai model: Evans - Opsahl, Dubrovnik 1950. Tebak langkah pemenang sebelum melihatnya.", "tautan": [{"judul": "Cari di YouTube: rook endgame 4 vs 3 same side", "url": "https://www.youtube.com/results?search_query=rook+endgame+4+vs+3+same+side"}, {"judul": "Latihan Practical Rook Endings", "url": "https://lichess.org/practice/rook-endgames/practicestnampracticalrookendings/wS23j5Tm"}, {"judul": "Cari di YouTube: Evans Opsahl Dubrovnik 1950", "url": "https://www.youtube.com/results?search_query=Evans+Opsahl+Dubrovnik+1950"}]},
  {"n": 65, "minggu": 10, "hari": "Kamis", "menit": 75, "partai": 1, "selesaiKalau": "3 kalimat rencana tertulis, 1 baris Log Partai", "pembukaan": "penuh", "tautan": [{"materi": true, "judul": "Video pembukaan minggu ini"}, {"judul": "Main rapid di Lichess", "url": "https://lichess.org/"}]},
  {"n": 66, "minggu": 10, "hari": "Jumat", "menit": 10, "partai": 0, "selesaiKalau": "Admin selesai, bullet nol", "tugas": "Libur latihan. Boleh 1 sesi blitz (maksimal 6 partai, 3+2 atau 5+3) kalau semua partai minggu ini sudah tercatat di Log Partai. Kalah 2 kali beruntun, berhenti.\n10 menit admin: daftar turnamen pemanasan.", "tautan": []},
  {"n": 67, "minggu": 10, "hari": "Sabtu", "menit": 150, "partai": 1, "selesaiKalau": "Catatan analisis sendiri selesai sebelum mesin dibuka", "tugas": "1) Main 1 partai panjang 30+20. Fokus: tentukan sayap mana yang Anda serang sebelum langkah 15.\n2) Analisis 40 menit tanpa mesin: tulis varian yang Anda hitung dan titik baliknya.\n3) Isi Log Partai.", "tautan": [{"judul": "Main rapid di Lichess", "url": "https://lichess.org/"}, {"judul": "Papan analisis Lichess", "url": "https://lichess.org/analysis"}]},
  {"n": 68, "minggu": 10, "hari": "Minggu", "menit": 75, "partai": 0, "selesaiKalau": "Check-in minggu ini berstatus", "tugas": "1) Periksa 4 partai minggu ini dengan mesin, maksimal 15 menit per partai. Pakai Learn from your mistakes.\n2) Di Log Partai isi Penyebab utama, pelajaran 1 kalimat, dan ubah Dianalisis jadi Ya.\n3) Isi Check-in baris minggu 10.\n4) Baca tugas minggu 11 di tab ini.", "tautan": [{"judul": "Buka Lichess, lihat partai Anda", "url": "https://lichess.org/"}]},
  {"n": 69, "minggu": 11, "hari": "Senin", "menit": 25, "partai": 0, "selesaiKalau": "15 puzzle selesai", "tugas": "Hari ringan: 15 puzzle campuran tingkat Normal, tanpa timer. Berhenti setelah 25 menit.", "tautan": [{"judul": "Puzzle campuran", "url": "https://lichess.org/training"}]},
  {"n": 70, "minggu": 11, "hari": "Selasa", "menit": 60, "partai": 1, "selesaiKalau": "1 baris Log Partai terisi", "tugas": "1) Main 1 partai rapid 15+10. Fokus: main santai, tanpa melihat rating.\n2) Tulis 2 momen kritis, isi Log Partai.", "tautan": [{"judul": "Main rapid di Lichess", "url": "https://lichess.org/"}]},
  {"n": 71, "minggu": 11, "hari": "Rabu", "menit": 25, "partai": 0, "selesaiKalau": "Keduanya lulus tanpa salah", "tugas": "Ulangan ringan: Lucena dan Philidor saja, 25 menit.", "tautan": [{"judul": "Latihan Basic Rook Endgames", "url": "https://lichess.org/practice/rook-endgames/practicestnambasicrookendgames/pqUSUw8Y"}]},
  {"n": 72, "minggu": 11, "hari": "Kamis", "menit": 30, "partai": 0, "selesaiKalau": "Ringkasan satu halaman diperbarui", "pembukaan": "ringkas", "tautan": [{"materi": true, "judul": "Video pembukaan minggu ini"}, {"judul": "Papan analisis Lichess", "url": "https://lichess.org/analysis"}]},
  {"n": 73, "minggu": 11, "hari": "Jumat", "menit": 10, "partai": 0, "selesaiKalau": "Admin selesai, bullet nol", "tugas": "Libur latihan. Boleh 1 sesi blitz (maksimal 6 partai, 3+2 atau 5+3) kalau semua partai minggu ini sudah tercatat di Log Partai. Kalah 2 kali beruntun, berhenti.\nTidak ada admin minggu ini.", "tautan": []},
  {"n": 74, "minggu": 11, "hari": "Sabtu", "menit": 150, "partai": 1, "selesaiKalau": "Catatan analisis sendiri selesai sebelum mesin dibuka", "tugas": "1) Main 1 partai panjang 30+20. Fokus: main santai, tanpa melihat rating.\n2) Analisis 40 menit tanpa mesin: tulis varian yang Anda hitung dan titik baliknya.\n3) Isi Log Partai.", "tautan": [{"judul": "Main rapid di Lichess", "url": "https://lichess.org/"}, {"judul": "Papan analisis Lichess", "url": "https://lichess.org/analysis"}]},
  {"n": 75, "minggu": 11, "hari": "Minggu", "menit": 75, "partai": 0, "selesaiKalau": "Check-in minggu ini berstatus", "tugas": "1) Periksa 2 partai minggu ini dengan mesin, maksimal 15 menit per partai. Pakai Learn from your mistakes.\n2) Di Log Partai isi Penyebab utama, pelajaran 1 kalimat, dan ubah Dianalisis jadi Ya.\n3) Isi Check-in baris minggu 11.\n4) Baca tugas minggu 12 di tab ini.", "tautan": [{"judul": "Buka Lichess, lihat partai Anda", "url": "https://lichess.org/"}]},
  {"n": 76, "minggu": 12, "hari": "Senin", "menit": 60, "partai": 0, "selesaiKalau": "4 varian tertulis, skor x/4 di kolom Hasil", "tugas": "1) 10 menit: 10 puzzle makan buah pelindung sebagai pemanasan.\n2) 40 menit: 4 puzzle x-ray tingkat Harder, 10 menit per posisi. Tulis varian di kertas sebelum menggerakkan buah.\n3) Catat berapa dari 4 yang benar.", "tautan": [{"judul": "Puzzle makan buah pelindung", "url": "https://lichess.org/training/capturingDefender"}, {"judul": "Puzzle x-ray", "url": "https://lichess.org/training/xRayAttack"}]},
  {"n": 77, "minggu": 12, "hari": "Selasa", "menit": 90, "partai": 2, "selesaiKalau": "2 baris Log Partai terisi", "tugas": "1) Baca pelajaran terakhir di Log Partai (2 menit).\n2) Main 1 partai rapid 15+10. Fokus: putuskan: tukar buah atau jaga ketegangan.\n3) Tulis 2 momen kritis tanpa mesin.\n4) Main partai kedua 15+10, lalu isi 2 baris Log Partai.", "tautan": [{"judul": "Main rapid di Lichess", "url": "https://lichess.org/"}]},
  {"n": 78, "minggu": 12, "hari": "Rabu", "menit": 60, "partai": 0, "selesaiKalau": "Posisi endgame dimenangkan/ditahan 2 kali beruntun", "tugas": "1) 10 menit: 10 puzzle makan buah pelindung.\n2) 30 menit endgame: gajah lawan kuda. Buka tautannya, lalu coba menangkan posisi yang sama lawan komputer.\n3) 20 menit partai model: Karpov - Spassky, Montreal 1979. Tebak langkah pemenang sebelum melihatnya.", "tautan": [{"judul": "Video Benko - Parma, gajah lawan kuda", "url": "https://lichess.org/video/hCK95B1j4YM"}, {"judul": "Cari di YouTube: Karpov Spassky Montreal 1979", "url": "https://www.youtube.com/results?search_query=Karpov+Spassky+Montreal+1979"}]},
  {"n": 79, "minggu": 12, "hari": "Kamis", "menit": 75, "partai": 1, "selesaiKalau": "3 kalimat rencana tertulis, 1 baris Log Partai", "pembukaan": "penuh", "tautan": [{"materi": true, "judul": "Video pembukaan minggu ini"}, {"judul": "Main rapid di Lichess", "url": "https://lichess.org/"}]},
  {"n": 80, "minggu": 12, "hari": "Jumat", "menit": 10, "partai": 0, "selesaiKalau": "Admin selesai, bullet nol", "tugas": "Libur latihan. Boleh 1 sesi blitz (maksimal 6 partai, 3+2 atau 5+3) kalau semua partai minggu ini sudah tercatat di Log Partai. Kalah 2 kali beruntun, berhenti.\n10 menit admin: atur 2 partai papan asli dengan jam.", "tautan": []},
  {"n": 81, "minggu": 12, "hari": "Sabtu", "menit": 150, "partai": 1, "selesaiKalau": "Catatan analisis sendiri selesai sebelum mesin dibuka", "tugas": "1) Main 1 partai panjang 30+20. Fokus: putuskan: tukar buah atau jaga ketegangan.\n2) Analisis 40 menit tanpa mesin: tulis varian yang Anda hitung dan titik baliknya.\n3) Isi Log Partai.", "tautan": [{"judul": "Main rapid di Lichess", "url": "https://lichess.org/"}, {"judul": "Papan analisis Lichess", "url": "https://lichess.org/analysis"}]},
  {"n": 82, "minggu": 12, "hari": "Minggu", "menit": 75, "partai": 0, "selesaiKalau": "Check-in minggu ini berstatus", "tugas": "1) Periksa 4 partai minggu ini dengan mesin, maksimal 15 menit per partai. Pakai Learn from your mistakes.\n2) Di Log Partai isi Penyebab utama, pelajaran 1 kalimat, dan ubah Dianalisis jadi Ya.\n3) Isi Check-in baris minggu 12.\n4) Baca tugas minggu 13 di tab ini.", "tautan": [{"judul": "Buka Lichess, lihat partai Anda", "url": "https://lichess.org/"}]},
  {"n": 83, "minggu": 13, "hari": "Senin", "menit": 60, "partai": 0, "selesaiKalau": "4 varian tertulis, skor x/4 di kolom Hasil", "tugas": "1) 10 menit: 10 puzzle intermezzo sebagai pemanasan.\n2) 40 menit: 4 puzzle varian sangat panjang tingkat Harder, 10 menit per posisi. Tulis varian di kertas sebelum menggerakkan buah.\n3) Catat berapa dari 4 yang benar.", "tautan": [{"judul": "Puzzle intermezzo", "url": "https://lichess.org/training/intermezzo"}, {"judul": "Puzzle varian sangat panjang", "url": "https://lichess.org/training/veryLong"}]},
  {"n": 84, "minggu": 13, "hari": "Selasa", "menit": 90, "partai": 2, "selesaiKalau": "2 baris Log Partai terisi", "tugas": "1) Baca pelajaran terakhir di Log Partai (2 menit).\n2) Main 1 partai rapid 15+10. Fokus: setiap pertukaran harus punya alasan.\n3) Tulis 2 momen kritis tanpa mesin.\n4) Main partai kedua 15+10, lalu isi 2 baris Log Partai.", "tautan": [{"judul": "Main rapid di Lichess", "url": "https://lichess.org/"}]},
  {"n": 85, "minggu": 13, "hari": "Rabu", "menit": 60, "partai": 0, "selesaiKalau": "Posisi endgame dimenangkan/ditahan 2 kali beruntun", "tugas": "1) 10 menit: 10 puzzle intermezzo.\n2) 30 menit endgame: gajah lawan kuda: Fischer - Taimanov partai 4. Buka tautannya, lalu coba menangkan posisi yang sama lawan komputer.\n3) 20 menit partai model: Fischer - Spassky, Reykjavik 1972 game 6. Tebak langkah pemenang sebelum melihatnya.", "tautan": [{"judul": "Cari di YouTube: Fischer Taimanov 1971 game 4 endgame", "url": "https://www.youtube.com/results?search_query=Fischer+Taimanov+1971+game+4+endgame"}, {"judul": "Cari di YouTube: Fischer Spassky Reykjavik 1972 game 6", "url": "https://www.youtube.com/results?search_query=Fischer+Spassky+Reykjavik+1972+game+6"}]},
  {"n": 86, "minggu": 13, "hari": "Kamis", "menit": 75, "partai": 1, "selesaiKalau": "3 kalimat rencana tertulis, 1 baris Log Partai", "pembukaan": "penuh", "tautan": [{"materi": true, "judul": "Video pembukaan minggu ini"}, {"judul": "Main rapid di Lichess", "url": "https://lichess.org/"}]},
  {"n": 87, "minggu": 13, "hari": "Jumat", "menit": 10, "partai": 0, "selesaiKalau": "Admin selesai, bullet nol", "tugas": "Libur latihan. Boleh 1 sesi blitz (maksimal 6 partai, 3+2 atau 5+3) kalau semua partai minggu ini sudah tercatat di Log Partai. Kalah 2 kali beruntun, berhenti.\n10 menit admin: cek pengumuman JAPFA FIDE Rated 2027.", "tautan": []},
  {"n": 88, "minggu": 13, "hari": "Sabtu", "menit": 150, "partai": 1, "selesaiKalau": "Catatan analisis sendiri selesai sebelum mesin dibuka", "tugas": "1) Main 1 partai panjang 30+20. Fokus: setiap pertukaran harus punya alasan.\n2) Analisis 40 menit tanpa mesin: tulis varian yang Anda hitung dan titik baliknya.\n3) Isi Log Partai.", "tautan": [{"judul": "Main rapid di Lichess", "url": "https://lichess.org/"}, {"judul": "Papan analisis Lichess", "url": "https://lichess.org/analysis"}]},
  {"n": 89, "minggu": 13, "hari": "Minggu", "menit": 75, "partai": 0, "selesaiKalau": "Check-in minggu ini berstatus", "tugas": "1) Periksa 4 partai minggu ini dengan mesin, maksimal 15 menit per partai. Pakai Learn from your mistakes.\n2) Di Log Partai isi Penyebab utama, pelajaran 1 kalimat, dan ubah Dianalisis jadi Ya.\n3) Isi Check-in baris minggu 13.\n4) Baca tugas minggu 14 di tab ini.", "tautan": [{"judul": "Buka Lichess, lihat partai Anda", "url": "https://lichess.org/"}]},
  {"n": 90, "minggu": 14, "hari": "Senin", "menit": 45, "partai": 0, "selesaiKalau": "Skor x/20 tertulis di kolom Hasil", "tugas": "1) Tes: 20 puzzle campuran tingkat Normal, tanpa timer, sama seperti 30 Desember.\n2) Bandingkan skornya dengan tes awal.", "tautan": [{"judul": "Puzzle campuran", "url": "https://lichess.org/training"}]},
  {"n": 91, "minggu": 14, "hari": "Selasa", "menit": 60, "partai": 1, "selesaiKalau": "1 baris Log Partai terisi", "tugas": "1) Main 1 partai rapid 15+10. Fokus: sisa waktu minimal 50% di langkah 20.\n2) Tulis 2 momen kritis, isi Log Partai.", "tautan": [{"judul": "Main rapid di Lichess", "url": "https://lichess.org/"}]},
  {"n": 92, "minggu": 14, "hari": "Rabu", "menit": 50, "partai": 0, "selesaiKalau": "Lucena dan Philidor lulus tanpa salah", "tugas": "Tes endgame lawan komputer, tanpa bantuan:\n1) Oposisi dan petak kunci.\n2) Lucena dan Philidor.\n3) Praktik endgame benteng.\nUlangi hanya yang gagal.", "tautan": [{"judul": "Latihan Opposition", "url": "https://lichess.org/practice/pawn-endgames/practicestnamopposition/A4ujYOer"}, {"judul": "Latihan Basic Rook Endgames", "url": "https://lichess.org/practice/rook-endgames/practicestnambasicrookendgames/pqUSUw8Y"}, {"judul": "Latihan Practical Rook Endings", "url": "https://lichess.org/practice/rook-endgames/practicestnampracticalrookendings/wS23j5Tm"}]},
  {"n": 93, "minggu": 14, "hari": "Kamis", "menit": 30, "partai": 0, "selesaiKalau": "Ringkasan satu halaman diperbarui", "pembukaan": "ringkas", "tautan": [{"materi": true, "judul": "Video pembukaan minggu ini"}, {"judul": "Papan analisis Lichess", "url": "https://lichess.org/analysis"}]},
  {"n": 94, "minggu": 14, "hari": "Jumat", "menit": 10, "partai": 0, "selesaiKalau": "Admin selesai, bullet nol", "tugas": "Libur latihan. Boleh 1 sesi blitz (maksimal 6 partai, 3+2 atau 5+3) kalau semua partai minggu ini sudah tercatat di Log Partai. Kalah 2 kali beruntun, berhenti.\n10 menit admin: siapkan identitas, FIDE ID, dan anggaran turnamen.", "tautan": []},
  {"n": 95, "minggu": 14, "hari": "Sabtu", "menit": 150, "partai": 1, "selesaiKalau": "Catatan analisis sendiri selesai sebelum mesin dibuka", "tugas": "1) Main 1 partai panjang 30+20. Fokus: sisa waktu minimal 50% di langkah 20.\n2) Analisis 40 menit tanpa mesin: tulis varian yang Anda hitung dan titik baliknya.\n3) Isi Log Partai.", "tautan": [{"judul": "Main rapid di Lichess", "url": "https://lichess.org/"}, {"judul": "Papan analisis Lichess", "url": "https://lichess.org/analysis"}]},
  {"n": 96, "minggu": 14, "hari": "Minggu", "menit": 75, "partai": 0, "selesaiKalau": "Check-in minggu ini berstatus", "tugas": "1) Periksa 2 partai minggu ini dengan mesin, maksimal 15 menit per partai. Pakai Learn from your mistakes.\n2) Di Log Partai isi Penyebab utama, pelajaran 1 kalimat, dan ubah Dianalisis jadi Ya.\n3) Isi Check-in baris minggu 14.\n4) Baca tugas minggu 15 di tab ini.", "tautan": [{"judul": "Buka Lichess, lihat partai Anda", "url": "https://lichess.org/"}]},
  {"n": 97, "minggu": 15, "hari": "Senin", "menit": 60, "partai": 0, "selesaiKalau": "4 varian tertulis, skor x/4 di kolom Hasil", "tugas": "1) 10 menit: 10 puzzle King's Indian sebagai pemanasan.\n2) 40 menit: 4 puzzle pengorbanan tingkat Harder, 10 menit per posisi. Tulis varian di kertas sebelum menggerakkan buah.\n3) Catat berapa dari 4 yang benar.", "tautan": [{"judul": "Puzzle King's Indian", "url": "https://lichess.org/training/Kings_Indian_Defense"}, {"judul": "Puzzle pengorbanan", "url": "https://lichess.org/training/sacrifice"}]},
  {"n": 98, "minggu": 15, "hari": "Selasa", "menit": 90, "partai": 2, "selesaiKalau": "2 baris Log Partai terisi", "tugas": "1) Baca pelajaran terakhir di Log Partai (2 menit).\n2) Main 1 partai rapid 15+10. Fokus: main sesuai repertoar, lihat berapa langkah Anda masih ingat.\n3) Tulis 2 momen kritis tanpa mesin.\n4) Main partai kedua 15+10, lalu isi 2 baris Log Partai.", "tautan": [{"judul": "Main rapid di Lichess", "url": "https://lichess.org/"}]},
  {"n": 99, "minggu": 15, "hari": "Rabu", "menit": 60, "partai": 0, "selesaiKalau": "Posisi endgame dimenangkan/ditahan 2 kali beruntun", "tugas": "1) 10 menit: 10 puzzle King's Indian.\n2) 30 menit endgame: gajah beda warna. Buka tautannya, lalu coba menangkan posisi yang sama lawan komputer.\n3) 20 menit partai model: Botvinnik - Capablanca, AVRO 1938. Tebak langkah pemenang sebelum melihatnya.", "tautan": [{"judul": "Video gajah beda warna", "url": "https://lichess.org/video/YDd3w4Tkkgs"}, {"judul": "Cari di YouTube: Botvinnik Capablanca AVRO 1938", "url": "https://www.youtube.com/results?search_query=Botvinnik+Capablanca+AVRO+1938"}]},
  {"n": 100, "minggu": 15, "hari": "Kamis", "menit": 75, "partai": 1, "selesaiKalau": "3 kalimat rencana tertulis, 1 baris Log Partai", "pembukaan": "penuh", "tautan": [{"materi": true, "judul": "Video pembukaan minggu ini"}, {"judul": "Main rapid di Lichess", "url": "https://lichess.org/"}]},
  {"n": 101, "minggu": 15, "hari": "Jumat", "menit": 10, "partai": 0, "selesaiKalau": "Admin selesai, bullet nol", "tugas": "Libur latihan. Boleh 1 sesi blitz (maksimal 6 partai, 3+2 atau 5+3) kalau semua partai minggu ini sudah tercatat di Log Partai. Kalah 2 kali beruntun, berhenti.\n10 menit admin: konfirmasi pendaftaran turnamen pemanasan.", "tautan": []},
  {"n": 102, "minggu": 15, "hari": "Sabtu", "menit": 150, "partai": 1, "selesaiKalau": "Catatan analisis sendiri selesai sebelum mesin dibuka", "tugas": "1) Main 1 partai panjang 30+20. Fokus: main sesuai repertoar, lihat berapa langkah Anda masih ingat.\n2) Analisis 40 menit tanpa mesin: tulis varian yang Anda hitung dan titik baliknya.\n3) Isi Log Partai.", "tautan": [{"judul": "Main rapid di Lichess", "url": "https://lichess.org/"}, {"judul": "Papan analisis Lichess", "url": "https://lichess.org/analysis"}]},
  {"n": 103, "minggu": 15, "hari": "Minggu", "menit": 75, "partai": 0, "selesaiKalau": "Check-in minggu ini berstatus", "tugas": "1) Periksa 4 partai minggu ini dengan mesin, maksimal 15 menit per partai. Pakai Learn from your mistakes.\n2) Di Log Partai isi Penyebab utama, pelajaran 1 kalimat, dan ubah Dianalisis jadi Ya.\n3) Isi Check-in baris minggu 15.\n4) Baca tugas minggu 16 di tab ini.", "tautan": [{"judul": "Buka Lichess, lihat partai Anda", "url": "https://lichess.org/"}]},
  {"n": 104, "minggu": 16, "hari": "Senin", "menit": 25, "partai": 0, "selesaiKalau": "15 puzzle selesai", "tugas": "Hari ringan: 15 puzzle campuran tingkat Normal, tanpa timer. Berhenti setelah 25 menit.", "tautan": [{"judul": "Puzzle campuran", "url": "https://lichess.org/training"}]},
  {"n": 105, "minggu": 16, "hari": "Selasa", "menit": 60, "partai": 1, "selesaiKalau": "1 baris Log Partai terisi", "tugas": "1) Main 1 partai rapid 15+10. Fokus: pakai waktu, selesaikan setiap partai.\n2) Tulis 2 momen kritis, isi Log Partai.", "tautan": [{"judul": "Main rapid di Lichess", "url": "https://lichess.org/"}]},
  {"n": 106, "minggu": 16, "hari": "Rabu", "menit": 25, "partai": 0, "selesaiKalau": "Ketiganya lulus tanpa salah", "tugas": "Ulangan singkat 25 menit: Lucena, Philidor, dan oposisi. Tidak ada materi baru.", "tautan": [{"judul": "Latihan Basic Rook Endgames", "url": "https://lichess.org/practice/rook-endgames/practicestnambasicrookendgames/pqUSUw8Y"}, {"judul": "Latihan Opposition", "url": "https://lichess.org/practice/pawn-endgames/practicestnamopposition/A4ujYOer"}]},
  {"n": 107, "minggu": 16, "hari": "Kamis", "menit": 30, "partai": 0, "selesaiKalau": "Ringkasan satu halaman diperbarui", "pembukaan": "ringkas", "tautan": [{"materi": true, "judul": "Video pembukaan minggu ini"}, {"judul": "Papan analisis Lichess", "url": "https://lichess.org/analysis"}]},
  {"n": 108, "minggu": 16, "hari": "Jumat", "menit": 10, "partai": 0, "selesaiKalau": "Admin selesai, bullet nol", "tugas": "Libur latihan. Kuota blitz minggu ini nol.\n10 menit admin: siapkan tas: pulpen, minum, FIDE ID, alamat lokasi.", "tautan": []},
  {"n": 109, "minggu": 16, "hari": "Sabtu", "menit": 240, "partai": 2, "selesaiKalau": "Semua ronde selesai, notasi lengkap", "tugas": "Hari turnamen atau simulasi, hari ke-1.\nAda turnamen: main semua ronde, 15 menit puzzle ringan sebelum ronde pertama.\nTidak ada: main 2 partai 30+20 dengan jeda 30 menit, catat notasi tangan.\nSetelah tiap partai tulis 3 momen kritis, jangan buka mesin.", "tautan": [{"judul": "Main rapid di Lichess", "url": "https://lichess.org/"}, {"judul": "Puzzle campuran", "url": "https://lichess.org/training"}]},
  {"n": 110, "minggu": 16, "hari": "Minggu", "menit": 240, "partai": 2, "selesaiKalau": "Semua partai masuk Log Partai, Check-in terisi", "tugas": "Hari turnamen atau simulasi, hari ke-2.\nAda turnamen: main semua ronde, 15 menit puzzle ringan sebelum ronde pertama.\nTidak ada: main 2 partai 30+20 dengan jeda 30 menit, catat notasi tangan.\nMalam: tulis 3 momen kritis, isi Log Partai dan Check-in.", "tautan": [{"judul": "Main rapid di Lichess", "url": "https://lichess.org/"}, {"judul": "Puzzle campuran", "url": "https://lichess.org/training"}]},
  {"n": 111, "minggu": 17, "hari": "Senin", "menit": 75, "partai": 0, "selesaiKalau": "Semua partai turnamen berstatus Ya", "tugas": "1) Periksa semua partai turnamen minggu lalu dengan mesin, 10-15 menit per partai.\n2) Isi Penyebab utama dan pelajaran di Log Partai, ubah Dianalisis jadi Ya.\n3) Pilih 1 kebocoran terbesar, tulis di kolom Hasil.", "tautan": [{"judul": "Papan analisis Lichess", "url": "https://lichess.org/analysis"}, {"judul": "Puzzle campuran", "url": "https://lichess.org/training"}]},
  {"n": 112, "minggu": 17, "hari": "Selasa", "menit": 90, "partai": 2, "selesaiKalau": "2 baris Log Partai terisi", "tugas": "1) Baca pelajaran terakhir di Log Partai (2 menit).\n2) Main 1 partai rapid 15+10. Fokus: ulangi situasi yang gagal di turnamen.\n3) Tulis 2 momen kritis tanpa mesin.\n4) Main partai kedua 15+10, lalu isi 2 baris Log Partai.", "tautan": [{"judul": "Main rapid di Lichess", "url": "https://lichess.org/"}]},
  {"n": 113, "minggu": 17, "hari": "Rabu", "menit": 60, "partai": 0, "selesaiKalau": "Posisi endgame dimenangkan/ditahan 2 kali beruntun", "tugas": "1) 10 menit: 10 puzzle middlegame.\n2) 30 menit endgame: endgame dari partai turnamen Anda. Buka tautannya, lalu coba menangkan posisi yang sama lawan komputer.\n3) 15 menit: tulis apa yang seharusnya Anda mainkan.", "tautan": [{"judul": "Papan analisis Lichess", "url": "https://lichess.org/analysis"}, {"judul": "Puzzle endgame", "url": "https://lichess.org/training/endgame"}]},
  {"n": 114, "minggu": 17, "hari": "Kamis", "menit": 75, "partai": 1, "selesaiKalau": "3 kalimat rencana tertulis, 1 baris Log Partai", "pembukaan": "penuh", "tautan": [{"materi": true, "judul": "Video pembukaan minggu ini"}, {"judul": "Main rapid di Lichess", "url": "https://lichess.org/"}]},
  {"n": 115, "minggu": 17, "hari": "Jumat", "menit": 10, "partai": 0, "selesaiKalau": "Admin selesai, bullet nol", "tugas": "Libur latihan. Boleh 1 sesi blitz (maksimal 6 partai, 3+2 atau 5+3) kalau semua partai minggu ini sudah tercatat di Log Partai. Kalah 2 kali beruntun, berhenti.\n10 menit admin: catat lawan yang berating FIDE di tab Jalur FIDE.", "tautan": []},
  {"n": 116, "minggu": 17, "hari": "Sabtu", "menit": 150, "partai": 1, "selesaiKalau": "Catatan analisis sendiri selesai sebelum mesin dibuka", "tugas": "1) Main 1 partai panjang 30+20. Fokus: ulangi situasi yang gagal di turnamen.\n2) Analisis 40 menit tanpa mesin: tulis varian yang Anda hitung dan titik baliknya.\n3) Isi Log Partai.", "tautan": [{"judul": "Main rapid di Lichess", "url": "https://lichess.org/"}, {"judul": "Papan analisis Lichess", "url": "https://lichess.org/analysis"}]},
  {"n": 117, "minggu": 17, "hari": "Minggu", "menit": 75, "partai": 0, "selesaiKalau": "Check-in minggu ini berstatus", "tugas": "1) Periksa 4 partai minggu ini dengan mesin, maksimal 15 menit per partai. Pakai Learn from your mistakes.\n2) Di Log Partai isi Penyebab utama, pelajaran 1 kalimat, dan ubah Dianalisis jadi Ya.\n3) Isi Check-in baris minggu 17.\n4) Baca tugas minggu 18 di tab ini.", "tautan": [{"judul": "Buka Lichess, lihat partai Anda", "url": "https://lichess.org/"}]},
  {"n": 118, "minggu": 18, "hari": "Senin", "menit": 60, "partai": 0, "selesaiKalau": "4 varian tertulis, skor x/4 di kolom Hasil", "tugas": "1) 10 menit: 10 puzzle Caro-Kann sebagai pemanasan.\n2) 40 menit: 4 puzzle langkah tenang tingkat Harder, 10 menit per posisi. Tulis varian di kertas sebelum menggerakkan buah.\n3) Catat berapa dari 4 yang benar.", "tautan": [{"judul": "Puzzle Caro-Kann", "url": "https://lichess.org/training/Caro-Kann_Defense"}, {"judul": "Puzzle langkah tenang", "url": "https://lichess.org/training/quietMove"}]},
  {"n": 119, "minggu": 18, "hari": "Selasa", "menit": 90, "partai": 2, "selesaiKalau": "2 baris Log Partai terisi", "tugas": "1) Baca pelajaran terakhir di Log Partai (2 menit).\n2) Main 1 partai rapid 15+10. Fokus: masuk middlegame dengan rencana tertulis di kepala.\n3) Tulis 2 momen kritis tanpa mesin.\n4) Main partai kedua 15+10, lalu isi 2 baris Log Partai.", "tautan": [{"judul": "Main rapid di Lichess", "url": "https://lichess.org/"}]},
  {"n": 120, "minggu": 18, "hari": "Rabu", "menit": 60, "partai": 0, "selesaiKalau": "Posisi endgame dimenangkan/ditahan 2 kali beruntun", "tugas": "1) 10 menit: 10 puzzle Caro-Kann.\n2) 30 menit endgame: menteri lawan bidak di baris ke-7. Buka tautannya, lalu coba menangkan posisi yang sama lawan komputer.\n3) 20 menit partai model: Petrosian - Spassky, 1966 game 10. Tebak langkah pemenang sebelum melihatnya.", "tautan": [{"judul": "Cari di YouTube: queen vs pawn 7th rank endgame", "url": "https://www.youtube.com/results?search_query=queen+vs+pawn+7th+rank+endgame"}, {"judul": "Cari di YouTube: Petrosian Spassky 1966 game 10", "url": "https://www.youtube.com/results?search_query=Petrosian+Spassky+1966+game+10"}]},
  {"n": 121, "minggu": 18, "hari": "Kamis", "menit": 75, "partai": 1, "selesaiKalau": "3 kalimat rencana tertulis, 1 baris Log Partai", "pembukaan": "penuh", "tautan": [{"materi": true, "judul": "Video pembukaan minggu ini"}, {"judul": "Main rapid di Lichess", "url": "https://lichess.org/"}]},
  {"n": 122, "minggu": 18, "hari": "Jumat", "menit": 10, "partai": 0, "selesaiKalau": "Admin selesai, bullet nol", "tugas": "Libur latihan. Boleh 1 sesi blitz (maksimal 6 partai, 3+2 atau 5+3) kalau semua partai minggu ini sudah tercatat di Log Partai. Kalah 2 kali beruntun, berhenti.\n10 menit admin: cek lagi jadwal JAPFA dan turnamen lain.", "tautan": []},
  {"n": 123, "minggu": 18, "hari": "Sabtu", "menit": 150, "partai": 1, "selesaiKalau": "Catatan analisis sendiri selesai sebelum mesin dibuka", "tugas": "1) Main 1 partai panjang 30+20. Fokus: masuk middlegame dengan rencana tertulis di kepala.\n2) Analisis 40 menit tanpa mesin: tulis varian yang Anda hitung dan titik baliknya.\n3) Isi Log Partai.", "tautan": [{"judul": "Main rapid di Lichess", "url": "https://lichess.org/"}, {"judul": "Papan analisis Lichess", "url": "https://lichess.org/analysis"}]},
  {"n": 124, "minggu": 18, "hari": "Minggu", "menit": 75, "partai": 0, "selesaiKalau": "Check-in minggu ini berstatus", "tugas": "1) Periksa 4 partai minggu ini dengan mesin, maksimal 15 menit per partai. Pakai Learn from your mistakes.\n2) Di Log Partai isi Penyebab utama, pelajaran 1 kalimat, dan ubah Dianalisis jadi Ya.\n3) Isi Check-in baris minggu 18.\n4) Baca tugas minggu 19 di tab ini.", "tautan": [{"judul": "Buka Lichess, lihat partai Anda", "url": "https://lichess.org/"}]},
  {"n": 125, "minggu": 19, "hari": "Senin", "menit": 60, "partai": 0, "selesaiKalau": "4 varian tertulis, skor x/4 di kolom Hasil", "tugas": "1) 10 menit: 10 puzzle meraih keunggulan sebagai pemanasan.\n2) 40 menit: 4 puzzle varian sangat panjang tingkat Harder, 10 menit per posisi. Tulis varian di kertas sebelum menggerakkan buah.\n3) Catat berapa dari 4 yang benar.", "tautan": [{"judul": "Puzzle meraih keunggulan", "url": "https://lichess.org/training/advantage"}, {"judul": "Puzzle varian sangat panjang", "url": "https://lichess.org/training/veryLong"}]},
  {"n": 126, "minggu": 19, "hari": "Selasa", "menit": 90, "partai": 2, "selesaiKalau": "2 baris Log Partai terisi", "tugas": "1) Baca pelajaran terakhir di Log Partai (2 menit).\n2) Main 1 partai rapid 15+10. Fokus: saat unggul, kurangi permainan balik lawan.\n3) Tulis 2 momen kritis tanpa mesin.\n4) Main partai kedua 15+10, lalu isi 2 baris Log Partai.", "tautan": [{"judul": "Main rapid di Lichess", "url": "https://lichess.org/"}]},
  {"n": 127, "minggu": 19, "hari": "Rabu", "menit": 60, "partai": 0, "selesaiKalau": "Posisi endgame dimenangkan/ditahan 2 kali beruntun", "tugas": "1) 10 menit: 10 puzzle meraih keunggulan.\n2) 30 menit endgame: mengonversi keunggulan. Buka tautannya, lalu coba menangkan posisi yang sama lawan komputer.\n3) 20 menit partai model: Reshevsky - Petrosian, Zurich 1953. Tebak langkah pemenang sebelum melihatnya.", "tautan": [{"judul": "Video Tal - Semeniuk, konversi kualitas", "url": "https://lichess.org/video/VxjhGY-_7GU"}, {"judul": "Cari di YouTube: Reshevsky Petrosian Zurich 1953", "url": "https://www.youtube.com/results?search_query=Reshevsky+Petrosian+Zurich+1953"}]},
  {"n": 128, "minggu": 19, "hari": "Kamis", "menit": 75, "partai": 1, "selesaiKalau": "3 kalimat rencana tertulis, 1 baris Log Partai", "pembukaan": "penuh", "tautan": [{"materi": true, "judul": "Video pembukaan minggu ini"}, {"judul": "Main rapid di Lichess", "url": "https://lichess.org/"}]},
  {"n": 129, "minggu": 19, "hari": "Jumat", "menit": 10, "partai": 0, "selesaiKalau": "Admin selesai, bullet nol", "tugas": "Libur latihan. Boleh 1 sesi blitz (maksimal 6 partai, 3+2 atau 5+3) kalau semua partai minggu ini sudah tercatat di Log Partai. Kalah 2 kali beruntun, berhenti.\n10 menit admin: daftar turnamen utama, urus izin kerja dan penginapan.", "tautan": []},
  {"n": 130, "minggu": 19, "hari": "Sabtu", "menit": 150, "partai": 1, "selesaiKalau": "Catatan analisis sendiri selesai sebelum mesin dibuka", "tugas": "1) Main 1 partai panjang 30+20. Fokus: saat unggul, kurangi permainan balik lawan.\n2) Analisis 40 menit tanpa mesin: tulis varian yang Anda hitung dan titik baliknya.\n3) Isi Log Partai.", "tautan": [{"judul": "Main rapid di Lichess", "url": "https://lichess.org/"}, {"judul": "Papan analisis Lichess", "url": "https://lichess.org/analysis"}]},
  {"n": 131, "minggu": 19, "hari": "Minggu", "menit": 75, "partai": 0, "selesaiKalau": "Check-in minggu ini berstatus", "tugas": "1) Periksa 4 partai minggu ini dengan mesin, maksimal 15 menit per partai. Pakai Learn from your mistakes.\n2) Di Log Partai isi Penyebab utama, pelajaran 1 kalimat, dan ubah Dianalisis jadi Ya.\n3) Isi Check-in baris minggu 19.\n4) Baca tugas minggu 20 di tab ini.", "tautan": [{"judul": "Buka Lichess, lihat partai Anda", "url": "https://lichess.org/"}]},
  {"n": 132, "minggu": 20, "hari": "Senin", "menit": 25, "partai": 0, "selesaiKalau": "15 puzzle selesai", "tugas": "Hari ringan: 15 puzzle campuran tingkat Normal, tanpa timer. Berhenti setelah 25 menit.", "tautan": [{"judul": "Puzzle campuran", "url": "https://lichess.org/training"}]},
  {"n": 133, "minggu": 20, "hari": "Selasa", "menit": 60, "partai": 1, "selesaiKalau": "1 baris Log Partai terisi", "tugas": "1) Main 1 partai rapid 15+10. Fokus: main santai, tanpa melihat rating.\n2) Tulis 2 momen kritis, isi Log Partai.", "tautan": [{"judul": "Main rapid di Lichess", "url": "https://lichess.org/"}]},
  {"n": 134, "minggu": 20, "hari": "Rabu", "menit": 25, "partai": 0, "selesaiKalau": "Ketiganya lulus tanpa salah", "tugas": "Ulangan singkat 25 menit: Lucena, Philidor, dan oposisi. Tidak ada materi baru.", "tautan": [{"judul": "Latihan Basic Rook Endgames", "url": "https://lichess.org/practice/rook-endgames/practicestnambasicrookendgames/pqUSUw8Y"}, {"judul": "Latihan Opposition", "url": "https://lichess.org/practice/pawn-endgames/practicestnamopposition/A4ujYOer"}]},
  {"n": 135, "minggu": 20, "hari": "Kamis", "menit": 30, "partai": 0, "selesaiKalau": "Ringkasan satu halaman diperbarui", "pembukaan": "ringkas", "tautan": [{"materi": true, "judul": "Video pembukaan minggu ini"}, {"judul": "Papan analisis Lichess", "url": "https://lichess.org/analysis"}]},
  {"n": 136, "minggu": 20, "hari": "Jumat", "menit": 10, "partai": 0, "selesaiKalau": "Admin selesai, bullet nol", "tugas": "Libur latihan. Kuota blitz minggu ini nol.\n10 menit admin: cek jadwal ronde, jam mulai, aturan gadget.", "tautan": []},
  {"n": 137, "minggu": 20, "hari": "Sabtu", "menit": 150, "partai": 1, "selesaiKalau": "Catatan analisis sendiri selesai sebelum mesin dibuka", "tugas": "1) Main 1 partai panjang 30+20. Fokus: main santai, tanpa melihat rating.\n2) Analisis 40 menit tanpa mesin: tulis varian yang Anda hitung dan titik baliknya.\n3) Isi Log Partai.", "tautan": [{"judul": "Main rapid di Lichess", "url": "https://lichess.org/"}, {"judul": "Papan analisis Lichess", "url": "https://lichess.org/analysis"}]},
  {"n": 138, "minggu": 20, "hari": "Minggu", "menit": 75, "partai": 0, "selesaiKalau": "Check-in minggu ini berstatus", "tugas": "1) Periksa 2 partai minggu ini dengan mesin, maksimal 15 menit per partai. Pakai Learn from your mistakes.\n2) Di Log Partai isi Penyebab utama, pelajaran 1 kalimat, dan ubah Dianalisis jadi Ya.\n3) Isi Check-in baris minggu 20.\n4) Baca tugas minggu 21 di tab ini.", "tautan": [{"judul": "Buka Lichess, lihat partai Anda", "url": "https://lichess.org/"}]},
  {"n": 139, "minggu": 21, "hari": "Senin", "menit": 25, "partai": 0, "selesaiKalau": "15 puzzle selesai", "tugas": "Hari ringan: 15 puzzle campuran tingkat Normal, tanpa timer. Berhenti setelah 25 menit.", "tautan": [{"judul": "Puzzle campuran", "url": "https://lichess.org/training"}]},
  {"n": 140, "minggu": 21, "hari": "Selasa", "menit": 90, "partai": 2, "selesaiKalau": "2 baris Log Partai terisi", "tugas": "1) Baca pelajaran terakhir di Log Partai (2 menit).\n2) Main 1 partai rapid 15+10. Fokus: rutinitas turnamen: catat notasi, cek blunder.\n3) Tulis 2 momen kritis tanpa mesin.\n4) Main partai kedua 15+10, lalu isi 2 baris Log Partai.", "tautan": [{"judul": "Main rapid di Lichess", "url": "https://lichess.org/"}]},
  {"n": 141, "minggu": 21, "hari": "Rabu", "menit": 25, "partai": 0, "selesaiKalau": "Ketiganya lulus tanpa salah", "tugas": "Ulangan singkat 25 menit: Lucena, Philidor, dan oposisi. Tidak ada materi baru.", "tautan": [{"judul": "Latihan Basic Rook Endgames", "url": "https://lichess.org/practice/rook-endgames/practicestnambasicrookendgames/pqUSUw8Y"}, {"judul": "Latihan Opposition", "url": "https://lichess.org/practice/pawn-endgames/practicestnamopposition/A4ujYOer"}]},
  {"n": 142, "minggu": 21, "hari": "Kamis", "menit": 75, "partai": 1, "selesaiKalau": "3 kalimat rencana tertulis, 1 baris Log Partai", "pembukaan": "penuh", "tautan": [{"materi": true, "judul": "Video pembukaan minggu ini"}, {"judul": "Main rapid di Lichess", "url": "https://lichess.org/"}]},
  {"n": 143, "minggu": 21, "hari": "Jumat", "menit": 10, "partai": 0, "selesaiKalau": "Admin selesai, bullet nol", "tugas": "Libur latihan. Kuota blitz minggu ini nol.\n10 menit admin: siapkan tas turnamen.", "tautan": []},
  {"n": 144, "minggu": 21, "hari": "Sabtu", "menit": 150, "partai": 1, "selesaiKalau": "Catatan analisis sendiri selesai sebelum mesin dibuka", "tugas": "1) Main 1 partai panjang 30+20. Fokus: rutinitas turnamen: catat notasi, cek blunder.\n2) Analisis 40 menit tanpa mesin: tulis varian yang Anda hitung dan titik baliknya.\n3) Isi Log Partai.", "tautan": [{"judul": "Main rapid di Lichess", "url": "https://lichess.org/"}, {"judul": "Papan analisis Lichess", "url": "https://lichess.org/analysis"}]},
  {"n": 145, "minggu": 21, "hari": "Minggu", "menit": 75, "partai": 0, "selesaiKalau": "Check-in minggu ini berstatus", "tugas": "1) Periksa 4 partai minggu ini dengan mesin, maksimal 15 menit per partai. Pakai Learn from your mistakes.\n2) Di Log Partai isi Penyebab utama, pelajaran 1 kalimat, dan ubah Dianalisis jadi Ya.\n3) Isi Check-in baris minggu 21.\n4) Baca tugas minggu 22 di tab ini.", "tautan": [{"judul": "Buka Lichess, lihat partai Anda", "url": "https://lichess.org/"}]},
  {"n": 146, "minggu": 22, "hari": "Senin", "menit": 25, "partai": 0, "selesaiKalau": "15 puzzle selesai", "tugas": "Hari ringan: 15 puzzle campuran tingkat Normal, tanpa timer. Berhenti setelah 25 menit.", "tautan": [{"judul": "Puzzle campuran", "url": "https://lichess.org/training"}]},
  {"n": 147, "minggu": 22, "hari": "Selasa", "menit": 60, "partai": 1, "selesaiKalau": "1 baris Log Partai terisi", "tugas": "1) Main 1 partai rapid 15+10. Fokus: rutinitas turnamen: catat notasi, cek blunder.\n2) Tulis 2 momen kritis, isi Log Partai.", "tautan": [{"judul": "Main rapid di Lichess", "url": "https://lichess.org/"}]},
  {"n": 148, "minggu": 22, "hari": "Rabu", "menit": 25, "partai": 0, "selesaiKalau": "Ketiganya lulus tanpa salah", "tugas": "Ulangan singkat 25 menit: Lucena, Philidor, dan oposisi. Tidak ada materi baru.", "tautan": [{"judul": "Latihan Basic Rook Endgames", "url": "https://lichess.org/practice/rook-endgames/practicestnambasicrookendgames/pqUSUw8Y"}, {"judul": "Latihan Opposition", "url": "https://lichess.org/practice/pawn-endgames/practicestnamopposition/A4ujYOer"}]},
  {"n": 149, "minggu": 22, "hari": "Kamis", "menit": 30, "partai": 0, "selesaiKalau": "Ringkasan satu halaman diperbarui", "pembukaan": "ringkas", "tautan": [{"materi": true, "judul": "Video pembukaan minggu ini"}, {"judul": "Papan analisis Lichess", "url": "https://lichess.org/analysis"}]},
  {"n": 150, "minggu": 22, "hari": "Jumat", "menit": 10, "partai": 0, "selesaiKalau": "Admin selesai, bullet nol", "tugas": "Libur latihan. Kuota blitz minggu ini nol.\n10 menit admin: siapkan tas turnamen.", "tautan": []},
  {"n": 151, "minggu": 22, "hari": "Sabtu", "menit": 240, "partai": 2, "selesaiKalau": "Semua ronde selesai, notasi lengkap", "tugas": "Hari turnamen atau simulasi, hari ke-1.\nAda turnamen: main semua ronde, 15 menit puzzle ringan sebelum ronde pertama.\nTidak ada: main 2 partai 30+20 dengan jeda 30 menit, catat notasi tangan.\nSetelah tiap partai tulis 3 momen kritis, jangan buka mesin.", "tautan": [{"judul": "Main rapid di Lichess", "url": "https://lichess.org/"}, {"judul": "Puzzle campuran", "url": "https://lichess.org/training"}]},
  {"n": 152, "minggu": 22, "hari": "Minggu", "menit": 240, "partai": 2, "selesaiKalau": "Semua partai masuk Log Partai, Check-in terisi", "tugas": "Hari turnamen atau simulasi, hari ke-2.\nAda turnamen: main semua ronde, 15 menit puzzle ringan sebelum ronde pertama.\nTidak ada: main 2 partai 30+20 dengan jeda 30 menit, catat notasi tangan.\nMalam: tulis 3 momen kritis, isi Log Partai dan Check-in.", "tautan": [{"judul": "Main rapid di Lichess", "url": "https://lichess.org/"}, {"judul": "Puzzle campuran", "url": "https://lichess.org/training"}]},
  {"n": 153, "minggu": 23, "hari": "Senin", "menit": 75, "partai": 0, "selesaiKalau": "Semua partai turnamen berstatus Ya", "tugas": "1) Periksa semua partai turnamen minggu lalu dengan mesin, 10-15 menit per partai.\n2) Isi Penyebab utama dan pelajaran di Log Partai, ubah Dianalisis jadi Ya.\n3) Pilih 1 kebocoran terbesar, tulis di kolom Hasil.", "tautan": [{"judul": "Papan analisis Lichess", "url": "https://lichess.org/analysis"}, {"judul": "Puzzle campuran", "url": "https://lichess.org/training"}]},
  {"n": 154, "minggu": 23, "hari": "Selasa", "menit": 60, "partai": 1, "selesaiKalau": "1 baris Log Partai terisi", "tugas": "1) Main 1 partai rapid 15+10. Fokus: main santai, terapkan 1 pelajaran turnamen.\n2) Tulis 2 momen kritis, isi Log Partai.", "tautan": [{"judul": "Main rapid di Lichess", "url": "https://lichess.org/"}]},
  {"n": 155, "minggu": 23, "hari": "Rabu", "menit": 25, "partai": 0, "selesaiKalau": "Ketiganya lulus tanpa salah", "tugas": "Ulangan singkat 25 menit: Lucena, Philidor, dan oposisi. Tidak ada materi baru.", "tautan": [{"judul": "Latihan Basic Rook Endgames", "url": "https://lichess.org/practice/rook-endgames/practicestnambasicrookendgames/pqUSUw8Y"}, {"judul": "Latihan Opposition", "url": "https://lichess.org/practice/pawn-endgames/practicestnamopposition/A4ujYOer"}]},
  {"n": 156, "minggu": 23, "hari": "Kamis", "menit": 30, "partai": 0, "selesaiKalau": "Ringkasan satu halaman diperbarui", "pembukaan": "ringkas", "tautan": [{"materi": true, "judul": "Video pembukaan minggu ini"}, {"judul": "Papan analisis Lichess", "url": "https://lichess.org/analysis"}]},
  {"n": 157, "minggu": 23, "hari": "Jumat", "menit": 10, "partai": 0, "selesaiKalau": "Admin selesai, bullet nol", "tugas": "Libur latihan. Boleh 1 sesi blitz (maksimal 6 partai, 3+2 atau 5+3) kalau semua partai minggu ini sudah tercatat di Log Partai. Kalah 2 kali beruntun, berhenti.\n10 menit admin: hitung jumlah partai lawan pemain berating.", "tautan": []},
  {"n": 158, "minggu": 23, "hari": "Sabtu", "menit": 150, "partai": 1, "selesaiKalau": "Catatan analisis sendiri selesai sebelum mesin dibuka", "tugas": "1) Main 1 partai panjang 30+20. Fokus: main santai, terapkan 1 pelajaran turnamen.\n2) Analisis 40 menit tanpa mesin: tulis varian yang Anda hitung dan titik baliknya.\n3) Isi Log Partai.", "tautan": [{"judul": "Main rapid di Lichess", "url": "https://lichess.org/"}, {"judul": "Papan analisis Lichess", "url": "https://lichess.org/analysis"}]},
  {"n": 159, "minggu": 23, "hari": "Minggu", "menit": 75, "partai": 0, "selesaiKalau": "Check-in minggu ini berstatus", "tugas": "1) Periksa 2 partai minggu ini dengan mesin, maksimal 15 menit per partai. Pakai Learn from your mistakes.\n2) Di Log Partai isi Penyebab utama, pelajaran 1 kalimat, dan ubah Dianalisis jadi Ya.\n3) Isi Check-in baris minggu 23.\n4) Baca tugas minggu 24 di tab ini.", "tautan": [{"judul": "Buka Lichess, lihat partai Anda", "url": "https://lichess.org/"}]},
  {"n": 160, "minggu": 24, "hari": "Senin", "menit": 60, "partai": 0, "selesaiKalau": "4 varian tertulis, skor x/4 di kolom Hasil", "tugas": "1) 10 menit: 10 puzzle zugzwang sebagai pemanasan.\n2) 40 menit: 4 puzzle varian sangat panjang tingkat Harder, 10 menit per posisi. Tulis varian di kertas sebelum menggerakkan buah.\n3) Catat berapa dari 4 yang benar.", "tautan": [{"judul": "Puzzle zugzwang", "url": "https://lichess.org/training/zugzwang"}, {"judul": "Puzzle varian sangat panjang", "url": "https://lichess.org/training/veryLong"}]},
  {"n": 161, "minggu": 24, "hari": "Selasa", "menit": 90, "partai": 2, "selesaiKalau": "2 baris Log Partai terisi", "tugas": "1) Baca pelajaran terakhir di Log Partai (2 menit).\n2) Main 1 partai rapid 15+10. Fokus: pilih langkah aman saat dua langkah sama kuat.\n3) Tulis 2 momen kritis tanpa mesin.\n4) Main partai kedua 15+10, lalu isi 2 baris Log Partai.", "tautan": [{"judul": "Main rapid di Lichess", "url": "https://lichess.org/"}]},
  {"n": 162, "minggu": 24, "hari": "Rabu", "menit": 60, "partai": 0, "selesaiKalau": "Posisi endgame dimenangkan/ditahan 2 kali beruntun", "tugas": "1) 10 menit: 10 puzzle zugzwang.\n2) 30 menit endgame: campuran, tanpa tahu temanya. Buka tautannya, lalu coba menangkan posisi yang sama lawan komputer.\n3) 20 menit partai model: Karpov - Kasparov, 1985 game 16. Tebak langkah pemenang sebelum melihatnya.", "tautan": [{"judul": "Puzzle endgame", "url": "https://lichess.org/training/endgame"}, {"judul": "Cari di YouTube: Karpov Kasparov 1985 game 16", "url": "https://www.youtube.com/results?search_query=Karpov+Kasparov+1985+game+16"}]},
  {"n": 163, "minggu": 24, "hari": "Kamis", "menit": 75, "partai": 1, "selesaiKalau": "3 kalimat rencana tertulis, 1 baris Log Partai", "pembukaan": "penuh", "tautan": [{"materi": true, "judul": "Video pembukaan minggu ini"}, {"judul": "Main rapid di Lichess", "url": "https://lichess.org/"}]},
  {"n": 164, "minggu": 24, "hari": "Jumat", "menit": 10, "partai": 0, "selesaiKalau": "Admin selesai, bullet nol", "tugas": "Libur latihan. Boleh 1 sesi blitz (maksimal 6 partai, 3+2 atau 5+3) kalau semua partai minggu ini sudah tercatat di Log Partai. Kalah 2 kali beruntun, berhenti.\n10 menit admin: daftar turnamen kedua kalau belum cukup 5 partai.", "tautan": []},
  {"n": 165, "minggu": 24, "hari": "Sabtu", "menit": 150, "partai": 1, "selesaiKalau": "Catatan analisis sendiri selesai sebelum mesin dibuka", "tugas": "1) Main 1 partai panjang 30+20. Fokus: pilih langkah aman saat dua langkah sama kuat.\n2) Analisis 40 menit tanpa mesin: tulis varian yang Anda hitung dan titik baliknya.\n3) Isi Log Partai.", "tautan": [{"judul": "Main rapid di Lichess", "url": "https://lichess.org/"}, {"judul": "Papan analisis Lichess", "url": "https://lichess.org/analysis"}]},
  {"n": 166, "minggu": 24, "hari": "Minggu", "menit": 75, "partai": 0, "selesaiKalau": "Check-in minggu ini berstatus", "tugas": "1) Periksa 4 partai minggu ini dengan mesin, maksimal 15 menit per partai. Pakai Learn from your mistakes.\n2) Di Log Partai isi Penyebab utama, pelajaran 1 kalimat, dan ubah Dianalisis jadi Ya.\n3) Isi Check-in baris minggu 24.\n4) Baca tugas minggu 25 di tab ini.", "tautan": [{"judul": "Buka Lichess, lihat partai Anda", "url": "https://lichess.org/"}]},
  {"n": 167, "minggu": 25, "hari": "Senin", "menit": 25, "partai": 0, "selesaiKalau": "15 puzzle selesai", "tugas": "Hari ringan: 15 puzzle campuran tingkat Normal, tanpa timer. Berhenti setelah 25 menit.", "tautan": [{"judul": "Puzzle campuran", "url": "https://lichess.org/training"}]},
  {"n": 168, "minggu": 25, "hari": "Selasa", "menit": 60, "partai": 1, "selesaiKalau": "1 baris Log Partai terisi", "tugas": "1) Main 1 partai rapid 15+10. Fokus: rutinitas turnamen: catat notasi, cek blunder.\n2) Tulis 2 momen kritis, isi Log Partai.", "tautan": [{"judul": "Main rapid di Lichess", "url": "https://lichess.org/"}]},
  {"n": 169, "minggu": 25, "hari": "Rabu", "menit": 25, "partai": 0, "selesaiKalau": "Ketiganya lulus tanpa salah", "tugas": "Ulangan singkat 25 menit: Lucena, Philidor, dan oposisi. Tidak ada materi baru.", "tautan": [{"judul": "Latihan Basic Rook Endgames", "url": "https://lichess.org/practice/rook-endgames/practicestnambasicrookendgames/pqUSUw8Y"}, {"judul": "Latihan Opposition", "url": "https://lichess.org/practice/pawn-endgames/practicestnamopposition/A4ujYOer"}]},
  {"n": 170, "minggu": 25, "hari": "Kamis", "menit": 30, "partai": 0, "selesaiKalau": "Ringkasan satu halaman diperbarui", "pembukaan": "ringkas", "tautan": [{"materi": true, "judul": "Video pembukaan minggu ini"}, {"judul": "Papan analisis Lichess", "url": "https://lichess.org/analysis"}]},
  {"n": 171, "minggu": 25, "hari": "Jumat", "menit": 10, "partai": 0, "selesaiKalau": "Admin selesai, bullet nol", "tugas": "Libur latihan. Kuota blitz minggu ini nol.\n10 menit admin: siapkan tas turnamen.", "tautan": []},
  {"n": 172, "minggu": 25, "hari": "Sabtu", "menit": 240, "partai": 2, "selesaiKalau": "Semua ronde selesai, notasi lengkap", "tugas": "Hari turnamen atau simulasi, hari ke-1.\nAda turnamen: main semua ronde, 15 menit puzzle ringan sebelum ronde pertama.\nTidak ada: main 2 partai 30+20 dengan jeda 30 menit, catat notasi tangan.\nSetelah tiap partai tulis 3 momen kritis, jangan buka mesin.", "tautan": [{"judul": "Main rapid di Lichess", "url": "https://lichess.org/"}, {"judul": "Puzzle campuran", "url": "https://lichess.org/training"}]},
  {"n": 173, "minggu": 25, "hari": "Minggu", "menit": 240, "partai": 2, "selesaiKalau": "Semua partai masuk Log Partai, Check-in terisi", "tugas": "Hari turnamen atau simulasi, hari ke-2.\nAda turnamen: main semua ronde, 15 menit puzzle ringan sebelum ronde pertama.\nTidak ada: main 2 partai 30+20 dengan jeda 30 menit, catat notasi tangan.\nMalam: tulis 3 momen kritis, isi Log Partai dan Check-in.", "tautan": [{"judul": "Main rapid di Lichess", "url": "https://lichess.org/"}, {"judul": "Puzzle campuran", "url": "https://lichess.org/training"}]},
  {"n": 174, "minggu": 26, "hari": "Senin", "menit": 90, "partai": 0, "selesaiKalau": "Semua partai turnamen berstatus Ya", "tugas": "1) Periksa semua partai turnamen minggu lalu dengan mesin, 10-15 menit per partai.\n2) Isi Penyebab utama dan pelajaran di Log Partai, ubah Dianalisis jadi Ya.\n3) Tes: 20 puzzle campuran tingkat Normal, bandingkan dengan tes 30 Desember.", "tautan": [{"judul": "Papan analisis Lichess", "url": "https://lichess.org/analysis"}, {"judul": "Puzzle campuran", "url": "https://lichess.org/training"}]},
  {"n": 175, "minggu": 26, "hari": "Selasa", "menit": 90, "partai": 2, "selesaiKalau": "2 baris Log Partai terisi", "tugas": "1) Baca pelajaran terakhir di Log Partai (2 menit).\n2) Main 1 partai rapid 15+10. Fokus: tunjukkan semua kebiasaan baru.\n3) Tulis 2 momen kritis tanpa mesin.\n4) Main partai kedua 15+10, lalu isi 2 baris Log Partai.", "tautan": [{"judul": "Main rapid di Lichess", "url": "https://lichess.org/"}]},
  {"n": 176, "minggu": 26, "hari": "Rabu", "menit": 50, "partai": 0, "selesaiKalau": "Lucena dan Philidor lulus tanpa salah", "tugas": "Tes endgame lawan komputer, tanpa bantuan:\n1) Oposisi dan petak kunci.\n2) Lucena dan Philidor.\n3) Praktik endgame benteng.\nUlangi hanya yang gagal.", "tautan": [{"judul": "Latihan Opposition", "url": "https://lichess.org/practice/pawn-endgames/practicestnamopposition/A4ujYOer"}, {"judul": "Latihan Basic Rook Endgames", "url": "https://lichess.org/practice/rook-endgames/practicestnambasicrookendgames/pqUSUw8Y"}, {"judul": "Latihan Practical Rook Endings", "url": "https://lichess.org/practice/rook-endgames/practicestnampracticalrookendings/wS23j5Tm"}]},
  {"n": 177, "minggu": 26, "hari": "Kamis", "menit": 30, "partai": 0, "selesaiKalau": "Ringkasan satu halaman diperbarui", "pembukaan": "ringkas", "tautan": [{"materi": true, "judul": "Video pembukaan minggu ini"}, {"judul": "Papan analisis Lichess", "url": "https://lichess.org/analysis"}]},
  {"n": 178, "minggu": 26, "hari": "Jumat", "menit": 10, "partai": 0, "selesaiKalau": "Admin selesai, bullet nol", "tugas": "Libur latihan. Boleh 1 sesi blitz (maksimal 6 partai, 3+2 atau 5+3) kalau semua partai minggu ini sudah tercatat di Log Partai. Kalah 2 kali beruntun, berhenti.\n10 menit admin: cek daftar rating FIDE terbaru.", "tautan": [{"judul": "FIDE Ratings", "url": "https://ratings.fide.com/"}]},
  {"n": 179, "minggu": 26, "hari": "Sabtu", "menit": 150, "partai": 1, "selesaiKalau": "Catatan analisis sendiri selesai sebelum mesin dibuka", "tugas": "1) Main 1 partai panjang 30+20. Fokus: tunjukkan semua kebiasaan baru.\n2) Analisis 40 menit tanpa mesin: tulis varian yang Anda hitung dan titik baliknya.\n3) Isi Log Partai.", "tautan": [{"judul": "Main rapid di Lichess", "url": "https://lichess.org/"}, {"judul": "Papan analisis Lichess", "url": "https://lichess.org/analysis"}]},
  {"n": 180, "minggu": 26, "hari": "Minggu", "menit": 75, "partai": 0, "selesaiKalau": "Check-in minggu ini berstatus", "tugas": "1) Periksa 3 partai minggu ini dengan mesin, maksimal 15 menit per partai. Pakai Learn from your mistakes.\n2) Di Log Partai isi Penyebab utama, pelajaran 1 kalimat, dan ubah Dianalisis jadi Ya.\n3) Isi Check-in baris minggu 26.\n4) Bandingkan hasil dengan minggu 1 di tab Ringkasan, tulis rencana Juli-Desember.", "tautan": [{"judul": "Buka Lichess, lihat partai Anda", "url": "https://lichess.org/"}]}
],
"minggu": [
  {"minggu": 1, "fase": 1, "fokus": "Berhenti bullet, ukur titik awal", "endgame": "Tes awal: oposisi, Lucena, Philidor", "strategi": "Cari 3 penyebab kekalahan terbanyak dari 10 partai rapid terakhir", "aksiFide": "Cek apakah nama Anda sudah ada di ratings.fide.com", "kuotaBlitz": 0, "topik": "Belum ada", "dikuasai": "Minggu ini hanya mengukur titik awal", "tautan": "", "temaPuzzle": "Tes 20 puzzle campuran", "fokusMain": "Jangan melangkah sebelum tahu ancaman lawan"},
  {"minggu": 2, "fase": 1, "fokus": "Temukan 3 kebocoran terbesar", "endgame": "Bidak benteng di baris ke-7, ulangi posisi yang gagal di tes awal", "strategi": "Pilih repertoar tetap, lihat tab Materi Mingguan", "aksiFide": "Hubungi Percasi kota/provinsi: keanggotaan dan cara menerbitkan FIDE ID", "kuotaBlitz": 0, "topik": "Tetapkan repertoar: Queen's Gambit (Putih), King's Indian (lawan d4), Caro-Kann (lawan e4)", "dikuasai": "Struktur bidak dan rencana utama ketiganya. Video minggu ini tentang Queen's Gambit dari sisi Putih dan Hitam", "tautan": "https://www.youtube.com/watch?v=CMy65JeSShw", "temaPuzzle": "Pemanasan: buah gantung. Hitungan: varian panjang", "fokusMain": "Cek skak, makan, dan ancaman sebelum setiap langkah"},
  {"minggu": 3, "fase": 2, "fokus": "Selalu cari 3 langkah kandidat", "endgame": "Oposisi dan petak kunci", "strategi": "Partai model: Capablanca - Spielmann, New York 1927. Repertoar tidak diganti sampai Juni", "aksiFide": "Kirim berkas FIDE ID bila syaratnya sudah jelas", "kuotaBlitz": 0, "topik": "Hitam: pengantar Caro-Kann (1.e4 c6)", "dikuasai": "Tahu respons Anda untuk Advance, Exchange, Classical, Two Knights", "tautan": "https://www.youtube.com/watch?v=Jiz7KLKjLas", "temaPuzzle": "Pemanasan: garpu. Hitungan: varian sangat panjang", "fokusMain": "Di 3 momen penting, sebutkan 3 langkah kandidat"},
  {"minggu": 4, "fase": 2, "fokus": "Lihat posisi akhir dengan jelas", "endgame": "Endgame bidak: bidak bebas jauh, breakthrough", "strategi": "Partai model: Smyslov - Rudakovsky, Moskow 1945 (kuda kuat lawan gajah buruk)", "aksiFide": "Cari klub atau kopdar catur terdekat untuk main papan asli", "kuotaBlitz": 0, "topik": "Hitam: pengantar King's Indian (1.d4 Nf6 2.c4 g6)", "dikuasai": "Urutan ...Bg7, ...d6, ...0-0, dan kapan memilih ...e5 atau ...c5", "tautan": "https://lichess.org/video/ZtGLHip7yk4", "temaPuzzle": "Pemanasan: serangan terbuka. Hitungan: varian sangat panjang", "fokusMain": "Bayangkan posisi akhir sebelum memulai varian"},
  {"minggu": 5, "fase": 2, "fokus": "Motif gabungan", "endgame": "Lucena dan Philidor sampai bisa tanpa berpikir", "strategi": "Partai model: Rubinstein - Salwe, Lodz 1908 (blokade petak lemah)", "aksiFide": "Main minimal 2 partai papan asli dengan jam", "kuotaBlitz": 6, "topik": "Putih: QGD Exchange dan struktur Karlsbad", "dikuasai": "Rencana minority attack b4-b5 dan kapan memilih serangan di sayap raja", "tautan": "https://lichess.org/video/G2F8inwFmk0", "temaPuzzle": "Pemanasan: deflection. Hitungan: interference", "fokusMain": "Cari buah lawan yang punya dua tugas"},
  {"minggu": 6, "fase": 2, "fokus": "Serangan ke raja", "endgame": "Benteng di belakang bidak bebas", "strategi": "Partai model: Botvinnik - Vidmar, Nottingham 1936 (menyerang dengan bidak d terisolasi)", "aksiFide": "Pastikan FIDE ID sudah terbit atau sedang diproses", "kuotaBlitz": 6, "topik": "Hitam: Caro-Kann Advance (3.e5 Bf5)", "dikuasai": "Rencana ...e6 dan ...c5, plus 1 varian lawan h4", "tautan": "https://lichess.org/video/m9uHKJ1WgbM", "temaPuzzle": "Pemanasan: serangan sayap raja. Hitungan: pengorbanan", "fokusMain": "Hitung jumlah penyerang dan pelindung di sekitar raja"},
  {"minggu": 7, "fase": 2, "fokus": "Cari ancaman lawan dulu", "endgame": "Skak samping: benteng bertahan", "strategi": "Partai model: Karpov - Unzicker, Nice 1974 (mencegah permainan lawan)", "aksiFide": "Latihan mencatat notasi tangan sambil main", "kuotaBlitz": 6, "topik": "Hitam: King's Indian Classical (6.Be2 e5), tonton 25 menit pertama", "dikuasai": "Rencana ...f5-f4 dan serangan ke raja saat Putih maju c5. Partai contoh: Taimanov - Najdorf, Zurich 1953", "tautan": "https://lichess.org/video/fFC-MiUZNxA", "temaPuzzle": "Pemanasan: langkah bertahan. Hitungan: langkah tenang", "fokusMain": "Tanya \"apa rencana lawan?\" setiap langkah"},
  {"minggu": 8, "fase": 2, "fokus": "Minggu ringan dan tes 1", "endgame": "Tes: Lucena, Philidor, oposisi", "strategi": "Tulis 5 pelajaran yang paling sering muncul di Log Partai", "aksiFide": "Susun daftar turnamen Maret-Juni dari Percasi dan chess-results", "kuotaBlitz": 6, "topik": "Ulangan ketiga pembukaan", "dikuasai": "Tulis ringkasan satu halaman tanpa melihat catatan", "tautan": "", "temaPuzzle": "Tes 20 puzzle campuran", "fokusMain": "Main santai, tanpa melihat rating"},
  {"minggu": 9, "fase": 3, "fokus": "Endgame benteng aktif", "endgame": "Benteng aktif lawan bidak lebih", "strategi": "Partai model: Capablanca - Tartakower, New York 1924 (raja dan benteng aktif)", "aksiFide": "Pilih turnamen pemanasan untuk April", "kuotaBlitz": 6, "topik": "Putih: lawan Slav (2...c6)", "dikuasai": "Pilih satu setup dan tulis rencana middlegame-nya", "tautan": "https://lichess.org/video/U1A2fGvilsU", "temaPuzzle": "Pemanasan: attraction. Hitungan: varian sangat panjang", "fokusMain": "Aktifkan benteng dan raja saat masuk endgame"},
  {"minggu": 10, "fase": 3, "fokus": "Struktur Karlsbad", "endgame": "Benteng 4 lawan 3 di satu sisi", "strategi": "Partai model: Evans - Opsahl, Dubrovnik 1950 (minority attack)", "aksiFide": "Daftar turnamen pemanasan", "kuotaBlitz": 6, "topik": "Hitam: Caro-Kann Exchange", "dikuasai": "Karlsbad terbalik: sekarang lawan yang memegang rencana Anda di minggu 5", "tautan": "https://www.youtube.com/watch?v=SMIhNIXoMNk", "temaPuzzle": "Pemanasan: buah terjebak. Hitungan: clearance", "fokusMain": "Tentukan sayap mana yang Anda serang sebelum langkah 15"},
  {"minggu": 11, "fase": 3, "fokus": "Minggu ringan (sekitar libur Lebaran)", "endgame": "Ulang Lucena dan Philidor", "strategi": "Baca ulang 3 partai terbaik Anda sendiri", "aksiFide": "Tidak ada", "kuotaBlitz": 6, "topik": "Ulangan ringan", "dikuasai": "Mainkan ulang 10 langkah pertama tiap pembukaan dari ingatan", "tautan": "", "temaPuzzle": "Ringan: puzzle campuran", "fokusMain": "Main santai, tanpa melihat rating"},
  {"minggu": 12, "fase": 3, "fokus": "Main lawan dan dengan bidak d terisolasi", "endgame": "Gajah baik lawan kuda, kuda baik lawan gajah", "strategi": "Partai model: Karpov - Spassky, Montreal 1979 (menekan bidak terisolasi)", "aksiFide": "Main minimal 2 partai papan asli dengan jam", "kuotaBlitz": 6, "topik": "Hitam: Caro-Kann Panov", "dikuasai": "Cara memblokade bidak d4 terisolasi", "tautan": "https://www.youtube.com/watch?v=hWLTjQ8LMeE", "temaPuzzle": "Pemanasan: makan buah pelindung. Hitungan: x-ray", "fokusMain": "Putuskan: tukar buah atau jaga ketegangan"},
  {"minggu": 13, "fase": 3, "fokus": "Bidak gantung dan pertukaran", "endgame": "Fischer - Taimanov, Vancouver 1971 partai 4 (gajah lawan kuda)", "strategi": "Partai model: Fischer - Spassky, Reykjavik 1972 partai 6 (menekan bidak gantung)", "aksiFide": "Cek pengumuman JAPFA FIDE Rated 2027", "kuotaBlitz": 6, "topik": "Hitam: King's Indian Sämisch (5.f3)", "dikuasai": "Pilih satu jawaban, ...c5 atau ...e5, dan rencana kalau Putih rokade panjang", "tautan": "https://www.youtube.com/results?search_query=Kings+Indian+Defense+Samisch+variation+black+plans", "temaPuzzle": "Pemanasan: intermezzo. Hitungan: varian sangat panjang", "fokusMain": "Setiap pertukaran harus punya alasan"},
  {"minggu": 14, "fase": 3, "fokus": "Minggu ringan dan tes 2", "endgame": "Tes: menangkan 3 posisi benteng lawan Stockfish", "strategi": "Tulis ulang 3 kebocoran terbesar. Apakah sudah berubah?", "aksiFide": "Siapkan identitas, FIDE ID, dan anggaran turnamen", "kuotaBlitz": 6, "topik": "Tes repertoar", "dikuasai": "Main 10 langkah pertama 5 varian di papan analisis, cek dengan Opening Explorer", "tautan": "", "temaPuzzle": "Tes 20 puzzle campuran", "fokusMain": "Sisa waktu minimal 50% di langkah 20"},
  {"minggu": 15, "fase": 4, "fokus": "Repertoar Putih", "endgame": "Gajah beda warna", "strategi": "Partai model: Botvinnik - Capablanca, AVRO 1938. Putih: rencana lawan King's Indian", "aksiFide": "Konfirmasi pendaftaran turnamen pemanasan", "kuotaBlitz": 6, "topik": "Putih: lawan King's Indian dengan sistem fianchetto (g3)", "dikuasai": "Rencana Putih, sekaligus jawaban Hitam karena Anda akan bertemu sistem ini juga", "tautan": "https://www.youtube.com/results?search_query=Kings+Indian+Defense+Fianchetto+variation+g3+plans", "temaPuzzle": "Pemanasan: King's Indian. Hitungan: pengorbanan", "fokusMain": "Main sesuai repertoar, lihat berapa langkah Anda masih ingat"},
  {"minggu": 16, "fase": 4, "fokus": "Turnamen pemanasan", "endgame": "Ulangan singkat Lucena dan Philidor", "strategi": "Main sesuai repertoar. Jangan coba pembukaan baru", "aksiFide": "Turnamen papan asli pertama. Target: selesaikan semua ronde, pakai waktu", "kuotaBlitz": 0, "topik": "Ringkasan sebelum turnamen", "dikuasai": "Baca ringkasan satu halaman, tidak menambah varian", "tautan": "", "temaPuzzle": "Ringan: puzzle campuran", "fokusMain": "Pakai waktu, selesaikan setiap partai"},
  {"minggu": 17, "fase": 4, "fokus": "Bedah hasil turnamen pemanasan", "endgame": "Endgame yang muncul di turnamen", "strategi": "Analisis semua partai turnamen tanpa mesin dulu", "aksiFide": "Catat lawan yang sudah berating FIDE di Jalur FIDE", "kuotaBlitz": 6, "topik": "Putih: lawan Nimzo-Indian (3.Nc3 Bb4)", "dikuasai": "Pilih satu jawaban langkah ke-4 dan rencananya", "tautan": "https://lichess.org/video/mWCJ0B1uHrY", "temaPuzzle": "Bedah partai turnamen", "fokusMain": "Ulangi situasi yang gagal di turnamen"},
  {"minggu": 18, "fase": 4, "fokus": "Repertoar Hitam", "endgame": "Menteri lawan bidak di baris ke-7", "strategi": "Partai model: Petrosian - Spassky, 1966 partai 10. Hitam: Caro-Kann Classical", "aksiFide": "Simulasi: 2 partai panjang dalam satu akhir pekan", "kuotaBlitz": 6, "topik": "Hitam: Caro-Kann Classical (4...Bf5)", "dikuasai": "Urutan h4 h6, dan ke mana raja Hitam pergi", "tautan": "https://lichess.org/video/3KvEdj_TcM4", "temaPuzzle": "Pemanasan: Caro-Kann. Hitungan: langkah tenang", "fokusMain": "Masuk middlegame dengan rencana tertulis di kepala"},
  {"minggu": 19, "fase": 4, "fokus": "Mengonversi posisi unggul", "endgame": "Menangkan 5 posisi +2 lawan Stockfish", "strategi": "Partai model: Reshevsky - Petrosian, Zurich 1953 (pengorbanan kualitas)", "aksiFide": "Daftar turnamen utama, urus izin kerja dan penginapan", "kuotaBlitz": 6, "topik": "Hitam: King's Indian lawan London System, tonton 25 menit pertama", "dikuasai": "Setup ...g6, ...Bg7, ...d6 dan dorongan ...e5. Video dari sudut pandang Putih, jadi catat rencana Hitamnya", "tautan": "https://lichess.org/video/8riYW7EC1lQ", "temaPuzzle": "Pemanasan: meraih keunggulan. Hitungan: varian sangat panjang", "fokusMain": "Saat unggul, kurangi permainan balik lawan"},
  {"minggu": 20, "fase": 4, "fokus": "Turunkan beban", "endgame": "Ulangan cepat semua endgame dasar", "strategi": "Baca ringkasan repertoar satu halaman. Tidak menambah materi baru", "aksiFide": "Cek ulang jadwal ronde, jam mulai, dan aturan gadget", "kuotaBlitz": 0, "topik": "Ringkasan sebelum turnamen", "dikuasai": "Perbarui ringkasan satu halaman", "tautan": "", "temaPuzzle": "Ringan: puzzle campuran", "fokusMain": "Main santai, tanpa melihat rating"},
  {"minggu": 21, "fase": 5, "fokus": "Jendela turnamen utama A", "endgame": "Tidak ada materi baru", "strategi": "Setelah ronde: tulis 3 momen kritis, lalu tidur. Mesin menunggu turnamen selesai", "aksiFide": "Turnamen FIDE standar, bila tanggalnya jatuh di minggu ini", "kuotaBlitz": 0, "topik": "Hitam: Caro-Kann Two Knights", "dikuasai": "Reaksi 3...Bg4 dan rencana sesudah Bxf3", "tautan": "https://lichess.org/video/S5OjT1K_s58", "temaPuzzle": "Ringan: puzzle campuran", "fokusMain": "Rutinitas turnamen: catat notasi, cek blunder"},
  {"minggu": 22, "fase": 5, "fokus": "Jendela turnamen utama B", "endgame": "Tidak ada materi baru", "strategi": "Setelah ronde: tulis 3 momen kritis, lalu tidur. Mesin menunggu turnamen selesai", "aksiFide": "JAPFA 2026 jatuh pada 22-26 Mei. Geser minggu 20-22 bila tanggal 2027 berbeda", "kuotaBlitz": 0, "topik": "Ringkasan sebelum turnamen", "dikuasai": "Baca ringkasan satu halaman", "tautan": "", "temaPuzzle": "Ringan: puzzle campuran", "fokusMain": "Rutinitas turnamen: catat notasi, cek blunder"},
  {"minggu": 23, "fase": 5, "fokus": "Pulih dan bedah partai", "endgame": "Endgame yang muncul di turnamen", "strategi": "Analisis semua partai turnamen, isi Log Partai", "aksiFide": "Hitung: sudah 5 partai lawan pemain berating?", "kuotaBlitz": 6, "topik": "Perbaiki pembukaan yang bermasalah di turnamen", "dikuasai": "Satu varian saja, yang paling merugikan", "tautan": "", "temaPuzzle": "Bedah partai turnamen", "fokusMain": "Main santai, terapkan 1 pelajaran turnamen"},
  {"minggu": 24, "fase": 5, "fokus": "Dorong rating Lichess", "endgame": "Tes endgame acak", "strategi": "Partai model: Karpov - Kasparov, 1985 partai 16. Perbaiki satu kebocoran terbesar dari turnamen", "aksiFide": "Daftar turnamen kedua bila partai berating belum cukup 5", "kuotaBlitz": 6, "topik": "Putih: lawan Queen's Gambit Accepted (2...dxc4)", "dikuasai": "Cara merebut kembali c4 dan main e4", "tautan": "https://www.youtube.com/results?search_query=Queens+Gambit+Accepted+how+to+play+as+white", "temaPuzzle": "Pemanasan: zugzwang. Hitungan: varian sangat panjang", "fokusMain": "Pilih langkah aman saat dua langkah sama kuat"},
  {"minggu": 25, "fase": 5, "fokus": "Turnamen kedua atau partai panjang", "endgame": "Ulangan singkat", "strategi": "Main sesuai repertoar", "aksiFide": "Lengkapi partai lawan pemain berating", "kuotaBlitz": 0, "topik": "Ringkasan sebelum turnamen", "dikuasai": "Baca ringkasan satu halaman", "tautan": "", "temaPuzzle": "Ringan: puzzle campuran", "fokusMain": "Rutinitas turnamen: catat notasi, cek blunder"},
  {"minggu": 26, "fase": 5, "fokus": "Evaluasi akhir", "endgame": "Tes: semua endgame dasar", "strategi": "Susun rencana Juli-Desember dari data Log Partai", "aksiFide": "Cek daftar rating FIDE terbaru", "kuotaBlitz": 6, "topik": "Evaluasi repertoar", "dikuasai": "Hitung skor tiap pembukaan dari Log Partai, putuskan mana yang dipertahankan", "tautan": "", "temaPuzzle": "Tes 20 puzzle campuran", "fokusMain": "Tunjukkan semua kebiasaan baru"}
],
"fase": [
  "Reset",
  "Hitungan",
  "Endgame & strategi",
  "Persiapan turnamen",
  "Turnamen FIDE"
],
"pengantarMateri": {
  "repertoar": "Repertoar: Queen's Gambit (Putih), King's Indian (Hitam lawan d4), Caro-Kann (Hitam lawan e4). Ganti Topik dan Tautan di sini kalau mau mengubahnya; tugas hari Kamis ikut berubah.",
  "polaUmum": "Pola umum: Queen's Gambit dan Caro-Kann berbagi struktur Karlsbad dan bidak d terisolasi. King's Indian sering berujung pusat tertutup: Putih menyerang sayap menteri, Hitam menyerang raja dengan ...f5."
},
"titikEvaluasi": [
  {
    "minggu": 4,
    "isi": "Nol bullet dan nol blitz 4 minggu. FIDE ID sudah diurus."
  },
  {
    "minggu": 9,
    "isi": "Semua partai dianalisis. Lucena dan Philidor lulus tes."
  },
  {
    "minggu": 14,
    "isi": "Akurasi puzzle naik dari minggu 1. Turnamen pemanasan terdaftar."
  },
  {
    "minggu": 17,
    "isi": "Minimal 1 turnamen papan asli selesai."
  },
  {
    "minggu": 22,
    "isi": "Turnamen FIDE standar pertama selesai."
  },
  {
    "minggu": 26,
    "isi": "5 partai atau lebih lawan pemain berating. Rating 2200 di kategori patokan."
  }
],
"penyebab": [
  {
    "nama": "Blunder satu langkah",
    "obat": "Sebelum melangkah, cek: skak, makan, ancaman lawan"
  },
  {
    "nama": "Salah hitung varian",
    "obat": "Tambah 1 sesi hitungan, tulis varian lengkap"
  },
  {
    "nama": "Krisis waktu",
    "obat": "Di langkah 20 sisa waktu minimal 50%. Main 30+20 lebih sering"
  },
  {
    "nama": "Rencana keliru",
    "obat": "Ulang partai model dengan struktur yang sama"
  },
  {
    "nama": "Pembukaan",
    "obat": "Perbaiki 1 varian yang kalah saja, bukan seluruh repertoar"
  },
  {
    "nama": "Endgame",
    "obat": "Tambah 20 menit endgame hari Rabu"
  },
  {
    "nama": "Gagal konversi",
    "obat": "Mainkan 5 posisi unggul lawan Stockfish"
  },
  {
    "nama": "Terburu-buru / emosi",
    "obat": "Kuota blitz minggu depan nol, maksimal 2 partai per hari"
  }
],
"caraPakai": {
  "judul": "Cara memakai planner ini",
  "isi": [
    {
      "kapan": "Setiap hari, 1 menit",
      "tab": "Harian",
      "apa": "Baca tugas hari ini, klik tautannya, kerjakan. Setelah selesai centang Selesai dan tulis Hasil, misalnya \"3/4 benar\""
    },
    {
      "kapan": "Setiap selesai partai serius, 2 menit",
      "tab": "Log Partai",
      "apa": "Satu baris per partai: tanggal, kontrol waktu, warna, rating lawan, hasil. Dianalisis = Belum"
    },
    {
      "kapan": "Minggu malam, 5 menit",
      "tab": "Log Partai",
      "apa": "Lengkapi Penyebab utama dan pelajaran 1 kalimat, ubah Dianalisis jadi Ya"
    },
    {
      "kapan": "Minggu malam, 2 menit",
      "tab": "Check-in",
      "apa": "Isi 3 angka: partai bullet, partai blitz, rating Lichess. Jam latihan dan jumlah partai terisi sendiri"
    },
    {
      "kapan": "Akhir minggu 4, 9, 14, 17, 22, 26",
      "tab": "Ringkasan",
      "apa": "Bandingkan Titik evaluasi: target dan aktual"
    }
  ],
  "status": [
    {
      "status": "Lolos",
      "arti": "Semua syarat minggu itu terpenuhi. Target: minimal 20 dari 26 minggu"
    },
    {
      "status": "Bullet lagi",
      "arti": "Ada partai bullet. Kuota blitz minggu depan nol"
    },
    {
      "status": "Blitz lewat kuota",
      "arti": "Blitz melebihi jatah. Kuota minggu depan nol"
    },
    {
      "status": "Jam kurang",
      "arti": "Kurang dari 75% menit latihan minggu itu dicentang. Batasnya bisa diubah di Ringkasan"
    },
    {
      "status": "Partai kurang",
      "arti": "Partai serius di Log Partai di bawah target"
    },
    {
      "status": "Belum dianalisis",
      "arti": "Ada partai yang belum berstatus Ya"
    }
  ],
  "berantakan": [
    {
      "situasi": "Terlewat 1-2 hari",
      "lakukan": "Biarkan kosong dan lanjut ke hari ini. Jangan ditumpuk"
    },
    {
      "situasi": "Waktu hanya 20 menit",
      "lakukan": "Kerjakan langkah 1 saja, lalu centang bila setidaknya separuh selesai"
    },
    {
      "situasi": "Yang tidak boleh dilewat",
      "lakukan": "Partai panjang Sabtu dan analisis Minggu"
    },
    {
      "situasi": "Sakit atau dinas seminggu",
      "lakukan": "Lewati minggu itu dan lanjut sesuai tanggal"
    },
    {
      "situasi": "Turnamen jatuh di hari lain",
      "lakukan": "Hari turnamen menggantikan tugas hari itu. Tetap isi Log Partai"
    }
  ]
},
"polaMinggu": {
  "judul": "Pola satu minggu biasa (tugas rinci per tanggal ada di tab Harian)",
  "hari": [
    {
      "hari": "Senin",
      "menit": 60,
      "sesi": "Hitungan",
      "cara": "10 menit puzzle pemanasan, lalu 4 posisi sulit. Tulis varian di kertas sebelum menggerakkan buah"
    },
    {
      "hari": "Selasa",
      "menit": 90,
      "sesi": "2 partai 15+10",
      "cara": "Selesai satu partai, tulis 2 momen kritis sebelum mulai partai kedua"
    },
    {
      "hari": "Rabu",
      "menit": 60,
      "sesi": "Endgame + partai model",
      "cara": "10 menit puzzle, 30 menit endgame, 20 menit partai model"
    },
    {
      "hari": "Kamis",
      "menit": 75,
      "sesi": "Pembukaan + 1 partai 15+10",
      "cara": "25 menit video dan 3 kalimat rencana, lalu 1 partai"
    },
    {
      "hari": "Jumat",
      "menit": 10,
      "sesi": "Libur + admin FIDE",
      "cara": "Mulai minggu 5: di sinilah satu-satunya sesi blitz, sesuai kuota"
    },
    {
      "hari": "Sabtu",
      "menit": 150,
      "sesi": "1 partai panjang 30+20",
      "cara": "Main di meja, ponsel di ruang lain. Langsung analisis 40 menit tanpa mesin"
    },
    {
      "hari": "Minggu",
      "menit": 75,
      "sesi": "Analisis + check-in",
      "cara": "Periksa partai dengan mesin, isi Log Partai, lalu Check-in"
    }
  ]
},
"aturan": [
  {
    "nama": "Bullet nol",
    "isi": "Selama 26 minggu, tanpa pengecualian"
  },
  {
    "nama": "Blitz nol 4 minggu",
    "isi": "Minggu 1-4. Sesudahnya satu sesi per minggu, maksimal 6 partai, hanya 3+2 atau 5+3"
  },
  {
    "nama": "Bayar dulu",
    "isi": "Blitz baru boleh dibuka kalau semua partai serius minggu itu sudah tercatat di Log Partai beserta 2 momen kritisnya"
  },
  {
    "nama": "Dua kalah, berhenti",
    "isi": "Kalah 2 kali berturut-turut berarti sesi selesai, walau kuota masih ada"
  },
  {
    "nama": "Persulit aksesnya",
    "isi": "Hapus aplikasi catur dari ponsel. Main hanya di laptop, di meja, pada jam yang dijadwalkan"
  },
  {
    "nama": "Pengganti saat ingin main",
    "isi": "Kerjakan 5 puzzle tanpa timer atau jalan 10 menit, lalu catat pemicunya di Check-in"
  },
  {
    "nama": "Kalau kebablasan",
    "isi": "Catat jumlahnya dengan jujur, kuota blitz minggu berikutnya nol, lalu lanjutkan rencana. Jangan mengulang dari minggu 1"
  }
],
"rutinitas": [
  "Apa yang diancam lawan dengan langkah terakhirnya?",
  "Skak, makan, dan ancaman yang tersedia untuk kedua pihak",
  "Minimal 2 langkah kandidat, baru menghitung",
  "Setelah memilih: apakah langkah ini blunder? Lihat papan sekali lagi"
],
"buku": [
  {
    "bidang": "Taktik",
    "sumber": "Lichess Puzzles menurut tema; The Woodpecker Method (Smith & Tikkanen)",
    "catatan": "Mulai dari yang gratis"
  },
  {
    "bidang": "Endgame",
    "sumber": "100 Endgames You Must Know (Jesus de la Villa)",
    "catatan": "Sekitar 2 topik per minggu, sesuai Rencana"
  },
  {
    "bidang": "Strategi",
    "sumber": "Simple Chess (Michael Stean) atau How to Reassess Your Chess (Jeremy Silman)",
    "catatan": "Pilih satu, jangan keduanya"
  },
  {
    "bidang": "Cara berlatih",
    "sumber": "Pump Up Your Rating (Axel Smith)",
    "catatan": "Dibaca pada minggu ringan"
  },
  {
    "bidang": "Repertoar",
    "sumber": "Lichess Study dan Opening Explorer",
    "catatan": "Satu study per warna, isi rencana dan bukan hafalan"
  }
],
"fide": {
  "catatanKalkulator": "Angka awal di kalkulator hanya contoh. FIDE menambahkan 2 lawan bayangan berating 1800 yang dianggap remis. Hasil bisa meleset beberapa poin dari tabel resmi.",
  "contoh": {
    "partai": 7,
    "rata": 1750,
    "skor": 3.5
  },
  "langkah": [
    {
      "isi": "Cari nama Anda di ratings.fide.com. Jangan sampai punya dua FIDE ID",
      "minggu": 1
    },
    {
      "isi": "Hubungi Percasi kota/provinsi: syarat, biaya, dan cara menerbitkan FIDE ID",
      "minggu": 2
    },
    {
      "isi": "Simpan nomor FIDE ID di sini setelah terbit",
      "minggu": 6
    },
    {
      "isi": "Main papan asli dengan jam dan catatan notasi, minimal 4 partai",
      "minggu": 12
    },
    {
      "isi": "Selesaikan satu turnamen pemanasan",
      "minggu": 16
    },
    {
      "isi": "Selesaikan turnamen FIDE standar pertama",
      "minggu": 22
    },
    {
      "isi": "Capai 5 partai lawan pemain berating, skor minimal setengah poin",
      "minggu": 25
    }
  ],
  "aturan": [
    {
      "hal": "Minimal partai",
      "isi": "5 partai lawan pemain berating. Boleh digabung dari beberapa turnamen dalam 26 bulan",
      "sumber": "FIDE Handbook B02",
      "url": "https://handbook.fide.com/chapter/B022024"
    },
    {
      "hal": "Batas bawah dan atas",
      "isi": "Rating pertama minimal 1400, maksimal 2200",
      "sumber": "FIDE Handbook B02",
      "url": "https://handbook.fide.com/chapter/B022024"
    },
    {
      "hal": "Partai tidak dimainkan",
      "isi": "Menang WO tidak dihitung",
      "sumber": "FIDE Handbook B02",
      "url": "https://handbook.fide.com/chapter/B022024"
    },
    {
      "hal": "Laju awal",
      "isi": "K = 40 sampai 30 partai, jadi rating bergerak cepat di awal",
      "sumber": "FIDE Handbook B02",
      "url": "https://handbook.fide.com/chapter/B022024"
    },
    {
      "hal": "Kontrol waktu standar",
      "isi": "Sejak November 2026, 60+30 dihitung standar tanpa izin khusus. Masih bisa ditinjau ulang",
      "sumber": "FIDE, 13 Nov 2026",
      "url": "https://fide.com/faster-60-and-45-minute-time-controls-now-eligible-for-ratings-and-norms-federations-to-review-changes"
    },
    {
      "hal": "Perkiraan kekuatan",
      "isi": "Lichess klasik 2090 kira-kira FIDE 1800; 2225 kira-kira 1910. Sebaran antarpemain lebar",
      "sumber": "Konverter ChessDojo 2024",
      "url": "https://lichess.org/@/NoseKnowsAll/blog/introducing-a-universal-rating-converter-for-2024/X2QAH27t"
    }
  ],
  "judulTurnamen": "Turnamen yang perlu dipantau (per 25 Desember 2026)",
  "turnamen": [
    {
      "nama": "KGCC Catur Klasik, Kelapa Gading",
      "tanggal": "2-3 Jan 2027",
      "catatan": "30+30. Tidak ada label FIDE. Cocok untuk merasakan papan asli",
      "sumber": "mytourneys",
      "url": "https://www.mytourneys.com/tournaments/t/kelapa-gading-chess-club-kgcc-catur-klasik-d636e5"
    },
    {
      "nama": "Ra Suites Canichess FIDE Rated, Simatupang",
      "tanggal": "9-10 Jan 2027",
      "catatan": "Berlabel FIDE. Kontrol waktu belum diketahui; tanyakan apakah standar atau rapid",
      "sumber": "mytourneys",
      "url": "https://www.mytourneys.com/tournaments/t/ra-suites-canichess-fide-rated-tournament-2027-27caab"
    },
    {
      "nama": "Percasi-SCUA FIDE Rated",
      "tanggal": "2027 belum diumumkan",
      "catatan": "Edisi 3: 14-18 Jan 2026 di Bandung, 62 pecatur, 9 ronde standar",
      "sumber": "Gesuri",
      "url": "https://www.gesuri.id/pemerintahan/utut-adianto-turnamen-catur-percasi-scua-fide-rated-menambah-rating-internasional-b2pNcZbcXx"
    },
    {
      "nama": "JAPFA FIDE Rated, Jakarta",
      "tanggal": "2027 belum diumumkan",
      "catatan": "Sasaran utama. 2025: 10-15 Mei. 2026: 22-26 Mei, 90+30, sekitar 350 pecatur",
      "sumber": "FIDE",
      "url": "https://ratings.fide.com/tournament_information.phtml?event=478491"
    },
    {
      "nama": "Seri FIDE Rated Surabaya (BG Junction)",
      "tanggal": "2027 belum diumumkan",
      "catatan": "Nov 2026 rapid dan blitz; 18-22 Des 2026 standar",
      "sumber": "VIVA Jatim",
      "url": "https://jatim.viva.co.id/kabar/29178-252-pecatur-dari-4-negara-ramaikan-catur-fide-rated-unair-its-dipuji-pb-percasi"
    }
  ]
},
"pilihan": {
  "patokan": [
    "Rapid (15+10)",
    "Klasik (30+20)"
  ],
  "kontrol": [
    "10+5",
    "15+10",
    "30+20",
    "45+45",
    "60+30",
    "90+30",
    "Lainnya"
  ],
  "hasil": [
    "Menang",
    "Remis",
    "Kalah"
  ],
  "tempat": [
    "Online",
    "OTB"
  ],
  "warna": [
    "Putih",
    "Hitam"
  ],
  "penyebab": [
    "Tidak ada",
    "Blunder satu langkah",
    "Salah hitung varian",
    "Krisis waktu",
    "Rencana keliru",
    "Pembukaan",
    "Endgame",
    "Gagal konversi",
    "Terburu-buru / emosi"
  ],
  "dianalisis": [
    "Ya",
    "Belum"
  ]
},
"catatanTab": {
  "harian": "Kerjakan tugas hari ini, centang Selesai, tulis Hasil. Menit dari hari yang dicentang otomatis masuk ke Check-in.",
  "log": "Isi satu baris per partai serius (10 menit ke atas). Contoh pelajaran: \"Langkah 23 saya makan bidak b2 tanpa melihat Kd5; seharusnya cek langkah paksa lawan dulu.\"",
  "checkin": "Setiap Minggu malam isi 3 angka: Partai bullet, Partai blitz, Rating Lichess. Kolom lain terhitung sendiri dari Harian dan Log Partai.",
  "ringkasan": "30 Desember 2026 - 27 Juni 2027. Pengaturan boleh Anda ubah; semua target ikut menyesuaikan."
},
"judul": "Menuju 2200 Lichess dan rating FIDE pertama",
"bawaan": {
  "mulai": "2026-12-30",
  "target": 2200,
  "porsi": 0.75,
  "patokan": "Rapid (15+10)"
}
};
if (typeof module !== "undefined") module.exports = { RENCANA };
