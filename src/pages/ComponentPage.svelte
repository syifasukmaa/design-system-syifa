<script>
  import PageHeading from "../components/layout/PageHeading.svelte";
  import CodeBlock from "../components/layout/CodeBlock.svelte";
  import ResponsivePreview from "../components/layout/ResponsivePreview.svelte";
  import HelpPopover from "../components/layout/HelpPopover.svelte";
  import { STYLE_PRESETS, getPreset } from "../lib/variants.js";
  import { PROJECT_THEMES, theme } from "../lib/theme.svelte.js";
  import { getComponentSnippet, getComponentDependencies } from "../lib/catalog.js";
  import { router } from "../lib/router.svelte.js";

  let { page } = $props();
  let activePreset = $derived(getPreset(theme.preset));
  let codeSnippet = $derived(getComponentSnippet(page.slug, theme.preset));
  let dependencies = $derived(getComponentDependencies(page.slug, theme.preset));
  let hasFixedShape = $derived(['checkbox', 'switch', 'navigation-menu', 'footer'].includes(page.slug));
</script>

<PageHeading eyebrow="Komponen" title={page.title} summary={page.summary} />
{#if page.slug === 'navigation-menu'}
  <a class="mt-4 inline-flex min-h-11 items-center rounded-md px-3 text-sm font-semibold text-brand underline underline-offset-4 hover:bg-muted" href="/examples/landing.html">Buka contoh landing</a>
{/if}
{#if page.slug === 'footer'}
  <div class="mt-6 grid gap-4 rounded-lg bg-card p-5 text-sm leading-7 text-muted-foreground sm:grid-cols-3" aria-label="Susunan footer responsif">
    <p><strong class="block text-foreground">Desktop · mulai 1024 px</strong>Identitas di kiri, navigasi di tengah, kembali ke atas di kanan. Hak cipta di baris bawah.</p>
    <p><strong class="block text-foreground">Tablet · 640–1023 px</strong>Identitas di atas. Navigasi dan kembali ke atas berbagi baris berikutnya, lalu hak cipta.</p>
    <p><strong class="block text-foreground">Ponsel · di bawah 640 px</strong>Identitas, tautan, kembali ke atas, dan hak cipta bertumpuk agar mudah dibaca serta disentuh.</p>
  </div>
  <p class="mt-3 text-sm leading-7 text-muted-foreground">Susunan mengikuti lebar wadah footer, termasuk di pratinjau ini. Saat dipakai, ubah identitas dan tautan melalui props; arahkan topHref ke ID awal konten halaman.</p>
{/if}

<section class="mt-8 grid gap-6 rounded-xl bg-card p-5 sm:p-6">
  <div>
    <div class="flex items-center gap-1">
      <p class="text-xs font-bold uppercase tracking-widest text-brand">1. Pilih gaya komponen</p>
      {#if !hasFixedShape}
        <HelpPopover label="Penjelasan gaya {activePreset.label}">
          <p><strong>{activePreset.label}:</strong> {activePreset.tagline}.</p>
          <p class="mt-2 text-muted-foreground">Cocok untuk: {activePreset.recommendedFor}.</p>
        </HelpPopover>
      {/if}
    </div>
    <p class="mt-1 text-xs text-muted-foreground">
      Bandingkan preset gaya untuk menentukan varian yang dipakai pada proyek Anda.
    </p>
    {#if hasFixedShape}
      <p class="mt-3 text-sm leading-6 text-muted-foreground">Bentuk komponen ini mengikuti referensi Syifa pada semua preset. Ubah tema di bawah untuk membandingkan warnanya.</p>
    {:else}
    <div class="mt-3 flex flex-wrap gap-2" role="group" aria-label="Preset gaya komponen">
      {#each STYLE_PRESETS as preset (preset.id)}
        <button
          type="button"
          aria-pressed={theme.preset === preset.id}
          class="min-h-11 rounded-md px-4 text-xs font-semibold transition-colors {theme.preset === preset.id
            ? 'bg-accent text-accent-foreground'
            : 'bg-background text-foreground hover:bg-muted'}"
          onclick={() => theme.setPreset(preset.id)}
        >
          {preset.label}
        </button>
      {/each}
    </div>
    {/if}
  </div>

  <div>
    <p class="text-xs font-bold uppercase tracking-widest text-brand">2. Pratinjau pada tema proyek</p>
    <div class="mt-3 flex flex-wrap gap-2" role="group" aria-label="Pilih tema proyek">
      {#each PROJECT_THEMES as proj (proj.id)}
        <button
          type="button"
          aria-pressed={theme.project === proj.id}
          class="min-h-11 rounded-md px-3.5 text-xs font-semibold transition-colors {theme.project === proj.id
            ? 'bg-brand-strong text-brand-strong-foreground'
            : 'bg-background text-foreground hover:bg-muted'}"
          onclick={() => theme.setProject(proj.id)}
        >
          {proj.label}
        </button>
      {/each}
    </div>
  </div>
</section>

<section class="mt-8">
  <div class="flex flex-wrap items-center justify-between gap-2">
    <h2 class="text-xl font-bold">Pratinjau Interaktif</h2>
    <span class="rounded-md bg-muted px-3 py-1 text-xs font-semibold text-muted-foreground">
      {hasFixedShape ? 'Bentuk Syifa' : `Gaya: ${activePreset.label}`}
    </span>
  </div>
  <ResponsivePreview slug={page.slug} title={page.title} preset={theme.preset} project={theme.project} isDark={theme.isDark} onNavigate={(href) => router.navigate(href)} />
  <p class="mt-6 text-sm leading-7 text-muted-foreground">Salin kode ke komponen Svelte 5. Impor syifa.css dan tema proyek melalui CSS aplikasi. Semua interaksi contoh berjalan lokal; hubungkan ke data aplikasi Anda saat dipakai.</p>
  <CodeBlock code={codeSnippet} label="Kode Svelte · {hasFixedShape ? 'Bentuk Syifa' : activePreset.label}" />
  {#each dependencies as dependency}
    <details class="mt-4 rounded-lg bg-card p-4">
      <summary class="min-h-11 py-3 text-sm font-semibold">Berkas pendamping: {dependency.name}</summary>
      <p class="text-sm text-muted-foreground">Simpan di folder yang sama dengan komponen di atas.</p>
      <CodeBlock code={dependency.code} label={dependency.name} />
    </details>
  {/each}
</section>
