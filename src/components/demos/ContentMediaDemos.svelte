<script>
  import Icon from "../ui/Icon.svelte";
  import { getPreset } from "../../lib/variants.js";

  let { slug, preset = "minimal" } = $props();
  let p = $derived(getPreset(preset));

  let copiedSnippet = $state(false);
  let files = $state([
    { name: "syifa-tokens.css", size: "2.4 KB" },
    { name: "kantor-theme.css", size: "1.1 KB" },
  ]);
</script>

{#if slug === "avatar"}
  <div class="flex flex-wrap items-center gap-4">
    <div class="flex h-12 w-12 items-center justify-center rounded-lg bg-brand-strong font-bold text-brand-strong-foreground">SS</div>
    <div class="flex h-12 w-12 items-center justify-center rounded-lg bg-accent font-bold text-accent-foreground border border-border">QT</div>
    <div class="flex h-12 w-12 items-center justify-center rounded-lg bg-muted text-foreground border border-border">
      <Icon name="user" size={20} />
    </div>
  </div>

{:else if slug === "kbd"}
  <div class="flex flex-wrap items-center gap-3 text-sm text-foreground">
    <span>Buka pencarian cepat:</span>
    <kbd class="rounded border border-border bg-card px-2 py-1 font-mono text-xs font-semibold shadow-xs">⌘</kbd>
    <span>+</span>
    <kbd class="rounded border border-border bg-card px-2 py-1 font-mono text-xs font-semibold shadow-xs">K</kbd>
  </div>

{:else if slug === "code-block"}
  <div class="overflow-hidden {p.card}">
    <div class="flex items-center justify-between border-b border-border bg-muted px-4 py-2">
      <span class="font-mono text-xs text-muted-foreground">app.css</span>
      <button
        type="button"
        class="min-h-9 rounded border border-border bg-card px-3 text-xs font-semibold text-foreground hover:bg-background"
        onclick={() => {
          copiedSnippet = true;
          setTimeout(() => (copiedSnippet = false), 1500);
        }}
      >
        {copiedSnippet ? "Tersalin" : "Salin"}
      </button>
    </div>
    <pre class="overflow-x-auto p-4 font-mono text-xs leading-6 text-foreground"><code>@import "./syifa.css";
@import "./themes/kantor.css";</code></pre>
  </div>

{:else if slug === "typography"}
  <div class="grid gap-4 {p.card} p-6">
    <h1 class="font-display text-3xl font-bold leading-tight text-foreground">Judul Utama Halaman (Display)</h1>
    <h2 class="font-display text-2xl font-bold text-foreground">Subjudul Bagian</h2>
    <p class="max-w-prose text-sm leading-7 text-muted-foreground">
      Paragraf isi memakai font sans dari tema proyek aktif (Poppins, DM Sans, Montserrat, atau Plus Jakarta Sans) dengan jarak baris yang nyaman dibaca.
    </p>
    <p class="font-mono text-xs text-brand">Monospace · JetBrains Mono untuk kode & token</p>
  </div>

{:else if slug === "item"}
  <div class="grid max-w-md gap-2">
    {#each [
      { title: "Tema Portofolio Astro", sub: "DM Sans · BlueGrey · Ocean Blue", icon: "palette" },
      { title: "Tema Super Backoffice", sub: "Montserrat · Teal · Navy", icon: "layers" },
    ] as row}
      <div class="flex items-center justify-between gap-3 {p.card} p-3.5">
        <div class="flex items-center gap-3 min-w-0">
          <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-accent text-accent-foreground">
            <Icon name={row.icon} size={18} />
          </span>
          <div class="min-w-0">
            <p class="truncate text-sm font-semibold text-foreground">{row.title}</p>
            <p class="truncate text-xs text-muted-foreground">{row.sub}</p>
          </div>
        </div>
        <Icon name="chevron-right" size={16} class="shrink-0 text-muted-foreground" />
      </div>
    {/each}
  </div>

{:else if slug === "marker"}
  <div class="flex flex-wrap items-center gap-5 text-sm text-foreground">
    <span class="inline-flex items-center gap-2">
      <span class="h-2.5 w-2.5 rounded-full bg-success-foreground" aria-hidden="true"></span>
      <span>Server aktif</span>
    </span>
    <span class="inline-flex items-center gap-2">
      <span class="h-2.5 w-2.5 rounded-full bg-warning-foreground" aria-hidden="true"></span>
      <span>Sinkronisasi</span>
    </span>
    <span class="inline-flex items-center gap-2">
      <span class="h-2.5 w-2.5 rounded-full bg-danger-foreground" aria-hidden="true"></span>
      <span>Terputus</span>
    </span>
  </div>

{:else if slug === "attachment"}
  <div class="grid max-w-md gap-2.5">
    {#each files as file, idx}
      <div class="flex items-center justify-between gap-3 {p.card} p-3">
        <div class="flex items-center gap-3 min-w-0">
          <Icon name="paperclip" size={18} class="shrink-0 text-brand" />
          <div class="min-w-0">
            <p class="truncate text-sm font-medium text-foreground">{file.name}</p>
            <p class="text-xs text-muted-foreground">{file.size}</p>
          </div>
        </div>
        <button
          type="button"
          class="flex h-11 w-11 shrink-0 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground"
          aria-label="Hapus {file.name}"
          onclick={() => (files = files.filter((_, i) => i !== idx))}
        >
          <Icon name="x" size={16} />
        </button>
      </div>
    {/each}
    {#if files.length === 0}
      <button
        type="button"
        class="{p.btnOutline} w-fit text-xs"
        onclick={() => (files = [{ name: "syifa-tokens.css", size: "2.4 KB" }])}
      >
        Pulihkan lampiran contoh
      </button>
    {/if}
  </div>
{/if}
