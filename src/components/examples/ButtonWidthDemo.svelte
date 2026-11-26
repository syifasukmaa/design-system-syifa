<script>
  let feedback = $state("Pilih lebar sesuai konteks, bukan sebagai dekorasi.");
</script>

<div class="grid gap-4">
  <button
    class="min-h-11 w-full rounded-md bg-brand-strong px-5 font-semibold text-brand-strong-foreground hover:brightness-110 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring"
    type="button"
    onclick={() => (feedback = "Tombol lebar penuh dipilih")}
  >
    Lebar penuh
  </button>
  <button
    class="min-h-11 w-fit rounded-md border border-border bg-card px-5 font-semibold text-foreground hover:bg-muted focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring"
    type="button"
    onclick={() => (feedback = "Tombol mengikuti isi dipilih")}
  >
    Mengikuti isi
  </button>
  <p class="text-sm text-muted-foreground" role="status" aria-live="polite">
    {feedback}
  </p>
</div>
