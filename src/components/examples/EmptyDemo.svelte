<script>
  let feedback = $state("");
</script>

<section
  class="rounded-xl border border-border bg-card p-6 text-center text-foreground sm:p-10"
  aria-labelledby="empty-title"
>
  <div
    class="mx-auto flex h-12 w-12 items-center justify-center rounded-lg bg-accent text-xl font-bold text-accent-foreground"
    aria-hidden="true"
  >
    +
  </div>
  <h3 class="mt-5 text-xl font-bold" id="empty-title">Belum ada proyek</h3>
  <p class="mx-auto mt-2 max-w-md text-sm leading-7 text-muted-foreground">
    Buat proyek pertama agar daftar dan pengaturannya muncul di sini.
  </p>
  <button
    class="mt-6 inline-flex min-h-11 items-center justify-center rounded-md bg-primary px-5 font-semibold text-primary-foreground hover:brightness-95 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring"
    type="button"
    onclick={() => (feedback = "Buka formulir proyek baru")}
  >
    Buat proyek
  </button>
  <p class="mt-3 text-sm text-muted-foreground" role="status" aria-live="polite">{feedback}</p>
</section>
