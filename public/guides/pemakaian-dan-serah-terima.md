# Memakai Syifa dan menyerahkan proyek

## Model pemakaian saat ini

Syifa saat ini adalah dokumentasi dan sumber komponen yang disalin, belum paket komponen yang dipasang lewat registry. Netlify menghosting dokumentasi. Situs aplikasi tidak perlu mengambil CSS atau komponen dari domain Netlify saat berjalan.

Simpan salinan token, tema, komponen, serta berkas pendamping di repositori aplikasi. Komit semua berkas tersebut ke Git. Perubahan pada dokumentasi Syifa tidak otomatis mengubah aplikasi yang sudah memakai salinannya.

## Memasang pada Svelte 5 + Tailwind CSS v4

1. Untuk aplikasi yang belum memiliki integrasi Tailwind, pasang `tailwindcss` dan `@tailwindcss/vite` sebagai dev dependency. Tambahkan plugin Tailwind ke konfigurasi Vite yang sudah ada, sambil mempertahankan plugin framework proyek.
2. Unduh `syifa.css` dari dokumentasi. Simpan, misalnya, sebagai `src/styles/syifa.css`. File ini sudah memuat `@import "tailwindcss"`; hindari impor Tailwind ganda.
3. Unduh tema yang dipilih ke folder yang sama. Reading Book Tracker memakai `reading-book-tracker.css`, berdasarkan tema classic dan dark dalam `reading_book_frontend/src/routes/layout.css`. Tema ini mengambil warna; contoh dokumentasi tetap memakai Poppins.
4. Impor token dasar sebelum tema proyek di CSS utama, lalu muat CSS utama dari entry aplikasi atau layout SvelteKit.

```css
@import "./syifa.css";
@import "./reading-book-tracker.css";
```

Contoh menambahkan plugin di Vite, di samping plugin Svelte atau SvelteKit yang telah ada:

```js
import tailwindcss from '@tailwindcss/vite';
// plugins: [tailwindcss(), ...pluginFrameworkYangSudahAda]
```

5. Muat Poppins lewat HTML aplikasi, atau host sendiri berkas font beserta lisensinya jika proyek membutuhkan font lokal.

```html
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap" rel="stylesheet">
```

6. Salin kode pada halaman komponen ke berkas `.svelte`. Bila ada bagian “Berkas pendamping: Icon.svelte”, simpan berkas itu di folder yang sama. Kode diambil dari sumber pratinjau dan hanya menyertakan markup komponen yang Anda pilih, bersama state dan utilitas kelompoknya.
7. Ganti teks, ID unik, data, tujuan navigasi, dan handler contoh dengan kebutuhan aplikasi. Respons pada contoh merupakan state lokal, belum penyimpanan server, pengiriman notifikasi, atau aksi unduh sungguhan.
8. Gunakan `data-theme="light"` atau `data-theme="dark"` pada elemen html untuk mode eksplisit. Tanpa atribut, warna mengikuti perangkat.
9. Jalankan build aplikasi, periksa keyboard, terang/gelap, lebar 390 px, dan uji alur yang memakai komponen.

Jika aplikasi sudah mempunyai token dan banyak komponen, adopsi bertahap per fitur. Tinjau benturan CSS dasar sebelum mengimpor Syifa ke seluruh aplikasi. Untuk Astro, React, Flutter, atau framework lain, token warna dapat dijadikan acuan; kode Svelte memerlukan integrasi atau adaptasi framework, bukan salin langsung.

## Pembaruan yang terkendali

Buat `DESIGN_SYSTEM.md` di repositori aplikasi. Catat lokasi repositori Syifa, commit sumber (`git rev-parse HEAD` pada checkout Syifa), tanggal adopsi, berkas yang disalin, tema yang dipilih, perubahan lokal, serta hasil pengujian. Jangan menulis nomor commit sebelum perubahan sumber dikomit.

Saat ingin memperbarui, bandingkan sumber pada commit lama dengan commit baru. Terapkan perubahan melalui pull request di aplikasi, tinjau perubahan token dan perilaku, lalu jalankan pengujian aplikasi. Aplikasi tidak perlu menerima pembaruan apabila tidak lagi dikelola oleh Anda.

## Serah terima

- Tetapkan pemilik repositori, deployment, domain, dan akun layanan aplikasi. Berikan akses melalui fitur anggota layanan, bukan membagikan kata sandi atau menaruh secret di dokumentasi.
- Sertakan kode komponen, token, tema, lockfile dependency, petunjuk build, catatan perubahan lokal, dan berkas lisensi yang berlaku.
- Berikan `DESIGN_SYSTEM.md` dan jelaskan bahwa tim berikutnya dapat mempertahankan salinan yang ada, mengubahnya sendiri, atau mengambil pembaruan Syifa secara terpisah.
- Serahkan daftar alur yang sudah diuji serta bagian yang masih perlu dihubungkan ke backend.
- Setelah penerima memverifikasi akses dan deployment, sesuaikan akses pribadi Anda menurut kesepakatan proyek.

Hak penggunaan kode mengikuti lisensi repositori dan perjanjian proyek yang berlaku. Pastikan berkas lisensi disertakan dalam serah terima.

## Hosting dokumentasi di Netlify

Repositori menyediakan `netlify.toml`: build menjalankan `bun run build && bun run verify`, dan folder publikasi adalah `dist`. Aturan `public/_redirects` mengembalikan rute dokumentasi ke aplikasi Svelte sehingga membuka langsung atau memuat ulang `/components/checkbox` dan halaman tema tetap bekerja.

Jika Netlify sudah terhubung ke Git, perubahan terbit setelah commit didorong ke branch deployment sesuai pengaturan situs. Untuk unggahan manual, build dahulu lalu unggah hasil `dist`. Menyimpan perubahan lokal belum memperbarui situs yang sudah online.
