<script>
  import Icon from "../ui/Icon.svelte";
  import { getPreset } from "../../lib/variants.js";

  let { slug, preset = "minimal" } = $props();
  let p = $derived(getPreset(preset));

  // Toast
  let toastVisible = $state(false);
  let toastTimer;
  function triggerToast() {
    toastVisible = true;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => (toastVisible = false), 3500);
  }

  // Empty
  let emptyMsg = $state("");

  // Data Table
  let tableSearch = $state("");
  let sortAsc = $state(true);
  const allRows = [
    { name: "Portofolio Astro", preset: "Minimal", status: "Aktif", pages: 8 },
    { name: "Reading Book Tracker", preset: "Tanpa Border", status: "Contoh", pages: 24 },
    { name: "Qori Tilawah", preset: "Drop Shadow", status: "Aktif", pages: 6 },
    { name: "Dokumentasi Internal", preset: "Outline Ring", status: "Draf", pages: 12 },
  ];
  let filteredRows = $derived(
    allRows
      .filter((r) => r.name.toLowerCase().includes(tableSearch.toLowerCase()))
      .sort((a, b) => (sortAsc ? a.pages - b.pages : b.pages - a.pages))
  );

  // Chart
  const chartData = [
    { label: "Jan", value: 42 },
    { label: "Feb", value: 68 },
    { label: "Mar", value: 55 },
    { label: "Apr", value: 84 },
    { label: "Mei", value: 76 },
  ];
</script>

