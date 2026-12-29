# Syifa Design System

Dokumentasi komponen Svelte 5 dan Tailwind CSS v4 yang bisa dipratinjau dan disalin. Semua komponen memakai token dasar yang sama. Warna khusus proyek disimpan di halaman tema proyek, sehingga satu proyek tidak mengubah tampilan proyek lain.

## Lihat di komputer lokal

```bash
bun install
bun run dev
```

Buka `http://localhost:3000/`. Server Vite mendukung pembaruan langsung (HMR) saat file sumber diubah. Server berhenti dengan `Ctrl+C`.

## Susunan proyek

- `index.html` dan `src/main.js`: titik masuk aplikasi Svelte + Vite.
- `src/App.svelte` dan `src/lib/router.svelte.js`: perutean halaman mulai, komponen, dan tema proyek.
- `src/components/examples/`: sumber komponen Svelte 5 untuk pratinjau sekaligus kode salin (`?raw`).
- `src/components/layout/`: header, sidebar, toggle tema terang/gelap, dan blok kode salin.
- `src/pages/`: halaman mulai, halaman komponen, dan tema Qori Tilawah, Reading Book Tracker, serta Portofolio.
- `src/tailwind/syifa.css`: token dasar dan pemetaan kelas Tailwind CSS v4.
- `src/themes/qori-tilawah.css`: override token untuk Qori Tilawah.
- `dist/`: hasil build Vite yang siap diunggah ke hosting statis.

## Pakai di proyek Svelte + Tailwind

Pasang Svelte dan Tailwind CSS v4 di proyek, lalu salin `public/syifa.css` (atau `dist/syifa.css`) ke CSS proyek dan impor:

```css
@import "./syifa.css";
```

File itu sudah memuat `@import "tailwindcss"`. Salin komponen Svelte langsung dari halaman dokumentasi. Ganti teks dan tautan contoh dengan data proyek yang nyata.

Muat Poppins di HTML proyek:

```html
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap" rel="stylesheet">
```

Untuk Qori Tilawah, salin juga `public/themes/qori-tilawah.css` dan impor setelah tema dasar. Jangan memakai warna Qori untuk proyek lain tanpa keputusan desain.

Reading Book Tracker memakai `src/themes/reading-book-tracker.css`, berdasarkan palet biru classic dan dark dari `../reading-book/reading_book_frontend/src/routes/layout.css`. Border kontrol disesuaikan agar jelas. Font contoh tetap Poppins. Super Backoffice tidak termasuk cakupan Syifa.

Kode salin berasal dari sumber pratinjau yang sama. Sebagian contoh memakai berkas pendamping `Icon.svelte` yang tersedia di halaman komponen. Semua aksi demo memakai state lokal; hubungkan ke data aplikasi saat diadopsi.

`examples/landing.html` dibangun sebagai entry Vite tersendiri dan memakai `NavbarDemo.svelte` yang sama dengan katalog. Contoh dashboard lama tetap menjadi arsip di `public/examples/dashboard.html`.

## Footer responsif

Halaman `/components/footer` menyediakan footer khas Syifa beserta kode Svelte dari [FooterDemo.svelte](src/components/examples/FooterDemo.svelte). Komponen ini juga dipakai di situs dokumentasi serta contoh landing. Identitas, deskripsi, pemilik, tautan navigasi, dan target kembali ke atas dapat disesuaikan lewat props.

Footer yang disalin memakai container query: bertumpuk di bawah 640 px, dua baris utama pada 640–1023 px, dan berjajar mulai 1024 px.

## Pratinjau perangkat untuk semua komponen

Seluruh halaman komponen, termasuk navbar landing, memakai tab berikon Laptop (1280 px), Tablet (768 px), dan HP (390 px). Gunakan panah kiri/kanan, Home, atau End untuk memilih tab lewat keyboard. Area pratinjau diperkecil saat ruang layar terbatas; lebar sumber dan persentase skala ditampilkan.

Pratinjau dimuat melalui entry Vite `preview.html` dalam iframe. Media query Tailwind, container query, dialog, dan elemen fixed mengikuti viewport iframe yang dipilih. Tema, preset, dan mode warna dikirim dari dokumentasi; mengganti perangkat mempertahankan state interaksi. Komponen tidak memerlukan wrapper pratinjau ini ketika disalin ke aplikasi.

Situs dokumentasi memakai **Poppins** untuk seluruh teks. Font dimuat dari Google Fonts; fallback Arial dipakai bila jaringan tidak tersedia. Komponen yang disalin memakai `font-sans` atau `font-display`, dan kedua token menunjuk ke Poppins.

## Pengembangan

```bash
bun run build
bun run verify
```

`AGENTS.md` adalah panduan agent untuk repo ini. Salin `templates/AGENTS.consumer.md` ke repo lain yang akan memakai Syifa. CSS murni lama tetap tersimpan di `src/css/` untuk proyek yang telah menggunakannya, tetapi pengembangan komponen baru mengikuti jalur Svelte + Tailwind di atas.
# design-system-syifa

## Adopsi, serah terima, dan Netlify

Ikuti [panduan pemakaian dan serah terima](public/guides/pemakaian-dan-serah-terima.md). Simpan komponen serta token di repositori aplikasi, catat commit sumber, dan terapkan pembaruan melalui tinjauan perubahan. Aplikasi tetap berjalan ketika dokumentasi tidak tersedia atau pengelola proyek berganti.

`netlify.toml` membangun dan memverifikasi situs sebelum memublikasikan `dist`. `public/_redirects` mendukung rute aplikasi saat dibuka langsung. Perubahan lokal perlu dikomit dan didorong ke branch deployment, atau dibangun lalu diunggah manual, sebelum situs online berubah.
