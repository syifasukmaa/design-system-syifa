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
| Kantor | Memakai dasar | Belum ada palet khusus yang disepakati |
| Portofolio | Memakai dasar | Belum ada palet khusus yang disepakati |

Landing Qori Tilawah di `../qori_tilawah/landing-page/` menjadi sumber warna tema Qori. Foto, logo, klaim, dan susunan kontennya tidak menjadi komponen umum Syifa. Tema proyek hanya menimpa token semantik dan harus bekerja pada mode terang serta gelap.

## Kartu

Kartu dasar untuk ringkasan; editorial untuk cerita; layanan untuk rincian jasa; metrik untuk data; media untuk karya atau dokumentasi; ringkas untuk navigasi. Pilih berdasarkan isi. Varian baru hanya ditambah bila kebutuhan berulang dan tidak ditangani oleh varian yang ada.
