<script>
  let feedback = $state("Tekan tombol untuk melihat umpan balik.");
</script>

<div class="grid gap-4 sm:grid-cols-2">
  <button
    class="min-h-11 rounded-md bg-primary px-5 font-semibold text-primary-foreground hover:brightness-95 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring"
    type="button"
    onclick={() => (feedback = "Perubahan disimpan")}
  >
    Simpan perubahan
  </button>
  <button
    class="min-h-11 rounded-md border border-border bg-card px-5 font-semibold text-foreground hover:bg-muted focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring"
    type="button"
    onclick={() => (feedback = "Perubahan dibatalkan")}
  >
    Batal
  </button>
  <button
    class="min-h-11 rounded-md bg-brand-strong px-5 font-semibold text-brand-strong-foreground hover:brightness-110 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring sm:col-span-2"
    type="button"
    onclick={() => (feedback = "Contoh aksi sekunder dipilih")}
  >
    Lihat rincian
  </button>
  <p class="text-sm text-muted-foreground sm:col-span-2" role="status" aria-live="polite">
    {feedback}
  </p>
</div>
