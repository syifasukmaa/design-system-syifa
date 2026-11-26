<script>
  import Icon from "../ui/Icon.svelte";
  import { router } from "../../lib/router.svelte.js";

  let { code, label = "Kode Svelte" } = $props();
  let stateMode = $state("idle");
  let resetTimer;

  async function copyCode() {
    const trimmed = code.trim();
    if (!trimmed) return;
    try {
      await navigator.clipboard.writeText(trimmed);
      stateMode = "copied";
      router.announceCopy("Kode tersalin");
    } catch {
      stateMode = "manual";
      router.announceCopy("Kode gagal disalin. Pilih teks kode lalu salin manual.");
    }
    clearTimeout(resetTimer);
    resetTimer = setTimeout(() => {
      stateMode = "idle";
    }, 1800);
  }
</script>

<div class="mt-5 overflow-hidden rounded-lg border border-border bg-muted" data-code-block>
  <div class="flex flex-wrap items-center justify-between gap-3 border-b border-border px-4 py-2">
    <span class="text-xs font-semibold text-muted-foreground">{label}</span>
    <button
      class="inline-flex min-h-11 items-center gap-2 rounded-md px-4 text-xs font-semibold transition-all active:scale-95 {stateMode === 'copied'
        ? 'border border-border bg-success-bg text-success-foreground'
        : 'bg-primary text-primary-foreground shadow-xs hover:brightness-95'}"
      type="button"
      data-copy
      onclick={copyCode}
    >
      <Icon name={stateMode === "copied" ? "check" : "copy"} size={15} />
      <span>{stateMode === "copied" ? "Tersalin" : stateMode === "manual" ? "Salin manual" : "Salin kode"}</span>
    </button>
  </div>
  <pre class="max-h-80 overflow-auto p-5 text-xs leading-6"><code>{code.trim()}</code></pre>
</div>
