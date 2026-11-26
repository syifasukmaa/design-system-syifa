<script>
  import Icon from "../ui/Icon.svelte";
  import { getPreset } from "../../lib/variants.js";

  let { slug, preset = "shadcn" } = $props();
  let p = $derived(getPreset(preset));

  // Collapsible
  let collapsed = $state(true);
  // Resizable
  let splitPct = $state(45);
  // Direction
  let dir = $state("ltr");
  // Carousel
  let slide = $state(0);
  const slides = [
    { tag: "Tema 01", title: "Portofolio Astro", desc: "Palet BlueGrey + Ocean Blue dengan tipografi DM Sans & Poppins." },
    { tag: "Tema 02", title: "Super Backoffice", desc: "Palet putih bersih, navy gelap, dan teal dengan tipografi Montserrat." },
    { tag: "Tema 03", title: "Qori Tilawah", desc: "Palet krem hangat, marun, dan amber dengan Playfair Display." },
  ];
</script>

{#if slug === "accordion"}
  <div class="grid gap-3">
    <details class="group {p.card} p-4 text-foreground">
      <summary class="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 font-semibold">
        <span>Apakah satu komponen bisa dipakai di semua proyek?</span>
        <Icon name="chevron-down" size={18} class="shrink-0 text-brand transition-transform group-open:rotate-180" />
      </summary>
      <p class="mt-2 border-t border-border pt-3 text-sm leading-7 text-muted-foreground">
        Ya. Cukup impor file tema proyek (Portofolio, Kantor, atau Qori Tilawah) dan warna serta font langsung menyesuaikan.
      </p>
    </details>
    <details class="group {p.card} p-4 text-foreground">
      <summary class="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 font-semibold">
        <span>Bagaimana memilih gaya Shadcn, Ant Design, PrimeVue, atau Nuxt UI?</span>
        <Icon name="chevron-down" size={18} class="shrink-0 text-brand transition-transform group-open:rotate-180" />
      </summary>
      <p class="mt-2 border-t border-border pt-3 text-sm leading-7 text-muted-foreground">
        Gunakan pemilih preset di bagian atas halaman komponen untuk membandingkan tampilan sebelum menyalin kode.
      </p>
    </details>
  </div>

{:else if slug === "collapsible"}
  <div class="max-w-md {p.card} p-4">
    <div class="flex items-center justify-between gap-3">
      <span class="text-sm font-semibold text-foreground">3 berkas token aktif</span>
      <button
        type="button"
        class="{p.btnOutline} px-3 text-xs"
        aria-expanded={!collapsed}
        onclick={() => (collapsed = !collapsed)}
      >
        {collapsed ? "Tampilkan" : "Sembunyikan"}
      </button>
    </div>
    <div class="mt-3 rounded-md border border-border bg-muted px-3 py-2 font-mono text-xs">src/tailwind/syifa.css</div>
    {#if !collapsed}
      <div class="mt-2 grid gap-2">
        <div class="rounded-md border border-border bg-muted px-3 py-2 font-mono text-xs">src/themes/portofolio.css</div>
        <div class="rounded-md border border-border bg-muted px-3 py-2 font-mono text-xs">src/themes/kantor.css</div>
        <div class="rounded-md border border-border bg-muted px-3 py-2 font-mono text-xs">src/themes/qori-tilawah.css</div>
      </div>
    {/if}
  </div>

{:else if slug === "card"}
  <div class="grid gap-4 md:grid-cols-2">
    <article class="{p.card} p-5">
      <p class="text-xs font-bold uppercase tracking-widest text-brand">Kartu Dasar</p>
      <h3 class="mt-2 font-display text-xl font-bold text-foreground">Satu bahasa visual</h3>
      <p class="mt-2 text-sm leading-7 text-muted-foreground">
        Struktur kartu tetap konsisten lintas proyek, sementara warna dan font mengikuti tema aktif.
      </p>
    </article>
    <article class="{p.card} p-5">
      <p class="text-xs font-semibold text-muted-foreground">Kartu Metrik</p>
      <p class="mt-3 font-display text-3xl font-bold tabular-nums text-foreground">66</p>
      <p class="mt-1 text-xs text-muted-foreground">Komponen siap pakai untuk Svelte 5 + Tailwind v4.</p>
      <div class="mt-4 border-t border-border pt-3 text-xs font-semibold text-brand">4 preset gaya tersedia</div>
    </article>
  </div>

{:else if slug === "aspect-ratio"}
  <div class="max-w-md">
    <div class="flex aspect-video w-full items-center justify-center {p.card} bg-muted text-sm font-semibold text-muted-foreground">
      Rasio 16 : 9 · Media atau pratinjau proyek
    </div>
  </div>

{:else if slug === "separator"}
  <div class="max-w-md {p.card} p-5">
    <p class="font-bold text-foreground">Syifa Design System</p>
    <p class="mt-1 text-sm text-muted-foreground">Komponen Svelte 5 dan Tailwind CSS v4.</p>
    <hr class="my-4 border-border" />
    <div class="flex items-center gap-4 text-sm font-medium text-foreground">
      <span>Komponen</span>
      <span class="h-4 w-px bg-border" aria-hidden="true"></span>
      <span>Ikon</span>
      <span class="h-4 w-px bg-border" aria-hidden="true"></span>
      <span>Tema</span>
    </div>
  </div>

{:else if slug === "scroll-area"}
  <div class="max-w-sm {p.card} p-4">
    <p class="mb-3 text-xs font-bold uppercase tracking-widest text-brand">Daftar token semantik</p>
    <div class="max-h-44 overflow-y-auto pr-2">
      <ul class="grid gap-2 font-mono text-xs text-foreground">
        {#each ["--ds-background", "--ds-foreground", "--ds-card", "--ds-muted", "--ds-border", "--ds-primary", "--ds-brand", "--ds-accent", "--ds-ring", "--ds-font-sans", "--ds-font-display", "--ds-font-mono"] as token}
          <li class="rounded border border-border bg-muted px-3 py-2">{token}</li>
        {/each}
      </ul>
    </div>
  </div>

{:else if slug === "resizable"}
  <div class="grid gap-3">
    <div class="flex min-h-36 flex-col overflow-hidden {p.panel} sm:flex-row">
      <div class="flex items-center justify-center bg-muted p-4 text-sm font-semibold text-foreground" style="flex-basis: {splitPct}%">
        Panel kiri ({splitPct}%)
      </div>
      <div class="h-1 w-full bg-border sm:h-auto sm:w-1"></div>
      <div class="flex flex-1 items-center justify-center bg-card p-4 text-sm font-semibold text-foreground">
        Panel kanan ({100 - splitPct}%)
      </div>
    </div>
    <label class="flex items-center gap-3 text-xs text-muted-foreground">
      <span>Geser pembagian panel:</span>
      <input type="range" min="25" max="75" bind:value={splitPct} class="accent-primary" />
    </label>
  </div>

{:else if slug === "direction"}
  <div class="grid gap-3">
    <div class="flex gap-2">
      <button type="button" class={dir === "ltr" ? p.btnPrimary : p.btnOutline} onclick={() => (dir = "ltr")}>LTR (Kiri ke Kanan)</button>
      <button type="button" class={dir === "rtl" ? p.btnPrimary : p.btnOutline} onclick={() => (dir = "rtl")}>RTL (Kanan ke Kiri)</button>
    </div>
    <div {dir} class="{p.card} p-5">
      <p class="text-sm font-bold text-foreground">
        {dir === "ltr" ? "Arah baca standar untuk bahasa Indonesia & Inggris." : "اتجاه القراءة من اليمين إلى اليسار لمشروع قارئ التلاوة."}
      </p>
      <p class="mt-1 text-xs text-muted-foreground">
        {dir === "ltr" ? "Berguna untuk Qori Tilawah saat menampilkan teks Arab." : "مفيد لعرض النصوص العربية بشكل متناسق."}
      </p>
    </div>
  </div>

{:else if slug === "carousel"}
  <div class="grid gap-3">
    <div class="{p.panel} p-6">
      <span class="{p.badge} bg-accent text-accent-foreground">{slides[slide].tag}</span>
      <h3 class="mt-3 font-display text-2xl font-bold text-foreground">{slides[slide].title}</h3>
      <p class="mt-2 text-sm text-muted-foreground">{slides[slide].desc}</p>
    </div>
    <div class="flex items-center justify-between gap-3">
      <button
        type="button"
        class="{p.btnOutline} inline-flex items-center gap-1"
        onclick={() => (slide = (slide - 1 + slides.length) % slides.length)}
      >
        <Icon name="chevron-left" size={16} />
        <span>Sebelumnya</span>
      </button>
      <span class="text-xs font-mono text-muted-foreground">{slide + 1} / {slides.length}</span>
      <button
        type="button"
        class="{p.btnOutline} inline-flex items-center gap-1"
        onclick={() => (slide = (slide + 1) % slides.length)}
      >
        <span>Berikutnya</span>
        <Icon name="chevron-right" size={16} />
      </button>
    </div>
  </div>
{/if}
