<script>
  import PageHeading from "../components/layout/PageHeading.svelte";
  import CodeBlock from "../components/layout/CodeBlock.svelte";
  import { router } from "../lib/router.svelte.js";
  import { PROJECT_THEMES, theme } from "../lib/theme.svelte.js";
  import { STYLE_PRESETS } from "../lib/variants.js";
</script>

<PageHeading
  eyebrow="Mulai dari kebutuhan Anda"
  title="Komponen yang terasa seperti karya Anda."
  summary="Susun antarmuka dengan Svelte 5 dan Tailwind CSS v4. Pilih komponen, pakai palet proyek, lalu simpan sumbernya di aplikasi Anda."
/>

<div class="mt-7 flex flex-wrap items-center gap-3">
  <a class="inline-flex min-h-11 items-center rounded-md bg-primary px-5 text-sm font-semibold text-primary-foreground no-underline hover:brightness-95" href="/components/button" onclick={(e) => router.navigate('/components/button', e)}>Pilih komponen</a>
  <a class="inline-flex min-h-11 items-center rounded-md px-4 text-sm font-semibold text-brand underline underline-offset-4 hover:bg-muted" href="#pemasangan">Pasang di proyek</a>
</div>

<section class="mt-12 rounded-xl bg-card p-5 sm:p-8" aria-labelledby="try-heading">
  <div class="grid gap-7 xl:grid-cols-[1fr_1.4fr]">
    <div>
      <h2 id="try-heading" class="text-xl font-semibold">Coba identitas proyek</h2>
      <p class="mt-3 text-sm leading-7 text-muted-foreground">Warna berganti lewat token. Bentuk kontrol dan Poppins menjaga ciri Syifa tetap terasa.</p>
      <a class="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-brand underline underline-offset-4" href="/projects" onclick={(e) => router.navigate('/projects', e)}>Lihat sumber palet</a>
    </div>
    <div class="grid gap-6">
      <div>
        <p class="text-sm font-semibold">Tema proyek</p>
        <div class="mt-3 flex flex-wrap gap-2" role="group" aria-label="Tema proyek aktif">
          {#each PROJECT_THEMES as project}
            <button type="button" aria-pressed={theme.project === project.id} class="min-h-11 rounded-md px-3.5 text-xs font-semibold {theme.project === project.id ? 'bg-brand-strong text-brand-strong-foreground' : 'bg-muted text-foreground hover:bg-accent'}" onclick={() => theme.setProject(project.id)}>{project.label}</button>
          {/each}
        </div>
      </div>
      <div>
        <p class="text-sm font-semibold">Gaya komponen</p>
        <div class="mt-3 flex flex-wrap gap-2" role="group" aria-label="Preset gaya default">
          {#each STYLE_PRESETS as preset}
            <button type="button" aria-pressed={theme.preset === preset.id} class="min-h-11 rounded-md px-3.5 text-xs font-semibold {theme.preset === preset.id ? 'bg-accent text-accent-foreground' : 'bg-muted text-foreground hover:bg-accent'}" onclick={() => theme.setPreset(preset.id)}>{preset.label}</button>
          {/each}
        </div>
        <p class="mt-3 text-xs leading-6 text-muted-foreground" role="status">Tema: {PROJECT_THEMES.find((project) => project.id === theme.project)?.label}. Gaya: {STYLE_PRESETS.find((preset) => preset.id === theme.preset)?.label}.</p>
      </div>
    </div>
  </div>
</section>

<section class="mt-12" aria-labelledby="choose-heading">
  <h2 id="choose-heading" class="text-2xl font-semibold">Tentukan yang dibutuhkan layar</h2>
  <div class="mt-5 grid gap-1 sm:grid-cols-2">
    {#each [
      { title: 'Navigasi dengan ciri Syifa', text: 'Lima tujuan berikon dan proyek yang terangkat di tengah.', href: '/components/navigation-menu' },
      { title: 'Pilihan yang mudah dikenali', text: 'Checkbox lembut dan switch dengan gerak singkat.', href: '/components/checkbox' },
      { title: 'Aksi yang jelas', text: 'Pilih hierarki dan lebar tombol sesuai konteks.', href: '/components/button' },
      { title: 'Ikon yang bisa dibawa', text: 'Salin SVG atau komponen Svelte ke repositori proyek.', href: '/icons' },
    ] as item}
      <a class="rounded-lg p-5 text-foreground no-underline hover:bg-card" href={item.href} onclick={(e) => router.navigate(item.href, e)}>
        <h3 class="text-base font-semibold text-brand">{item.title}</h3>
        <p class="mt-2 text-sm leading-7 text-muted-foreground">{item.text}</p>
      </a>
    {/each}
  </div>
</section>

<section class="mt-14" id="pemasangan">
  <h2 class="text-2xl font-semibold">Pasang sekali, simpan di proyek</h2>
  <p class="mt-3 max-w-3xl text-sm leading-7 text-muted-foreground">Untuk proyek Svelte 5 yang sudah memakai Tailwind CSS v4, unduh <a class="font-semibold text-brand underline underline-offset-4" href="/syifa.css" download="syifa.css">syifa.css</a> dan <a class="font-semibold text-brand underline underline-offset-4" href="/themes/reading-book-tracker.css" download="reading-book-tracker.css">tema Reading Book Tracker</a>. Simpan di folder CSS aplikasi, kemudian impor dari berkas CSS utama. syifa.css sudah mengimpor Tailwind; cukup satu impor Tailwind dalam rantai CSS Anda.</p>
  <CodeBlock code={'@import "./syifa.css";\n@import "./reading-book-tracker.css";'} label="CSS aplikasi · contoh Reading Book" />
  <p class="mt-4 text-sm leading-7 text-muted-foreground">Pastikan plugin @tailwindcss/vite aktif. Muat Poppins, salin kode komponen dari halaman dokumentasinya, lalu ganti isi, ID, dan handler contoh sesuai kebutuhan aplikasi. Komponen Svelte perlu diadaptasi jika proyek memakai framework lain.</p>
  <CodeBlock code={'<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap" rel="stylesheet">'} label="HTML aplikasi · font Poppins" />
  <p class="mt-4 text-sm leading-7 text-muted-foreground">Atur mode dengan data-theme="light" atau data-theme="dark" pada elemen html. Tanpa atribut itu, warna mengikuti pengaturan perangkat. Contoh pemasangan lengkap ada di <a class="font-semibold text-brand underline underline-offset-4" href="/guides/pemakaian-dan-serah-terima.md" download>Panduan pemakaian dan serah terima</a>.</p>
</section>

<section class="mt-14 grid gap-5 rounded-xl bg-accent p-6 text-accent-foreground sm:p-8 lg:grid-cols-[1fr_1.3fr]">
  <h2 class="text-2xl font-semibold">Saat proyek berpindah tangan</h2>
  <div class="text-sm leading-7">
    <p>Komponen dan token yang disalin menjadi bagian dari repositori proyek. Aplikasi tetap berjalan meski situs dokumentasi Netlify tidak tersedia atau Anda tidak lagi mengelolanya.</p>
    <p class="mt-3">Catat commit sumber Syifa, simpan perubahan di Git, dan serahkan akses repositori serta hosting kepada pemilik proyek. Pembaruan Syifa diterapkan secara sengaja setelah ditinjau; perubahan dokumentasi tidak otomatis mengubah aplikasi.</p>
    <a class="mt-4 inline-flex min-h-11 items-center font-semibold underline underline-offset-4" href="/guides/pemakaian-dan-serah-terima.md" download>Unduh panduan serah terima</a>
  </div>
</section>
