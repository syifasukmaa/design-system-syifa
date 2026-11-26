<script>
  import Icon from "../ui/Icon.svelte";
  import { getPreset } from "../../lib/variants.js";

  let { slug, preset = "minimal" } = $props();
  let p = $derived(getPreset(preset));

  // Button
  let buttonFeedback = $state("Tekan tombol untuk melihat umpan balik.");
  // Button Group
  let align = $state("Kiri");
  // Toggle & Toggle Group
  let boldActive = $state(true);
  let formats = $state(["bold"]);
  function toggleFormat(key) {
    formats = formats.includes(key) ? formats.filter((f) => f !== key) : [...formats, key];
  }
  // Pagination
  let pageNum = $state(2);
  // Menubar
  let openMenu = $state("");
  let menuLog = $state("Pilih menu untuk menjalankan perintah.");
  // Navigation Menu
  let navSection = $state("produk");
  // Tabs
  let activeTab = $state("ringkasan");
  // Sidebar
  let sidebarCollapsed = $state(false);
  let sidebarItem = $state("Ringkasan");
</script>

{#if slug === "button"}
  <div class="grid gap-4">
    <div class="flex flex-wrap gap-3">
      <button type="button" class={p.btnPrimary} onclick={() => (buttonFeedback = "Perubahan disimpan")}>
        Simpan perubahan
      </button>
      <button type="button" class={p.btnSecondary} onclick={() => (buttonFeedback = "Aksi sekunder dipilih")}>
        Lihat rincian
      </button>
      <button type="button" class={p.btnOutline} onclick={() => (buttonFeedback = "Aksi dibatalkan")}>
        Batal
      </button>
      <button type="button" class={p.btnGhost} onclick={() => (buttonFeedback = "Aksi ringan dipilih")}>
        Lainnya
      </button>
    </div>
    <div class="flex flex-wrap items-center gap-3 border-t border-border pt-4">
      <button type="button" class="{p.btnPrimary} inline-flex items-center gap-2" onclick={() => (buttonFeedback = "Proyek baru dibuat")}>
        <Icon name="plus" size={18} />
        <span>Tambah proyek</span>
      </button>
      <button type="button" class="{p.btnOutline} inline-flex items-center gap-2" onclick={() => (buttonFeedback = "Berkas diunduh")}>
        <Icon name="download" size={18} />
        <span>Unduh</span>
      </button>
    </div>
    <p class="text-sm text-muted-foreground" role="status" aria-live="polite">{buttonFeedback}</p>
  </div>

{:else if slug === "button-group"}
  <div class="grid gap-4">
    <div class="inline-flex w-fit overflow-hidden {p.control} bg-card" role="group" aria-label="Perataan teks">
      {#each ["Kiri", "Tengah", "Kanan"] as option}
        <button
          type="button"
          class="min-h-11 border-r border-border px-4 text-sm font-semibold last:border-r-0 {align === option
            ? 'bg-accent text-accent-foreground'
            : 'text-foreground hover:bg-muted'}"
          onclick={() => (align = option)}
        >
          {option}
        </button>
      {/each}
    </div>
    <p class="text-sm text-muted-foreground" role="status" aria-live="polite">Perataan aktif: {align}</p>
  </div>

{:else if slug === "toggle"}
  <div class="flex flex-wrap items-center gap-4">
    <button
      type="button"
      aria-pressed={boldActive}
      class="inline-flex min-h-11 items-center gap-2 px-4 text-sm font-semibold {p.control} {boldActive
        ? 'bg-accent text-accent-foreground'
        : 'bg-card text-foreground hover:bg-muted'}"
      onclick={() => (boldActive = !boldActive)}
    >
      <Icon name="bold" size={18} />
      <span>Tebal</span>
    </button>
    <p class="text-sm text-muted-foreground" role="status" aria-live="polite">
      Status toggle: {boldActive ? "Aktif" : "Nonaktif"}
    </p>
  </div>

{:else if slug === "toggle-group"}
  <div class="grid gap-3">
    <div class="inline-flex w-fit gap-1.5 {p.card} p-1.5" role="group" aria-label="Format teks">
      {#each [
        { id: "bold", label: "Tebal", icon: "bold" },
        { id: "italic", label: "Miring", icon: "italic" },
        { id: "underline", label: "Garis bawah", icon: "underline" },
      ] as item}
        <button
          type="button"
          aria-pressed={formats.includes(item.id)}
          aria-label={item.label}
          class="inline-flex h-11 w-11 items-center justify-center rounded-md {formats.includes(item.id)
            ? 'bg-accent text-accent-foreground'
            : 'text-muted-foreground hover:bg-muted hover:text-foreground'}"
          onclick={() => toggleFormat(item.id)}
        >
          <Icon name={item.icon} size={18} />
        </button>
      {/each}
    </div>
    <p class="text-sm text-muted-foreground" role="status" aria-live="polite">
      Format aktif: {formats.length ? formats.join(", ") : "Tidak ada"}
    </p>
  </div>

