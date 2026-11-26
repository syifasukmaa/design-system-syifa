<script>
  let visible = $state(false);
  let timer;

  function showToast() {
    visible = true;
    clearTimeout(timer);
    timer = setTimeout(() => {
      visible = false;
    }, 4000);
  }
</script>

<div class="grid gap-4">
  <button
    class="min-h-11 w-fit rounded-md border border-border bg-card px-5 font-semibold text-foreground hover:bg-muted focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring"
    type="button"
    onclick={showToast}
  >
    Tampilkan toast
  </button>
  {#if visible}
    <div
      class="fixed bottom-6 right-6 z-50 w-[min(22rem,calc(100%-3rem))] rounded-lg border border-border bg-brand-strong p-4 text-brand-strong-foreground shadow-lg"
      role="status"
      aria-live="polite"
    >
      <p class="font-semibold">Perubahan disimpan</p>
      <p class="mt-1 text-sm">Pengaturan proyek sudah diperbarui.</p>
    </div>
  {/if}
</div>
