# Panduan agent: memakai Syifa Design System

Proyek ini memakai komponen Svelte 5 dan token Tailwind CSS v4 dari Syifa Design System. Sumber dasarnya ada di repo `syifa-design-system`, terutama `src/tailwind/syifa.css`, `src/components/examples/`, dan `src/components/demos/`.

1. Salin `syifa.css` ke proyek dan impor melalui build Tailwind CSS v4. Jika proyek memiliki tema sendiri, impor file override token setelahnya.
2. Pilih komponen sesuai isi dan tindakan pengguna. Salin kode dari halaman dokumentasi, lalu ganti teks, ID, tujuan tautan, data, dan event handler sesuai proyek.
3. Pakai token semantik untuk warna dan Poppins untuk tipografi. Jangan menulis palet baru di setiap halaman.
4. Gunakan satu aksi amber dominan per layar. Pilih lebar button sesuai konteks; jangan membuat semua tombol lebar penuh tanpa alasan.
5. Pastikan kontras teks 4,5:1, target sentuh 44 px, fokus keyboard terlihat, tidak ada scroll horizontal pada 390 px, dan mode terang serta gelap tetap terbaca.
6. Status, grafik, dan galat harus memiliki teks yang jelas. Jangan membuat klaim atau aset yang tidak memiliki sumber.

Tema tersedia: Qori Tilawah, Portofolio, dan Reading Book Tracker. Simpan token dan komponen di repositori aplikasi; jangan mengambil CSS langsung dari domain dokumentasi. Catat commit sumber dan perubahan lokal di DESIGN_SYSTEM.md. Pembaruan dilakukan lewat review aplikasi. Tim penerus dapat mempertahankan salinan yang ada tanpa bergantung pada pengelola Syifa.