{:else if slug === "breadcrumb"}
  <nav aria-label="Breadcrumb" class="{p.card} px-4 py-3">
    <ol class="flex flex-wrap items-center gap-2 text-sm">
      <li><a class="text-muted-foreground no-underline hover:text-foreground" href="#isi">Beranda</a></li>
      <li aria-hidden="true" class="text-muted-foreground"><Icon name="chevron-right" size={16} /></li>
      <li><a class="text-muted-foreground no-underline hover:text-foreground" href="#isi">Proyek</a></li>
      <li aria-hidden="true" class="text-muted-foreground"><Icon name="chevron-right" size={16} /></li>
      <li aria-current="page" class="font-semibold text-foreground">Pengaturan tema</li>
    </ol>
  </nav>

{:else if slug === "pagination"}
  <div class="grid gap-3">
    <nav aria-label="Navigasi halaman" class="flex flex-wrap items-center gap-2">
      <button
        type="button"
        class="{p.btnOutline} inline-flex items-center gap-1 px-3 text-sm disabled:opacity-50"
        disabled={pageNum <= 1}
        onclick={() => (pageNum = Math.max(1, pageNum - 1))}
      >
        <Icon name="chevron-left" size={16} />
        <span>Sebelumnya</span>
      </button>
      {#each [1, 2, 3, 4] as num}
        <button
          type="button"
          aria-current={pageNum === num ? "page" : undefined}
          class="h-11 w-11 text-sm font-semibold {p.control} {pageNum === num
            ? 'bg-primary text-primary-foreground'
            : 'bg-card text-foreground hover:bg-muted'}"
          onclick={() => (pageNum = num)}
        >
          {num}
        </button>
      {/each}
      <button
        type="button"
        class="{p.btnOutline} inline-flex items-center gap-1 px-3 text-sm disabled:opacity-50"
        disabled={pageNum >= 4}
        onclick={() => (pageNum = Math.min(4, pageNum + 1))}
      >
        <span>Berikutnya</span>
        <Icon name="chevron-right" size={16} />
      </button>
    </nav>
    <p class="text-sm text-muted-foreground" role="status" aria-live="polite">Menampilkan halaman {pageNum} dari 4.</p>
  </div>

