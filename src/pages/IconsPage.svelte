<script>
  import PageHeading from "../components/layout/PageHeading.svelte";
  import Icon from "../components/ui/Icon.svelte";
  import { ICONS, ICON_CATEGORIES, getIconSvg } from "../lib/icons.js";
  import { router } from "../lib/router.svelte.js";

  let query = $state("");
  let category = $state("Semua");
  let size = $state(22);
  let copiedName = $state("");

  let filtered = $derived(
    ICONS.filter((icon) => {
      const matchCat = category === "Semua" || icon.category === category;
      const matchQuery = icon.name.toLowerCase().includes(query.toLowerCase());
      return matchCat && matchQuery;
    })
  );

  async function copyIcon(name, mode) {
    const payload = mode === "svg" ? getIconSvg(name, size) : `<Icon name="${name}" size={${size}} />`;
    try {
      await navigator.clipboard.writeText(payload);
      copiedName = `${name}:${mode}`;
      router.announceCopy(`Ikon ${name} tersalin`);
    } catch {
      router.announceCopy("Gagal menyalin ikon.");
    }
    setTimeout(() => {
      if (copiedName === `${name}:${mode}`) copiedName = "";
    }, 1500);
  }
</script>

<PageHeading
  eyebrow="Ikon"
  title="Koleksi Ikon SVG Syifa."
  summary="60+ ikon antarmuka ringan tanpa dependensi eksternal, terinspirasi dari Shadcn, Ant Design, PrimeVue, dan Nuxt UI. Warna ikon otomatis mengikuti tema aktif."
/>

<div class="mt-8 grid gap-4 rounded-xl border border-border bg-card p-5">
  <div class="flex flex-wrap items-center gap-3">
    <div class="relative min-w-52 flex-1">
      <input
        class="min-h-11 w-full rounded-md border border-border bg-background px-4 text-sm text-foreground placeholder:text-muted-foreground"
        placeholder="Cari nama ikon (misal: search, calendar, user)..."
        bind:value={query}
      />
    </div>
    <label class="flex items-center gap-2 text-xs font-semibold text-muted-foreground">
      <span>Ukuran: {size}px</span>
      <input type="range" min="16" max="32" bind:value={size} class="accent-primary" />
    </label>
  </div>

  <div class="flex flex-wrap gap-2">
    {#each ICON_CATEGORIES as cat}
      <button
        type="button"
        class="min-h-10 rounded-md px-3.5 text-xs font-semibold {category === cat
          ? 'bg-accent text-accent-foreground border border-border'
          : 'border border-border bg-background text-muted-foreground hover:text-foreground'}"
        onclick={() => (category = cat)}
      >
        {cat}
      </button>
    {/each}
  </div>
</div>

<p class="mt-5 text-xs font-semibold text-muted-foreground">
  Menampilkan {filtered.length} dari {ICONS.length} ikon. Klik tombol untuk menyalin komponen Svelte atau SVG mentah.
</p>

<div class="mt-4 grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
  {#each filtered as icon (icon.name)}
    <div class="flex flex-col justify-between gap-3 rounded-lg border border-border bg-card p-4">
      <div class="flex items-center gap-3">
        <span class="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-muted text-foreground">
          <Icon name={icon.name} {size} />
        </span>
        <div class="min-w-0">
          <p class="truncate font-mono text-xs font-semibold text-foreground">{icon.name}</p>
          <p class="text-xs text-muted-foreground">{icon.category}</p>
        </div>
      </div>
      <div class="flex gap-2">
        <button
          type="button"
          class="min-h-9 flex-1 rounded border border-border bg-background px-2 text-xs font-semibold text-foreground hover:bg-muted"
          onclick={() => copyIcon(icon.name, "svelte")}
        >
          {copiedName === `${icon.name}:svelte` ? "Tersalin" : "Svelte"}
        </button>
        <button
          type="button"
          class="min-h-9 flex-1 rounded border border-border bg-background px-2 text-xs font-semibold text-foreground hover:bg-muted"
          onclick={() => copyIcon(icon.name, "svg")}
        >
          {copiedName === `${icon.name}:svg` ? "Tersalin" : "SVG"}
        </button>
      </div>
    </div>
  {/each}
</div>
