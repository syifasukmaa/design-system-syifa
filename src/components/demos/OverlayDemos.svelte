<script>
  import Icon from "../ui/Icon.svelte";
  import { getPreset } from "../../lib/variants.js";

  let { slug, preset = "minimal" } = $props();
  let p = $derived(getPreset(preset));

  let dialogEl = $state();
  let dialogFeedback = $state("");
  let alertDialogEl = $state();
  let alertFeedback = $state("");
  let drawerOpen = $state(false);
  let sheetOpen = $state(false);
  let popoverOpen = $state(false);
  let tooltipVisible = $state(false);
  let hoverCardVisible = $state(false);
  let dropdownOpen = $state(false);
  let dropdownFeedback = $state("");
  let contextOpen = $state(false);
  let contextFeedback = $state("Klik kanan pada area di atas atau tekan tombol menu.");
</script>

{#if slug === "dialog"}
  <div>
    <button type="button" class={p.btnOutline} onclick={() => dialogEl.showModal()}>Buka dialog</button>
    <dialog
      bind:this={dialogEl}
      class="m-auto w-[min(32rem,calc(100%-2rem))] {p.panel} p-6 text-foreground shadow-lg"
      aria-labelledby="demo-dialog-title"
      onclose={() => {
        if (dialogEl?.returnValue === "save") dialogFeedback = "Pengaturan disimpan.";
      }}
    >
      <h3 class="text-xl font-bold" id="demo-dialog-title">Ubah nama proyek</h3>
      <p class="mt-2 text-sm text-muted-foreground">Perubahan akan langsung terlihat pada daftar proyek.</p>
      <form class="mt-5 grid gap-4" method="dialog">
        <input class={p.input} value="Syifa Design System" aria-label="Nama proyek" />
        <div class="flex flex-wrap justify-end gap-3">
          <button class={p.btnOutline} value="cancel">Batal</button>
          <button class={p.btnPrimary} value="save">Simpan</button>
        </div>
      </form>
    </dialog>
    <p class="mt-3 text-sm text-muted-foreground" role="status" aria-live="polite">{dialogFeedback}</p>
  </div>

{:else if slug === "alert-dialog"}
  <div>
    <button type="button" class={p.btnSecondary} onclick={() => alertDialogEl.showModal()}>Hapus arsip</button>
    <dialog
      bind:this={alertDialogEl}
      class="m-auto w-[min(30rem,calc(100%-2rem))] {p.panel} p-6 text-foreground shadow-lg"
      aria-labelledby="demo-alert-dialog-title"
      onclose={() => {
        if (alertDialogEl?.returnValue === "confirm") alertFeedback = "Arsip dihapus secara permanen.";
      }}
    >
      <h3 class="text-xl font-bold" id="demo-alert-dialog-title">Hapus arsip secara permanen?</h3>
      <p class="mt-2 text-sm leading-7 text-muted-foreground">
        Tindakan ini tidak dapat dibatalkan. Semua data arsip akan dihapus dari proyek.
      </p>
      <form class="mt-6 flex flex-wrap justify-end gap-3" method="dialog">
        <button class={p.btnOutline} value="cancel">Batal</button>
        <button class="min-h-11 rounded-md bg-danger-bg px-5 font-semibold text-danger-foreground border border-border" value="confirm">
          Ya, hapus
        </button>
      </form>
    </dialog>
    <p class="mt-3 text-sm text-muted-foreground" role="status" aria-live="polite">{alertFeedback}</p>
  </div>

{:else if slug === "drawer"}
  <div>
    <button type="button" class={p.btnOutline} onclick={() => (drawerOpen = true)}>Buka drawer bawah</button>
    {#if drawerOpen}
      <div class="fixed inset-0 z-50 flex items-end justify-center bg-foreground/40 p-4">
        <div class="w-full max-w-lg {p.panel} p-6 shadow-lg" role="dialog" aria-label="Drawer bawah">
          <div class="mx-auto mb-4 h-1.5 w-12 rounded-md bg-muted"></div>
          <h3 class="text-lg font-bold text-foreground">Filter cepat</h3>
          <p class="mt-1 text-sm text-muted-foreground">Cocok untuk aksi ponsel yang nyaman dijangkau ibu jari.</p>
          <div class="mt-5 flex justify-end gap-3">
            <button type="button" class={p.btnPrimary} onclick={() => (drawerOpen = false)}>Selesai</button>
          </div>
        </div>
      </div>
    {/if}
  </div>

{:else if slug === "sheet"}
  <div>
    <button type="button" class={p.btnOutline} onclick={() => (sheetOpen = true)}>Buka sheet samping</button>
    {#if sheetOpen}
      <div class="fixed inset-0 z-50 flex justify-end bg-foreground/40">
        <div class="flex h-full w-full max-w-sm flex-col justify-between border-l border-border bg-card p-6 shadow-lg" role="dialog" aria-label="Panel samping">
          <div>
            <div class="flex items-center justify-between">
              <h3 class="text-lg font-bold text-foreground">Detail konfigurasi</h3>
              <button type="button" class="flex h-11 w-11 items-center justify-center rounded-md hover:bg-muted" aria-label="Tutup" onclick={() => (sheetOpen = false)}>
                <Icon name="x" size={18} />
              </button>
            </div>
            <p class="mt-3 text-sm leading-7 text-muted-foreground">
              Sheet samping ideal untuk formulir edit cepat atau detail item tanpa meninggalkan tabel.
            </p>
          </div>
          <button type="button" class="{p.btnPrimary} w-full" onclick={() => (sheetOpen = false)}>Tutup panel</button>
        </div>
      </div>
    {/if}
  </div>

{:else if slug === "popover"}
  <div class="relative inline-block">
    <button type="button" class={p.btnOutline} onclick={() => (popoverOpen = !popoverOpen)}>
      Atur ukuran
    </button>
    {#if popoverOpen}
      <div class="mt-2 w-64 {p.panel} p-4 shadow-lg">
        <p class="text-sm font-bold text-foreground">Dimensi komponen</p>
        <div class="mt-3 grid gap-2 text-xs">
          <div class="flex items-center justify-between"><span class="text-muted-foreground">Lebar</span><span class="font-mono">100%</span></div>
          <div class="flex items-center justify-between"><span class="text-muted-foreground">Tinggi min</span><span class="font-mono">44px</span></div>
        </div>
      </div>
    {/if}
  </div>

{:else if slug === "tooltip"}
  <div class="relative inline-block">
    <button
      type="button"
      class="{p.btnOutline} inline-flex items-center gap-2"
      onmouseenter={() => (tooltipVisible = true)}
      onmouseleave={() => (tooltipVisible = false)}
      onfocus={() => (tooltipVisible = true)}
      onblur={() => (tooltipVisible = false)}
    >
      <Icon name="info" size={16} />
      <span>Arahkan atau fokus</span>
    </button>
    {#if tooltipVisible}
      <div
        role="tooltip"
        class="mt-2 w-max rounded-md bg-brand-strong px-3 py-1.5 text-xs font-medium text-brand-strong-foreground shadow-sm"
      >
        Pintasan keyboard: Ctrl + K
      </div>
    {/if}
  </div>

{:else if slug === "hover-card"}
  <div
    class="relative inline-block"
    role="group"
    onmouseenter={() => (hoverCardVisible = true)}
    onmouseleave={() => (hoverCardVisible = false)}
  >
    <button
      type="button"
      class="min-h-11 text-sm font-semibold text-brand underline underline-offset-4"
      onclick={() => (hoverCardVisible = !hoverCardVisible)}
    >
      @syifa-design-system
    </button>
    {#if hoverCardVisible}
      <div class="mt-2 w-72 {p.panel} p-4 shadow-lg">
        <p class="font-bold text-foreground">Syifa Design System</p>
        <p class="mt-1 text-xs leading-6 text-muted-foreground">
          Satu sistem komponen untuk Portofolio Astro, Super Backoffice, dan Qori Tilawah.
        </p>
      </div>
    {/if}
  </div>

{:else if slug === "dropdown-menu"}
  <div class="grid gap-3">
    <div class="relative inline-block w-fit">
      <button type="button" class="{p.btnOutline} inline-flex items-center gap-2" onclick={() => (dropdownOpen = !dropdownOpen)}>
        <span>Aksi proyek</span>
        <Icon name="chevron-down" size={16} />
      </button>
      {#if dropdownOpen}
        <div class="mt-2 w-48 {p.panel} p-1.5 shadow-lg">
          {#each ["Duplikat komponen", "Salin token CSS", "Arsipkan"] as action}
            <button
              type="button"
              class="flex min-h-11 w-full items-center rounded-md px-3 text-left text-sm text-foreground hover:bg-muted"
              onclick={() => {
                dropdownFeedback = `Aksi dipilih: ${action}`;
                dropdownOpen = false;
              }}
            >
              {action}
            </button>
          {/each}
        </div>
      {/if}
    </div>
    <p class="text-xs text-muted-foreground" role="status" aria-live="polite">{dropdownFeedback}</p>
  </div>

{:else if slug === "context-menu"}
  <div class="grid gap-3">
    <div
      class="flex min-h-32 cursor-context-menu flex-col items-center justify-center gap-2 border-2 border-dashed border-border bg-card p-6 text-center rounded-lg"
      role="region"
      aria-label="Area klik kanan"
      oncontextmenu={(e) => {
        e.preventDefault();
        contextOpen = true;
      }}
    >
      <p class="text-sm font-semibold text-foreground">Klik kanan di area ini</p>
      <button type="button" class="text-xs font-semibold text-brand underline" onclick={() => (contextOpen = !contextOpen)}>
        Atau buka menu konteks
      </button>
    </div>
    {#if contextOpen}
      <div class="w-48 {p.panel} p-1.5 shadow-lg">
        {#each ["Salin elemen", "Inspeksi token", "Hapus"] as item}
          <button
            type="button"
            class="flex min-h-11 w-full items-center rounded-md px-3 text-left text-sm text-foreground hover:bg-muted"
            onclick={() => {
              contextFeedback = `Menu konteks: ${item}`;
              contextOpen = false;
            }}
          >
            {item}
          </button>
        {/each}
      </div>
    {/if}
    <p class="text-xs text-muted-foreground" role="status" aria-live="polite">{contextFeedback}</p>
  </div>
{/if}