{:else if slug === "menubar"}
  <div class="grid gap-3">
    <div class="relative flex flex-wrap gap-1 {p.card} p-1.5" role="menubar">
      {#each [
        { key: "berkas", label: "Berkas", items: ["Proyek baru", "Simpan tema", "Ekspor CSS"] },
        { key: "sunting", label: "Sunting", items: ["Salin token", "Atur ulang"] },
        { key: "tampilan", label: "Tampilan", items: ["Mode ringkas", "Mode lebar"] },
      ] as menu}
        <div class="relative">
          <button
            type="button"
            class="min-h-11 rounded-md px-3.5 text-sm font-medium {openMenu === menu.key
              ? 'bg-accent text-accent-foreground'
              : 'text-foreground hover:bg-muted'}"
            onclick={() => (openMenu = openMenu === menu.key ? "" : menu.key)}
          >
            {menu.label}
          </button>
          {#if openMenu === menu.key}
            <div class="absolute left-0 top-12 z-20 min-w-44 {p.panel} p-1.5 shadow-lg">
              {#each menu.items as item}
                <button
                  type="button"
                  class="flex min-h-11 w-full items-center rounded-md px-3 text-left text-sm text-foreground hover:bg-muted"
                  onclick={() => {
                    menuLog = `Perintah dijalankan: ${menu.label} → ${item}`;
                    openMenu = "";
                  }}
                >
                  {item}
                </button>
              {/each}
            </div>
          {/if}
        </div>
      {/each}
    </div>
    <p class="text-sm text-muted-foreground" role="status" aria-live="polite">{menuLog}</p>
  </div>

{:else if slug === "navigation-menu"}
  <div class="grid gap-4">
    <nav class="flex flex-wrap gap-2 {p.card} p-2" aria-label="Menu navigasi contoh">
      {#each [
        { id: "produk", label: "Komponen", desc: "66 komponen Svelte 5 siap salin untuk semua proyek." },
        { id: "tema", label: "Tema proyek", desc: "Palet Portofolio Astro, Super Backoffice, dan Qori Tilawah." },
        { id: "ikon", label: "Ikon", desc: "Ikon SVG konsisten tanpa ketergantungan eksternal." },
      ] as item}
        <button
          type="button"
          class="min-h-11 rounded-md px-4 text-sm font-semibold {navSection === item.id
            ? 'bg-accent text-accent-foreground'
            : 'text-foreground hover:bg-muted'}"
          onclick={() => (navSection = item.id)}
        >
          {item.label}
        </button>
      {/each}
    </nav>
    <div class="{p.card} p-5">
      {#if navSection === "produk"}
        <p class="font-semibold text-foreground">Katalog Komponen</p>
        <p class="mt-1 text-sm text-muted-foreground">Pilih gaya Minimal, Drop Shadow, Tanpa Border, Terstruktur, atau Outline Ring sesuai kebutuhan proyek.</p>
      {:else if navSection === "tema"}
        <p class="font-semibold text-foreground">Sistem Tema Proyek</p>
        <p class="mt-1 text-sm text-muted-foreground">Satu komponen yang sama otomatis menyesuaikan warna dan font proyek tujuan.</p>
      {:else}
        <p class="font-semibold text-foreground">Koleksi Ikon SVG</p>
        <p class="mt-1 text-sm text-muted-foreground">Ikon ringan 24 px dengan warna mengikuti teks aktif.</p>
      {/if}
    </div>
  </div>

{:else if slug === "tabs"}
  <div class="grid gap-4">
    <div class={p.tabList} role="tablist" aria-label="Pengaturan proyek">
      {#each [
        { id: "ringkasan", label: "Ringkasan" },
        { id: "token", label: "Token warna" },
        { id: "akses", label: "Akses tim" },
      ] as tab}
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === tab.id}
          class="min-h-11 px-4 text-sm font-medium transition-colors {activeTab === tab.id ? p.tabActive : p.tabIdle}"
          onclick={() => (activeTab = tab.id)}
        >
          {tab.label}
        </button>
      {/each}
    </div>
    <div class="{p.card} p-5 text-sm leading-7 text-muted-foreground" role="tabpanel">
      {#if activeTab === "ringkasan"}
        <strong class="block text-foreground">Ringkasan proyek</strong>
        Kelola identitas warna, font, dan preset komponen yang aktif untuk aplikasi ini.
      {:else if activeTab === "token"}
        <strong class="block text-foreground">Token warna aktif</strong>
        Semua komponen memakai variabel semantik sehingga tema mudah ditukar.
      {:else}
        <strong class="block text-foreground">Akses tim</strong>
        Atur siapa yang dapat memperbarui komponen dan panduan desain.
      {/if}
    </div>
  </div>

{:else if slug === "sidebar"}
  <div class="grid gap-4 sm:grid-cols-[auto_1fr] {p.panel} overflow-hidden">
    <aside class="border-b border-border bg-muted p-3 sm:border-b-0 sm:border-r {sidebarCollapsed ? 'sm:w-16' : 'sm:w-56'}">
      <div class="flex items-center justify-between gap-2 pb-3">
        {#if !sidebarCollapsed}
          <span class="px-2 text-sm font-bold text-brand">Workspace</span>
        {/if}
        <button
          type="button"
          class="flex h-11 w-11 items-center justify-center rounded-md border border-border bg-card text-foreground hover:bg-background"
          aria-label={sidebarCollapsed ? "Perluas sidebar" : "Ciutkan sidebar"}
          onclick={() => (sidebarCollapsed = !sidebarCollapsed)}
        >
          <Icon name="sidebar" size={18} />
        </button>
      </div>
      <nav class="grid gap-1" aria-label="Contoh sidebar">
        {#each [
          { label: "Ringkasan", icon: "home" },
          { label: "Proyek", icon: "layers" },
          { label: "Pengaturan", icon: "settings" },
        ] as item}
          <button
            type="button"
            class="flex min-h-11 items-center gap-3 rounded-md px-3 text-sm font-medium {sidebarItem === item.label
              ? 'bg-accent text-accent-foreground'
              : 'text-foreground hover:bg-card'}"
            onclick={() => (sidebarItem = item.label)}
          >
            <Icon name={item.icon} size={18} class="shrink-0" />
            {#if !sidebarCollapsed}
              <span>{item.label}</span>
            {/if}
          </button>
        {/each}
      </nav>
    </aside>
    <div class="p-5">
      <p class="text-xs font-bold uppercase tracking-widest text-brand">Halaman aktif</p>
      <h3 class="mt-2 text-lg font-bold text-foreground">{sidebarItem}</h3>
      <p class="mt-2 text-sm text-muted-foreground">Klik tombol ikon di kiri untuk menciutkan atau memperluas sidebar.</p>
    </div>
  </div>
{/if}
