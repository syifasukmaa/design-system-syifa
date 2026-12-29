<script>
  let enabled = $state(true);
</script>

<div class="grid max-w-md gap-3 font-sans">
  <div class="flex items-center justify-between gap-5 rounded-lg bg-card p-5">
    <div>
      <p id="reading-reminder-label" class="text-sm font-semibold text-foreground">Pengingat membaca</p>
      <p id="reading-reminder-hint" class="mt-1 text-sm leading-6 text-muted-foreground">Contoh pengaturan pengingat harian.</p>
    </div>
    <button
      type="button"
      role="switch"
      aria-checked={enabled}
      aria-labelledby="reading-reminder-label"
      aria-describedby="reading-reminder-hint"
      class="group flex min-h-11 min-w-16 shrink-0 items-center rounded-xl focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-ring"
      onclick={() => (enabled = !enabled)}
    >
      <span class="relative block h-9 w-16 rounded-full transition-colors duration-200 group-hover:brightness-95 {enabled ? 'bg-primary' : 'bg-border'}">
        <span class="absolute left-0.5 top-0.5 h-8 w-8 rounded-full bg-primary-foreground shadow-sm transition-transform duration-200 group-active:scale-95 {enabled ? 'translate-x-7' : 'translate-x-0'}"></span>
      </span>
    </button>
  </div>
  <p class="text-sm text-muted-foreground" role="status" aria-live="polite">
    Pengingat membaca {enabled ? 'aktif' : 'nonaktif'} pada contoh ini.
  </p>
</div>
