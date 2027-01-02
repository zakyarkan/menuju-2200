---
name: Menuju 2200
description: Planner catur 26 minggu, lima fase latihan dicetak dengan lima tinta.
colors:
  petrol: "#0E6B66"
  oker: "#955600"
  kobalt: "#2456B8"
  prem: "#7C3069"
  hitam-cetak: "#1B2422"
  merah-larangan: "#C4262E"
  alas: "#EFF3F1"
  lembar: "#FFFFFF"
  tinta: "#14211F"
  tinta-redup: "#4A5A56"
  garis-halus: "#DCE4E1"
typography:
  display:
    fontFamily: "Golos Text, system-ui, sans-serif"
    fontSize: "72px"
    fontWeight: 900
    lineHeight: 0.92
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Golos Text, system-ui, sans-serif"
    fontSize: "32px"
    fontWeight: 900
    lineHeight: 1.05
    letterSpacing: "-0.035em"
  title:
    fontFamily: "Golos Text, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 700
    lineHeight: 1.3
  body:
    fontFamily: "Golos Text, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
rounded:
  none: "0"
components:
  button-default:
    textColor: "{colors.tinta}"
    rounded: "{rounded.none}"
    padding: "9px 18px"
    height: "46px"
  button-primary:
    backgroundColor: "{colors.tinta}"
    textColor: "{colors.lembar}"
    rounded: "{rounded.none}"
  button-danger:
    backgroundColor: "{colors.merah-larangan}"
    textColor: "{colors.lembar}"
    rounded: "{rounded.none}"
---

# Design System: Menuju 2200

## Overview

**Creative North Star: "Majalah catur dua tinta, 1960-an"**

Rencana 26 minggu diperlakukan seperti lima edisi majalah catur. Tiap fase punya tintanya sendiri, dan menu serta tanda selesai memakai tinta fase yang sedang berjalan. Pemakai tahu sedang di fase mana tanpa membaca apa pun.

Aplikasi ini alat kerja di laptop saat latihan. Tugas hari ini selalu datang lebih dulu, papan perjalanan 180 petak menyusul di kanan.

**Key Characteristics:**
- Bidang warna datar, sudut siku, garis tinta 2px, tanpa bayangan.
- Satu keluarga huruf dari 400 sampai 900.
- Merah hanya untuk bullet, blitz, dan tindakan menghapus.

## Colors

Lima tinta cetak di atas kertas dingin. Semua token ada di awal `css/gaya.css`, dengan pasangan untuk tema gelap di `:root[data-tema='gelap']`.

