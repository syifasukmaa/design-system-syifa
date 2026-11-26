<script>
  import Icon from "../ui/Icon.svelte";
  import { getPreset } from "../../lib/variants.js";

  let { slug, preset = "shadcn" } = $props();
  let p = $derived(getPreset(preset));

  let messages = $state([
    { id: 1, sender: "sistem", text: "Tema Kantor (Super Backoffice) berhasil dimuat." },
    { id: 2, sender: "pengguna", text: "Terapkan preset Ant Design untuk tabel data." },
    { id: 3, sender: "sistem", text: "Preset Ant Design aktif pada seluruh pratinjau komponen." },
  ]);
  let scrollerEl = $state();
  function addMessage() {
    messages = [
      ...messages,
      { id: Date.now(), sender: "pengguna", text: `Pesan contoh #${messages.length + 1}` },
    ];
    requestAnimationFrame(() => {
      if (scrollerEl) scrollerEl.scrollTop = scrollerEl.scrollHeight;
    });
  }
</script>

{#if slug === "bubble"}
  <div class="grid max-w-md gap-3">
    <div class="w-fit max-w-[85%] {p.card} px-4 py-3 text-sm text-foreground">
      Halo! Pilih tema proyek di header untuk mencoba warna asli tiap proyek.
    </div>
    <div class="ml-auto w-fit max-w-[85%] rounded-lg bg-brand-strong px-4 py-3 text-sm text-brand-strong-foreground">
      Siap, saya pakai tema Kantor untuk Super Backoffice.
    </div>
  </div>

{:else if slug === "message"}
  <article class="max-w-lg {p.card} p-4">
    <div class="flex items-center justify-between gap-2">
      <div class="flex items-center gap-2.5">
        <span class="flex h-8 w-8 items-center justify-center rounded-md bg-accent text-xs font-bold text-accent-foreground">SY</span>
        <span class="text-sm font-semibold text-foreground">Syifa System</span>
      </div>
      <span class="text-xs text-muted-foreground">Baru saja</span>
    </div>
    <p class="mt-3 text-sm leading-7 text-muted-foreground">
      Komponen Message menggabungkan identitas pengirim, waktu, isi pesan, dan aksi tindak lanjut dalam satu blok yang mudah dibaca.
    </p>
  </article>

{:else if slug === "message-scroller"}
  <div class="grid max-w-md gap-3">
    <div bind:this={scrollerEl} class="max-h-48 space-y-2.5 overflow-y-auto {p.card} p-4">
      {#each messages as msg (msg.id)}
        <div
          class="w-fit max-w-[85%] rounded-lg px-3.5 py-2.5 text-sm {msg.sender === 'pengguna'
            ? 'ml-auto bg-brand-strong text-brand-strong-foreground'
            : 'bg-muted text-foreground'}"
        >
          {msg.text}
        </div>
      {/each}
    </div>
    <button type="button" class="{p.btnPrimary} inline-flex w-fit items-center gap-2" onclick={addMessage}>
      <Icon name="send" size={16} />
      <span>Tambah pesan</span>
    </button>
  </div>

{:else if slug === "trace"}
  <ol class="grid max-w-lg gap-3 {p.card} p-5">
    {#each [
      { step: "1. Muat token dasar", time: "12 ms", status: "Selesai" },
      { step: "2. Terapkan tema proyek", time: "4 ms", status: "Selesai" },
      { step: "3. Verifikasi kontras WCAG AA", time: "18 ms", status: "Lulus" },
    ] as item}
      <li class="flex items-center justify-between gap-3 border-b border-border pb-3 last:border-b-0 last:pb-0">
        <div class="flex items-center gap-2.5">
          <Icon name="check-circle" size={18} class="shrink-0 text-success-foreground" />
          <span class="text-sm font-medium text-foreground">{item.step}</span>
        </div>
        <div class="flex items-center gap-2">
          <span class="font-mono text-xs text-muted-foreground">{item.time}</span>
          <span class="{p.badge} bg-success-bg text-success-foreground">{item.status}</span>
        </div>
      </li>
    {/each}
  </ol>
{/if}
