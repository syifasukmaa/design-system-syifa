# Arah visual Syifa Design System

Syifa dipakai untuk beberapa proyek dengan satu bahasa antarmuka. Dasarnya hangat, sederhana, mudah dibaca, dan memiliki hirarki yang jelas. Dokumentasi menampilkan satu komponen per halaman agar pengguna bisa membandingkan pratinjau dan menyalin kode tanpa mencari di halaman panjang.

## Dasar bersama

- **Tipografi:** Poppins untuk judul, teks, tombol, dan kode antarmuka. Tidak ada font display lain di situs dokumentasi.
- **Warna dasar:** permukaan krem hangat, teks cokelat tua, amber untuk aksi utama. Komponen hanya memakai token semantik dari `src/tailwind/syifa.css`.
- **Bentuk:** kontrol `rounded-md` (12 px), kartu `rounded-lg` (18 px), panel besar `rounded-xl` (24 px). Sudut terasa lembut tanpa menjadi kapsul.
- **Aksi:** satu tombol amber yang dominan per layar. Aksi lain memakai marun atau netral.
- **Hirarki:** judul halaman, ringkasan, pratinjau, lalu kode. Bayangan hanya dipakai untuk elemen yang melayang seperti toast dan dialog.
- **Gerak:** transisi singkat untuk perubahan keadaan; patuhi `prefers-reduced-motion`.

## Tema proyek

| Proyek | Status | Arah warna |
| --- | --- | --- |
| Qori Tilawah | Tema tersedia | Krem `#FAF6F0`, marun `#521301`, amber `#FFB901` berdasarkan landing Qori Tilawah |
| Reading Book Tracker | Tema tersedia | Biru laut `#0075B5`, navy `#00174D`, latar `#F5FBFF`; mode gelap dari frontend aktif |
| Portofolio | Tema tersedia | BlueGrey dan Ocean Blue dari web-portofolio-astro |

Landing Qori Tilawah di `../qori_tilawah/landing-page/` menjadi sumber warna tema Qori. Foto, logo, klaim, dan susunan kontennya tidak menjadi komponen umum Syifa. Tema proyek hanya menimpa token semantik dan harus bekerja pada mode terang serta gelap.

## Kartu

Kartu dasar untuk ringkasan; editorial untuk cerita; layanan untuk rincian jasa; metrik untuk data; media untuk karya atau dokumentasi; ringkas untuk navigasi. Pilih berdasarkan isi. Varian baru hanya ditambah bila kebutuhan berulang dan tidak ditangani oleh varian yang ada.

## Perbaikan dokumentasi dan kontrol

Dokumentasi dibaca sebagai ruang kerja untuk memilih dan membawa komponen ke proyek pribadi: ENERGY 2 / RHYTHM 2 / MOTION 1. Judul dan ruang kosong membentuk hierarki; kartu dipakai untuk kelompok pengaturan, sementara isi panduan tetap terbuka agar tidak terasa seperti tumpukan kotak.

- Palet Reading Book berasal dari tema classic dan dark frontend aktif, bukan token bersama yang masih memakai krem. Border kontrol diperkuat untuk pengenalan kontrol. Super Backoffice dikeluarkan sesuai cakupan pemilik.
- Poppins tetap seragam di semua tema untuk menjaga identitas dokumentasi dan keterbacaan contoh.
- Header memakai kolom samping yang seimbang agar menu di tengah tidak bergeser karena panjang merek.
- Garis tepi dokumentasi dikurangi; permukaan dan jarak mengelompokkan isi tanpa membingkai semua bagian.
- Navbar landing mengikuti lima tujuan pada referensi pemilik: ikon beranda, resume, proyek di tengah yang terangkat, sertifikat, dan kontak. Ikon menjelaskan tujuan; garis aktif dan label membuat status tidak bergantung pada warna.
- Tombol memakai radius md di semua preset. Batas maksimum xl tidak berlaku pada track dan thumb switch karena bentuk sakelar membulat diminta secara eksplisit.
- Checkbox menggunakan kotak 32 px dengan centang, label, dan area sentuh minimal 44 px. Switch memakai track 64 × 36 px dengan thumb 32 px dan target 44 px.
- Transisi singkat hanya menjelaskan perubahan keadaan atau hover; mode reduced motion menonaktifkan gerak. Bayangan navbar menunjukkan elevasi bagian proyek di tengah.
- Kode salin berasal dari sumber pratinjau agar perilaku yang diadopsi sesuai dengan contoh yang dipilih.

## Footer Syifa

Footer mengikuti identitas ringkas pada `web-portofolio-astro/src/components/organisms/Footer.jsx`: nama Syifa dan hak cipta, ditambah navigasi dokumentasi yang benar-benar tersedia serta kembali ke awal konten. Poppins, token semantik, dan ruang kosong mempertahankan bahasa visual 2/2/1. Tidak ada kolom layanan, klaim, atau sosial media tambahan tanpa kebutuhan isi.

- Desktop (wadah mulai 1024 px): identitas, navigasi, dan kembali ke atas berjajar; hak cipta menutup di bawahnya.
- Tablet (wadah 640–1023 px): identitas menempati baris pertama; navigasi dan kembali ke atas berbagi baris kedua, lalu hak cipta.
- Ponsel (wadah di bawah 640 px): seluruh kelompok bertumpuk dan tautan memiliki tinggi minimum 44 px.
- Container query menjaga susunan mengikuti ruang footer sebenarnya, bukan hanya lebar layar, sehingga contoh dan kode salin berperilaku sama.
- Komponen yang sama dipakai pada footer situs dokumentasi dan contoh landing. Props menyesuaikan merek, deskripsi, pemilik, tautan, dan target kembali ke atas; tidak memerlukan aset gambar pendamping.
- Setiap pratinjau komponen menyediakan tab berikon Laptop (1280 px), Tablet (768 px), dan HP (390 px). Area asli diperkecil saat perlu agar struktur tiap ukuran dapat dilihat tanpa scroll horizontal; lebar dan skala ditampilkan. Tab mendukung panah kiri/kanan, Home, dan End.

## Viewport pratinjau bersama

Seluruh 67 komponen memakai satu ResponsivePreview dengan iframe berlebar sesuai tab. Media query perlu mengikuti perangkat simulasi, sehingga perubahan lebar wadah saja tidak cukup untuk komponen Tailwind yang memakai sm/md/lg. Entry preview.html menampilkan sumber demo katalog yang sama tanpa shell dokumentasi. Theme dan preset diperbarui lewat pesan dengan pemeriksaan origin serta sumber iframe; perubahan ukuran tidak memuat ulang komponen agar pilihan pengguna tetap terjaga. Dialog dan elemen fixed dibatasi ke layar pratinjau. Tinggi menyesuaikan konten, dengan batas viewport dan gulir vertikal untuk contoh panjang.

Penjelasan preset aktif disimpan di popup ikon info di samping judul pemilih gaya agar panel tetap ringkas. Popup memakai popover browser: terbuka lewat hover, fokus keyboard, atau aktivasi tombol; tertutup dengan Escape atau klik di luar. Pengguna dapat memindahkan pointer ke isi popup tanpa menutupnya. Posisi dijaga di dalam viewport, termasuk pada 390 px.