### Primary
- **Petrol** (#0E6B66): fase 1, Reset.
- **Oker** (#955600): fase 2, Hitungan.
- **Kobalt** (#2456B8): fase 3, Endgame & strategi.
- **Prem** (#7C3069): fase 4, Persiapan turnamen.
- **Hitam cetak** (#1B2422): fase 5, Turnamen FIDE.

### Neutral
- **Alas** (#EFF3F1): latar halaman. **Lembar** (#FFFFFF): bidang isi di atasnya.
- **Tinta** (#14211F): teks, garis utama, tombol utama. **Tinta redup** (#4A5A56): teks pendamping.

### Named Rules
**The Lima Tinta Rule.** Warna fase dipilih lewat atribut `data-fase="1"` sampai `"5"`, lalu dipakai sebagai `--f` (tanda), `--rel` (bidang dengan teks putih), `--f-muda` dan `--f-muda2` (latar). Jangan menulis warna fase langsung di komponen.

**The Merah Rule.** Merah berarti bullet, blitz, kalah, lewat batas, atau menghapus. Tidak pernah untuk hiasan.

## Typography

**Display / Body Font:** Golos Text, berkas variabel sendiri di `fonts/`.

### Hierarchy
- **Display** (900, 72px, 0.92): tanggal di Hari ini. Satu baris dan lebih kecil di layar pendek; 40px di HP.
- **Judul halaman** (900, 56px, 0.96): h1 halaman lain; 44px di HP.
- **Headline** (900, 32px, 1.05): h2.
- **Title** (700, 18px, 1.3): h3.
- **Body** (400, 17px): isi; langkah harian 20px. Batas bawah 12px, hanya untuk label papan.
- Angka di tabel dan jam memakai `tabular-nums`.

## Layout

Menu kiri berupa rel ikon 72px yang melebar menjadi 252px di atas isi halaman saat didatangi kursor; isi maksimal 1240px. Hari ini dibagi dua: tugas di kiri, lembar perjalanan di kanan (50%, maksimal 780px). Di bawah 1140px menjadi satu kolom, di bawah 760px menu pindah ke bilah bawah. Tinggi layar 860px ke bawah memakai tanggal satu baris supaya semua langkah langsung terlihat.

## Elevation & Depth

Tidak ada bayangan. Kedalaman datang dari bidang putih di atas alas, garis tinta 2px untuk batas bagian, dan garis halus 1px untuk baris.

## Shapes

Semua sudut siku. Petak catur berselang-seling adalah bentuk yang berulang: papan perjalanan, baris tujuh hari, ikon aplikasi.

## Components

### Buttons
Garis 2px, tinggi minimal 46px, menyusut ke 0.97 saat ditekan (160ms). Hitam penuh untuk tindakan utama, merah penuh untuk menahan bullet dan menghapus.

### Inputs
Garis 2px tinta redup, menjadi warna fase saat fokus. Latar berlawanan dengan bidang di belakangnya.

### Menu kiri
Bawaannya hanya ikon. Melebar saat didatangi kursor atau fokus keyboard (240ms), tanpa menggeser isi. Di layar sentuh, ketukan pertama membuka dan ketukan kedua memilih. Warnanya tinta fase penuh, tidak tembus. Ikonnya `rupa(nama, 1.7)`.

### Kaca buram
Hanya untuk bagian yang melayang di atas isi yang digulir: kepala fase di Rencana, saringan Harian, tombol selesai di Hari ini, jam, pesan bawah, kiat, dialog, dan bilah bawah HP. Kadarnya di token `--pekat*` dan `--buram-*` pada awal `css/gaya.css`; `brightness()` di sana menahan latar supaya teks tetap terbaca. Semuanya kembali pekat kalau pengguna mengurangi transparansi. Kepala "Tahan 10 menit" dan jam yang habis tetap pekat karena itu peringatan.

Saringan Harian menempel di atas dan tombol selesai menempel di bawah layar saat digulir (di atas 760px).

### Papan 180 petak
Satu petak per hari, satu kolom per minggu. Penuh berarti selesai, bergaris berarti terlewat, muda berarti belum tiba, sudut merah berarti kebablasan. Saat hari ditandai selesai, petaknya dicap (320ms) dan bidaknya melompat (560ms).

### Dialog dan pesan bawah
Dialog masuk 250ms dan keluar 200ms; di HP naik dari bawah. Pesan bawah memakai transisi, bukan keyframe, supaya aman ditumpuk.

## Do's and Don'ts

### Do:
- **Do** pakai `rupa('nama')` di `js/alat.js` untuk ikon garis baru (kotak 18, tebal 2.6; 1.7 untuk menu kiri).
- **Do** beri versi lembut di blok `prefers-reduced-motion` untuk setiap gerak baru.
- **Do** naikkan `VERSI` di `sw.js` dan `?v=` di `index.html` setiap file aplikasi berubah.

### Don't:
- **Don't** beri animasi saat pindah halaman; itu dilakukan puluhan kali sehari.
- **Don't** pakai karakter seperti ✓ atau › sebagai ikon.
- **Don't** tambah bayangan, sudut membulat, gradasi, atau kaca pada bidang yang diam (tidak ada yang terlihat di baliknya).
