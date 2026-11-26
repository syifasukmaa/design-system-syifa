<script>
  let projectName = $state("");
  let projectType = $state("Website");
  let projectNote = $state("");
  let updates = $state(false);
  let feedback = $state("");

  function handleSubmit(event) {
    event.preventDefault();
    feedback = "Data contoh tersimpan";
  }
</script>

<form class="grid max-w-lg gap-5" onsubmit={handleSubmit}>
  <div class="grid gap-2">
    <label class="text-sm font-semibold text-foreground" for="project-name">Nama proyek</label>
    <input
      class="min-h-11 w-full rounded-md border border-border bg-card px-4 text-foreground placeholder:text-muted-foreground focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring"
      id="project-name"
      name="project-name"
      placeholder="Contoh: Website kantor"
      required
      aria-describedby="project-name-hint"
      bind:value={projectName}
    />
    <p class="text-sm text-muted-foreground" id="project-name-hint">
      Nama ini akan ditampilkan di daftar proyek.
    </p>
  </div>
  <div class="grid gap-2">
    <label class="text-sm font-semibold text-foreground" for="project-type">Jenis proyek</label>
    <select
      class="min-h-11 w-full rounded-md border border-border bg-card px-4 text-foreground focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring"
      id="project-type"
      name="project-type"
      bind:value={projectType}
    >
      <option>Website</option>
      <option>Dashboard</option>
      <option>Portofolio</option>
    </select>
  </div>
  <div class="grid gap-2">
    <label class="text-sm font-semibold text-foreground" for="project-note">Catatan</label>
    <textarea
      class="min-h-28 w-full rounded-md border border-border bg-card p-4 text-foreground placeholder:text-muted-foreground focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring"
      id="project-note"
      name="project-note"
      placeholder="Tuliskan tujuan proyek"
      bind:value={projectNote}
    ></textarea>
  </div>
  <label class="flex min-h-11 cursor-pointer items-center gap-3 text-sm text-foreground">
    <input
      class="h-5 w-5 shrink-0 accent-primary focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring"
      type="checkbox"
      name="updates"
      bind:checked={updates}
    />
    <span>Kirim pembaruan proyek lewat email</span>
  </label>
  <button
    class="min-h-11 w-full rounded-md bg-primary px-5 font-semibold text-primary-foreground hover:brightness-95 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring sm:w-fit"
    type="submit"
  >
    Simpan proyek
  </button>
  <p class="text-sm text-muted-foreground" role="status" aria-live="polite">{feedback}</p>
</form>
