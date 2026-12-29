<script>
  import NavbarDemo from '../components/examples/NavbarDemo.svelte';
  import ThemeToggle from '../components/layout/ThemeToggle.svelte';
  import FooterDemo from '../components/examples/FooterDemo.svelte';
</script>

<div class="mx-auto max-w-4xl px-4 py-6 sm:px-8 sm:py-10">
  <header class="flex items-center justify-between gap-4">
    <a class="inline-flex min-h-11 items-center rounded-md px-3 text-sm font-semibold text-brand underline underline-offset-4 hover:bg-muted" href="/components/navigation-menu">Kembali ke komponen</a>
    <ThemeToggle />
  </header>
  <main class="py-12 sm:py-20" id="isi">
    <h1 class="max-w-2xl text-3xl font-semibold leading-tight sm:text-5xl">Navigasi dengan ciri portofolio Anda.</h1>
    <p class="mt-5 max-w-xl text-sm leading-7 text-muted-foreground">Contoh struktur landing, memakai tema Portofolio. Pilih salah satu dari lima tujuan untuk mengganti bagian aktif. Isi di bawah merupakan placeholder untuk konten Anda.</p>
    <div class="mt-12"><NavbarDemo /></div>
  </main>
</div>

<FooterDemo description="Contoh penutup halaman dengan identitas Syifa dan navigasi yang ringkas." />
