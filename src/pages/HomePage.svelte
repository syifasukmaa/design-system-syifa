<script>
  import PageHeading from "../components/layout/PageHeading.svelte";
  import CodeBlock from "../components/layout/CodeBlock.svelte";
  import { router } from "../lib/router.svelte.js";
  import { PROJECT_THEMES, theme } from "../lib/theme.svelte.js";
  import { STYLE_PRESETS } from "../lib/variants.js";
</script>

<PageHeading
  eyebrow="Mulai"
  title="Satu Design System untuk semua proyek Anda."
  summary="66 komponen Svelte 5 + Tailwind CSS v4, 62 ikon SVG, 5 tipe gaya komponen (termasuk Drop Shadow & Tanpa Border), dan 3 tema proyek (Portofolio Astro, Super Backoffice, Qori Tilawah)."
/>

<div class="mt-9 grid gap-4 md:grid-cols-3">
  <a
    class="rounded-lg border border-border bg-card p-6 text-foreground no-underline hover:bg-muted"
    href="/components/button"
    onclick={(e) => router.navigate("/components/button", e)}
  >
    <span class="text-sm font-bold text-brand">01 · 66 Komponen</span>
    <h2 class="mt-3 text-lg font-bold">Pilih & bandingkan gaya</h2>
    <p class="mt-2 text-sm leading-7 text-muted-foreground">
      Setiap komponen menyediakan pilihan Minimal, Drop Shadow, Tanpa Border, Terstruktur, dan Outline Ring.
    </p>
  </a>
  <a
    class="rounded-lg border border-border bg-card p-6 text-foreground no-underline hover:bg-muted"
    href="/projects"
    onclick={(e) => router.navigate("/projects", e)}
  >
    <span class="text-sm font-bold text-brand">02 · Tema Proyek</span>
    <h2 class="mt-3 text-lg font-bold">Warna & font asli proyek</h2>
    <p class="mt-2 text-sm leading-7 text-muted-foreground">
      Portofolio Astro, Super Backoffice (Kantor), dan Qori Tilawah dalam token terpisah.
    </p>
  </a>
  <a
    class="rounded-lg border border-border bg-card p-6 text-foreground no-underline hover:bg-muted"
    href="/icons"
    onclick={(e) => router.navigate("/icons", e)}
  >
    <span class="text-sm font-bold text-brand">03 · Ikon SVG</span>
    <h2 class="mt-3 text-lg font-bold">Koleksi ikon siap salin</h2>
    <p class="mt-2 text-sm leading-7 text-muted-foreground">
      Salin komponen Svelte atau SVG mentah tanpa menambah paket ikon eksternal.
    </p>
  </a>
</div>

<section class="mt-12 rounded-xl border border-border bg-card p-6">
  <h2 class="text-xl font-bold">Coba langsung di halaman ini</h2>
  <p class="mt-2 text-sm text-muted-foreground">
    Ubah tema proyek dan preset gaya untuk melihat bagaimana warna serta tipografi langsung berubah di seluruh dokumentasi.
  </p>
  <div class="mt-5 grid gap-5 md:grid-cols-2">
    <div>
      <p class="text-xs font-bold uppercase tracking-widest text-brand">Tema Proyek Aktif</p>
      <div class="mt-3 flex flex-wrap gap-2">
        {#each PROJECT_THEMES as proj}
          <button
            type="button"
            class="min-h-10 rounded-md border px-3.5 text-xs font-semibold {theme.project === proj.id
              ? 'border-brand bg-brand-strong text-brand-strong-foreground'
              : 'border-border bg-background text-foreground hover:bg-muted'}"
            onclick={() => theme.setProject(proj.id)}
          >
            {proj.label}
          </button>
        {/each}
      </div>
    </div>
    <div>
      <p class="text-xs font-bold uppercase tracking-widest text-brand">Preset Gaya Default</p>
      <div class="mt-3 flex flex-wrap gap-2">
        {#each STYLE_PRESETS as preset}
          <button
            type="button"
            class="min-h-10 rounded-md border px-3.5 text-xs font-semibold {theme.preset === preset.id
              ? 'border-brand bg-accent text-accent-foreground'
              : 'border-border bg-background text-foreground hover:bg-muted'}"
            onclick={() => theme.setPreset(preset.id)}
          >
            {preset.label}
          </button>
        {/each}
      </div>
    </div>
  </div>
</section>

<section class="mt-14 border-t border-border pt-10" id="pemasangan">
  <h2 class="text-2xl font-bold">Pemasangan</h2>
  <p class="mt-3 max-w-2xl text-sm leading-7 text-muted-foreground">
    Pasang Svelte dan Tailwind CSS v4 dengan Bun, salin
    <a class="font-semibold text-brand underline underline-offset-4" href="/syifa.css" download="syifa.css">
      tema dasar Syifa
    </a>, lalu impor bersama file tema proyek yang dipilih.
  </p>
  <CodeBlock code="bun add -d svelte @sveltejs/vite-plugin-svelte tailwindcss @tailwindcss/vite" label="Terminal" />
  <CodeBlock code={'@import "./syifa.css";\n@import "./themes/kantor.css"; /* atau portofolio.css / qori-tilawah.css */'} label="CSS aplikasi" />
</section>
