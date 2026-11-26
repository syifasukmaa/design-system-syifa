<script>
  import PageHeading from "../components/layout/PageHeading.svelte";
  import CodeBlock from "../components/layout/CodeBlock.svelte";
  import { STYLE_PRESETS, getPreset } from "../lib/variants.js";
  import { PROJECT_THEMES, theme } from "../lib/theme.svelte.js";
  import { getComponentSnippet } from "../lib/catalog.js";

  let { page } = $props();
  let activePreset = $derived(getPreset(theme.preset));
  let DemoGroup = $derived(page.DemoGroup);
  let codeSnippet = $derived(getComponentSnippet(page.slug, theme.preset));
</script>

<PageHeading eyebrow="Komponen" title={page.title} summary={page.summary} />

<section class="mt-8 grid gap-4 rounded-xl border border-border bg-card p-5">
  <div>
    <p class="text-xs font-bold uppercase tracking-widest text-brand">1. Pilih gaya komponen</p>
    <p class="mt-1 text-xs text-muted-foreground">
      Bandingkan preset gaya untuk menentukan varian yang dipakai pada proyek Anda.
    </p>
    <div class="mt-3 flex flex-wrap gap-2" role="group" aria-label="Preset gaya komponen">
      {#each STYLE_PRESETS as preset (preset.id)}
        <button
          type="button"
          class="min-h-11 rounded-md border px-4 text-xs font-semibold transition-colors {theme.preset === preset.id
            ? 'border-brand bg-accent text-accent-foreground'
            : 'border-border bg-background text-foreground hover:bg-muted'}"
          onclick={() => theme.setPreset(preset.id)}
        >
          {preset.label}
        </button>
      {/each}
    </div>
    <p class="mt-2 text-xs text-muted-foreground">
      <strong class="text-foreground">{activePreset.label}:</strong> {activePreset.tagline} · Cocok untuk: {activePreset.recommendedFor}.
    </p>
  </div>

  <div class="border-t border-border pt-4">
    <p class="text-xs font-bold uppercase tracking-widest text-brand">2. Pratinjau pada tema proyek</p>
    <div class="mt-3 flex flex-wrap gap-2" role="group" aria-label="Pilih tema proyek">
      {#each PROJECT_THEMES as proj (proj.id)}
        <button
          type="button"
          class="min-h-10 rounded-md border px-3.5 text-xs font-semibold transition-colors {theme.project === proj.id
            ? 'border-brand bg-brand-strong text-brand-strong-foreground'
            : 'border-border bg-background text-foreground hover:bg-muted'}"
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
      Gaya: {activePreset.label}
    </span>
  </div>
  <div class="mt-4 min-w-0 rounded-xl border border-border bg-muted p-4 sm:p-8" data-preview>
    <DemoGroup slug={page.slug} preset={theme.preset} />
  </div>
  <CodeBlock code={codeSnippet} label="Kode Svelte ({activePreset.label})" />
</section>
