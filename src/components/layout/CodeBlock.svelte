<script>
  import { router } from "../../lib/router.svelte.js";

  let { code, label = "Kode Svelte" } = $props();
  let buttonText = $state("Salin kode");
  let resetTimer;

  async function copyCode() {
    const trimmed = code.trim();
    if (!trimmed) return;
    try {
      await navigator.clipboard.writeText(trimmed);
      buttonText = "Tersalin";
      router.announceCopy("Kode tersalin");
    } catch {
      buttonText = "Salin manual";
      router.announceCopy("Kode gagal disalin. Pilih teks kode lalu salin manual.");
    }
    clearTimeout(resetTimer);
    resetTimer = setTimeout(() => {
      buttonText = "Salin kode";
    }, 1800);
  }
</script>

<div class="mt-5 overflow-hidden rounded-lg border border-border bg-muted" data-code-block>
  <div class="flex flex-wrap items-center justify-between gap-3 border-b border-border px-4 py-2">
    <span class="text-xs font-semibold text-muted-foreground">{label}</span>
    <button
      class="min-h-11 rounded-md border border-border bg-card px-4 text-xs font-semibold text-foreground hover:bg-background"
      type="button"
      data-copy
      onclick={copyCode}
    >
      {buttonText}
    </button>
  </div>
  <pre class="max-h-80 overflow-auto p-5 text-xs leading-6"><code>{code.trim()}</code></pre>
</div>
