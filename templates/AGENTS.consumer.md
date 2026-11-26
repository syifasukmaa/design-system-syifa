# Panduan agent: memakai Syifa Design System

Proyek ini memakai komponen Tailwind CSS dari Syifa Design System. Sumber dasarnya ada di repo `syifa-design-system`, terutama `src/tailwind/syifa.css` dan `src/tailwind/components/`.

1. Salin `syifa.css` ke proyek dan impor melalui build Tailwind CSS v4. Jika proyek memiliki tema sendiri, impor file override token setelahnya.
2. Pilih komponen sesuai isi dan tindakan pengguna. Salin kode dari halaman dokumentasi, lalu ganti teks, ID, tujuan tautan, data, dan event handler sesuai proyek.
3. Pakai token semantik untuk warna dan Poppins untuk tipografi. Jangan menulis palet baru di setiap halaman.
4. Gunakan satu aksi amber dominan per layar. Pilih lebar button sesuai konteks; jangan membuat semua tombol lebar penuh tanpa alasan.
5. Pastikan kontras teks 4,5:1, target sentuh 44 px, fokus keyboard terlihat, tidak ada scroll horizontal pada 390 px, dan mode terang serta gelap tetap terbaca.
6. Status, grafik, dan galat harus memiliki teks yang jelas. Jangan membuat klaim atau aset yang tidak memiliki sumber.

Tema Qori Tilawah ada di `src/themes/qori-tilawah.css`. Palet kantor dan portofolio belum ditentukan; keduanya memakai tema dasar sampai ada keputusan proyek. Jika pola baru dipakai berulang, tambahkan ke sumber Syifa agar tetap konsisten di semua situs.
