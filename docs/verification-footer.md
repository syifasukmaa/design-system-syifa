# Pemeriksaan footer dan tab perangkat

Penambahan ini melanjutkan keputusan visual serta Delivery Gate pada [verification-ui.md](verification-ui.md). Cakupan baru: FooterDemo, pemakaian pada Layout dan contoh landing, pendaftaran katalog, serta tab ukuran pratinjau footer.

## Bukti pengujian

- `bun run build` dan `bun run verify` berhasil. Katalog memuat 67 komponen; 335 kombinasi kode salin dan dependensinya berhasil dikompilasi dengan Svelte 5. Pasangan kontras token terang/gelap tetap lolos minimum 4,5:1.
- Footer asli dan footer di pratinjau diperiksa pada viewport 1440, 768, dan 390 px. Desktop membentuk `brand links back` dengan hak cipta di bawah. Tablet membentuk baris identitas, lalu navigasi/kembali, lalu hak cipta. Ponsel membentuk empat kelompok bertumpuk.
- Pada 390 px, masing-masing tab mengubah lebar sumber menjadi 1280, 768, atau 390 px dan menghasilkan grid sesuai perangkat. Lebar dokumen tetap 390 px pada ketiganya. Skala yang lebih kecil dijelaskan dalam status pratinjau.
- Footer diuji dengan empat tema. Poppins tetap aktif, tautan footer asli memiliki target 44 px dan pointer, serta halaman tidak melebar. Mode gelap juga diperiksa di browser.
- Tab Laptop, Tablet, dan HP diuji dengan Enter. ArrowLeft memindahkan pilihan HP ke Tablet; Home memilih Laptop; End memilih HP. aria-selected dan susunan footer berubah sesuai pilihan.
- Ketiga tautan footer dokumentasi diuji dengan Enter: Mulai membuka `/`, Komponen membuka `/components/button`, dan Tema proyek membuka `/projects`.
- Kembali ke atas mengarah ke `#isi`, dan elemen target ditemukan. Tombol Salin kode menampilkan “Tersalin”; isi clipboard lintas aplikasi tidak diklaim.
- Tidak ada error console pada pemeriksaan akhir. `git diff --check` bersih.

## Delivery Gate untuk penambahan ini

- PASS Hard Gate: ukuran asli footer dan tab memiliki kontrol native, nama aksesibel, pointer, fokus yang terlihat, serta target 44 px. Seluruh tujuan tautan baru diuji. Struktur pada tiga ukuran dan 390 px tanpa overflow dibuktikan di browser; sumber kode salin dikompilasi. Pratinjau berskala adalah simulasi visual, sehingga kontrol di dalam simulasi mengikuti faktor skala yang ditampilkan.
- PASS Purpose Gate: nama Syifa dan hak cipta mengikuti footer portofolio yang sudah ada; tidak menambah foto, logo, statistik, testimonial, atau tautan sosial rekaan. Ikon perangkat membedakan ukuran; panah atas menjelaskan aksi kembali. Warna dan Poppins memakai token yang sudah ada.
- PASS Liveliness: dial 2/2/1 tetap dipakai; identitas menjadi fokus, ruang memisahkan kelompok, dan footer tidak diberi banyak garis tepi. Keputusan susunan, container query, dan tab tercatat di DESIGN.md.
- PASS Craftsmanship: satu sumber FooterDemo dipakai pada katalog, situs, dan contoh landing. Kode salin menyertakan style container query dan props. Perilaku keyboard, tautan, dua mode warna, dan tiga ukuran telah diperiksa dalam cakupan di atas.

Perubahan masih lokal dan belum dideploy ulang ke Netlify. Tidak ada pengujian backend atau pengiriman pesan eksternal dalam pekerjaan ini.
