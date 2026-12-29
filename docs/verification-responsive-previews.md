# Pemeriksaan tab perangkat di seluruh komponen

Cakupan: ResponsivePreview bersama, ComponentPage, entry preview.html, sinkronisasi tema/preset/mode, serta dokumentasi. Ini menggantikan simulasi lebar wadah yang sebelumnya hanya dipakai pada footer.

## Bukti pengujian

- `bun run build` menghasilkan dokumentasi, contoh landing, dan preview.html. `bun run verify` memeriksa entry beserta asetnya, token empat tema, dan kompilasi 335 kombinasi kode salin. Hasil: lulus.
- Browser mengunjungi semua 67 halaman komponen, lalu memilih Laptop, Tablet, dan HP pada masing-masing halaman. Total 201 kombinasi diperiksa. innerWidth iframe sesuai 1280/768/390 px; scrollWidth tidak melebihi innerWidth pada seluruh kombinasi yang diperiksa.
- Navbar landing: ukuran teks label berubah dari 14 px pada Laptop/Tablet menjadi 10,4 px pada HP, membuktikan breakpoint Tailwind mengikuti viewport simulasi. Bagian Kontak tetap dipilih setelah ukuran diganti.
- Pada lebar dokumentasi 390 px, mengganti ukuran pratinjau tidak membuat dokumen melebar. Tombol tab di luar simulasi tetap memiliki tinggi minimum 44 px. Konten simulasi mengikuti skala yang dijelaskan pada status.
- Parent memilih Drop Shadow dan Reading Book Tracker; iframe mengikuti kelas shadow serta token proyek. Pesan “Perubahan disimpan” pada contoh Button tetap tersimpan. Pergantian mode gelap ke terang tersinkron ke data-theme iframe.
- Checkbox Pengingat tetap tercentang setelah berganti ke HP lalu Tablet.
- Dialog dibuka di iframe dan ditutup dengan Escape. Modal tetap berada di layar simulasi.
- Tautan Komponen pada footer di dalam iframe membuka halaman Button pada dokumentasi utama.
- Navigasi keyboard: ArrowRight memilih Tablet dari Laptop, Home memilih Laptop, dan End memilih HP; aria-selected sesuai pilihan.
- Tidak ada error console pada sesi pemeriksaan. Kode salin tetap berasal dari sumber katalog, tanpa membutuhkan wrapper iframe di aplikasi pengguna.

## Delivery Gate

- PASS Hard Gate: 201 kombinasi viewport diperiksa tanpa overflow horizontal; kontrol native dan nama aksesibel dipertahankan. Fokus tab, keyboard dialog, state checkbox, dan tautan footer diuji. Status pemuatan dan aksi muat ulang tersedia; tidak ditambahkan klaim, testimoni, media, atau palet baru.
- PASS Purpose Gate: ikon perangkat menjelaskan ukuran simulasi; iframe memastikan media query dan overlay mengikuti ukuran yang dipilih. Skala ditampilkan agar ukuran asli tetap jelas. Tipografi dan warna menggunakan token yang sudah ada.
- PASS Liveliness: arah visual 2/2/1 tetap berlaku. Satu kelompok tab yang konsisten memisahkan pilihan perangkat dari contoh interaktif tanpa mengubah identitas komponen.
- PASS Craftsmanship: seluruh komponen memakai renderer yang sama dari katalog. Tema, preset, mode, navigasi, dan ukuran tersambung; pergantian ukuran mempertahankan state. Verifikasi build dan kode salin lulus.

Perubahan belum dipush atau dideploy ulang ke Netlify. Pemeriksaan browser dilakukan pada server lokal.

## Pembaruan: popup penjelasan preset

- PASS fungsi: keterangan preset tidak lagi tampil permanen di bawah pilihan gaya. Hover ikon info menampilkan penjelasan; pointer dapat berpindah ke popup tanpa menutupnya.
- PASS keyboard: fokus lewat Shift+Tab membuka popup. Escape menutupnya, Enter dapat membukanya kembali, dan klik di luar menutupnya.
- PASS isi: setelah memilih Drop Shadow, label aksesibel serta penjelasan di popup berubah sesuai preset tersebut.
- PASS responsif: pada lebar 390 px, popup terukur dari x = 54 sampai 374 px; lebar dokumen tetap 390 px. Trigger memiliki target 44 × 44 px dan fokus terlihat.
- PASS kualitas: warna memakai token, ikon info menjelaskan fungsi bantuan, tidak ada error console. Build, verifikasi token, dan kompilasi 335 kombinasi kode salin tetap lulus. Aktivasi sentuh didukung tombol popovertarget native, tetapi gestur sentuh perangkat fisik tidak diuji.