{#if slug === "alert"}
  <div class="grid gap-3">
    <section class="{p.card} bg-success-bg p-4 text-success-foreground">
      <div class="flex items-start gap-3">
        <Icon name="check-circle" size={20} class="mt-0.5 shrink-0" />
        <div>
          <h3 class="font-semibold">Perubahan tersimpan</h3>
          <p class="mt-1 text-sm">Konfigurasi tema proyek berhasil diperbarui.</p>
        </div>
      </div>
    </section>
    <section class="{p.card} bg-warning-bg p-4 text-warning-foreground">
      <div class="flex items-start gap-3">
        <Icon name="alert-triangle" size={20} class="mt-0.5 shrink-0" />
        <div>
          <h3 class="font-semibold">Periksa kembali data</h3>
          <p class="mt-1 text-sm">Ada kolom wajib yang belum diisi sebelum publikasi.</p>
        </div>
      </div>
    </section>
    <section class="{p.card} bg-danger-bg p-4 text-danger-foreground">
      <div class="flex items-start gap-3">
        <Icon name="alert-circle" size={20} class="mt-0.5 shrink-0" />
        <div>
          <h3 class="font-semibold">Gagal menyimpan</h3>
          <p class="mt-1 text-sm">Koneksi terputus. Periksa jaringan lalu coba lagi.</p>
        </div>
      </div>
    </section>
  </div>

{:else if slug === "toast"}
  <div class="grid gap-4">
    <button type="button" class="{p.btnOutline} w-fit" onclick={triggerToast}>Tampilkan toast</button>
    {#if toastVisible}
      <div
        class="fixed bottom-6 right-6 z-50 w-[min(22rem,calc(100%-3rem))] {p.panel} bg-brand-strong p-4 text-brand-strong-foreground shadow-lg"
        role="status"
        aria-live="polite"
      >
        <p class="font-semibold">Tema berhasil diterapkan</p>
        <p class="mt-1 text-sm opacity-90">Semua komponen kini memakai token terbaru.</p>
      </div>
    {/if}
  </div>

{:else if slug === "badge"}
  <div class="flex flex-wrap items-center gap-2.5">
    <span class="{p.badge} bg-muted text-foreground">Draf</span>
    <span class="{p.badge} bg-accent text-accent-foreground">Baru</span>
    <span class="{p.badge} bg-success-bg text-success-foreground">Aktif</span>
    <span class="{p.badge} bg-warning-bg text-warning-foreground">Menunggu</span>
    <span class="{p.badge} bg-danger-bg text-danger-foreground">Gagal</span>
  </div>

{:else if slug === "progress"}
  <div class="grid max-w-lg gap-3 {p.card} p-5">
    <div class="flex items-center justify-between text-sm">
      <span class="font-semibold text-foreground" id="demo-prog-label">Migrasi komponen</span>
      <span class="font-mono text-xs tabular-nums text-muted-foreground">75%</span>
    </div>
    <progress class="h-3 w-full accent-primary" aria-labelledby="demo-prog-label" value="75" max="100">75%</progress>
    <p class="text-xs text-muted-foreground">48 dari 64 item selesai diverifikasi.</p>
  </div>

{:else if slug === "spinner"}
  <div class="flex flex-wrap items-center gap-6">
    <div class="inline-flex items-center gap-3 text-sm font-medium text-foreground" role="status" aria-live="polite">
      <span class="inline-block h-6 w-6 animate-spin rounded-full border-2 border-border border-t-primary"></span>
      <span>Memuat data proyek...</span>
    </div>
    <button type="button" class="{p.btnPrimary} inline-flex items-center gap-2" disabled>
      <span class="inline-block h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground/30 border-t-primary-foreground"></span>
      <span>Menyimpan</span>
    </button>
  </div>

{:else if slug === "skeleton"}
  <div class="grid max-w-md gap-4 {p.card} p-5" aria-label="Memuat konten">
    <div class="flex items-center gap-3">
      <div class="h-12 w-12 animate-pulse rounded-lg bg-muted"></div>
      <div class="grid flex-1 gap-2">
        <div class="h-4 w-2/3 animate-pulse rounded bg-muted"></div>
        <div class="h-3 w-1/2 animate-pulse rounded bg-muted"></div>
      </div>
    </div>
    <div class="grid gap-2">
      <div class="h-3 w-full animate-pulse rounded bg-muted"></div>
      <div class="h-3 w-5/6 animate-pulse rounded bg-muted"></div>
    </div>
  </div>

{:else if slug === "empty"}
  <section class="{p.panel} p-8 text-center">
    <div class="mx-auto flex h-12 w-12 items-center justify-center rounded-lg bg-accent text-accent-foreground">
      <Icon name="folder" size={22} />
    </div>
    <h3 class="mt-4 text-lg font-bold text-foreground">Belum ada proyek</h3>
    <p class="mx-auto mt-2 max-w-sm text-sm text-muted-foreground">
      Buat proyek pertama agar daftar komponen dan temanya muncul di sini.
    </p>
    <button type="button" class="{p.btnPrimary} mt-5" onclick={() => (emptyMsg = "Formulir proyek baru dibuka")}>
      Buat proyek
    </button>
    {#if emptyMsg}
      <p class="mt-3 text-xs text-muted-foreground" role="status" aria-live="polite">{emptyMsg}</p>
    {/if}
  </section>

{:else if slug === "table"}
  <div class="overflow-x-auto {p.card}">
    <table class="w-full min-w-md border-collapse text-left text-sm">
      <thead class="bg-muted text-foreground">
        <tr>
          <th class="p-4 font-semibold">Proyek</th>
          <th class="p-4 font-semibold">Tema</th>
          <th class="p-4 text-right font-semibold">Halaman</th>
        </tr>
      </thead>
      <tbody class="text-foreground">
        <tr class="border-t border-border"><td class="p-4">Portofolio Astro</td><td class="p-4">Portofolio</td><td class="p-4 text-right tabular-nums">8</td></tr>
        <tr class="border-t border-border"><td class="p-4">Reading Book Tracker</td><td class="p-4">Biru laut</td><td class="p-4 text-right tabular-nums">24</td></tr>
        <tr class="border-t border-border"><td class="p-4">Qori Tilawah</td><td class="p-4">Qori Tilawah</td><td class="p-4 text-right tabular-nums">6</td></tr>
      </tbody>
    </table>
  </div>

{:else if slug === "data-table"}
  <div class="grid gap-3">
    <div class="flex flex-wrap items-center justify-between gap-3">
      <input
        class="{p.input} max-w-xs"
        placeholder="Cari nama proyek..."
        bind:value={tableSearch}
      />
      <button type="button" class={p.btnOutline} onclick={() => (sortAsc = !sortAsc)}>
        Urut halaman: {sortAsc ? "Naik" : "Turun"}
      </button>
    </div>
    <div class="overflow-x-auto {p.card}">
      <table class="w-full min-w-lg border-collapse text-left text-sm">
        <thead class="bg-muted text-foreground">
          <tr>
            <th class="p-3.5 font-semibold">Proyek</th>
            <th class="p-3.5 font-semibold">Preset</th>
            <th class="p-3.5 font-semibold">Status</th>
            <th class="p-3.5 text-right font-semibold">Halaman</th>
          </tr>
        </thead>
        <tbody>
          {#each filteredRows as row}
            <tr class="border-t border-border">
              <td class="p-3.5 font-medium">{row.name}</td>
              <td class="p-3.5 text-muted-foreground">{row.preset}</td>
              <td class="p-3.5">
                <span class="{p.badge} {row.status === 'Aktif' ? 'bg-success-bg text-success-foreground' : 'bg-muted text-foreground'}">
                  {row.status}
                </span>
              </td>
              <td class="p-3.5 text-right font-mono tabular-nums">{row.pages}</td>
            </tr>
          {/each}
        </tbody>
      </table>
    </div>
  </div>

{:else if slug === "chart"}
  <div class="{p.card} p-5">
    <div class="flex items-center justify-between gap-2">
      <div>
        <h3 class="font-bold text-foreground">Penggunaan Komponen Bulanan</h3>
        <p class="text-xs text-muted-foreground">Contoh grafik batang berbasis token warna tema aktif.</p>
      </div>
      <Icon name="bar-chart" size={20} class="text-brand" />
    </div>
    <div class="mt-6 grid grid-cols-5 items-end gap-3 h-40">
      {#each chartData as bar}
        <div class="flex h-full flex-col items-center justify-end gap-2">
          <span class="font-mono text-xs tabular-nums text-muted-foreground">{bar.value}</span>
          <div class="w-full max-w-12 rounded-t-md bg-primary transition-all" style="height: {bar.value}%"></div>
          <span class="text-xs font-medium text-foreground">{bar.label}</span>
        </div>
      {/each}
    </div>
  </div>
{/if}
