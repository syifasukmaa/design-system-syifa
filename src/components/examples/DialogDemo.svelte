<script>
  let dialogEl;
  let feedback = $state("");

  function handleClose() {
    if (dialogEl?.returnValue === "delete") {
      feedback = "Proyek dihapus";
    }
  }
</script>

<div>
  <button
    class="min-h-11 rounded-md border border-border bg-card px-5 font-semibold text-foreground hover:bg-muted focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring"
    type="button"
    onclick={() => dialogEl.showModal()}
  >
    Buka dialog
  </button>
  <dialog
    bind:this={dialogEl}
    class="m-auto w-[min(32rem,calc(100%-2rem))] rounded-xl border border-border bg-card p-6 text-foreground shadow-lg"
    aria-labelledby="dialog-title"
    onclose={handleClose}
  >
    <h3 class="text-xl font-bold" id="dialog-title">Hapus proyek?</h3>
    <p class="mt-3 text-sm leading-7 text-muted-foreground">
      Data proyek yang dihapus tidak dapat dipulihkan.
    </p>
    <form class="mt-6 flex flex-wrap justify-end gap-3" method="dialog">
      <button
        class="min-h-11 rounded-md border border-border bg-card px-5 font-semibold text-foreground"
        value="cancel"
      >
        Batal
      </button>
      <button
        class="min-h-11 rounded-md bg-brand-strong px-5 font-semibold text-brand-strong-foreground"
        value="delete"
      >
        Hapus proyek
      </button>
    </form>
  </dialog>
  <p class="mt-3 text-sm text-muted-foreground" role="status" aria-live="polite">{feedback}</p>
</div>
