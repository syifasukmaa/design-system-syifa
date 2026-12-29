<script>
  let email = $state(true);
  let reminder = $state(false);
</script>

<fieldset class="grid gap-2 font-sans">
  <legend class="mb-3 text-sm font-semibold text-foreground">Preferensi pembaruan</legend>
  {#each [
    { id: 'email', label: 'Kirim ringkasan lewat email' },
    { id: 'reminder', label: 'Tampilkan pengingat membaca' },
  ] as option}
    <label class="group flex min-h-11 w-fit cursor-pointer items-center gap-3 rounded-md py-2 pr-3 text-sm text-foreground">
      <span class="relative flex h-8 w-8 shrink-0 items-center justify-center">
        <input
          type="checkbox"
          class="peer h-8 w-8 appearance-none rounded-[0.5rem] border-2 border-border bg-card transition-colors checked:border-primary checked:bg-primary hover:border-brand focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-ring"
          checked={option.id === 'email' ? email : reminder}
          onchange={(event) => {
            if (option.id === 'email') email = event.currentTarget.checked;
            else reminder = event.currentTarget.checked;
          }}
        />
        <svg class="pointer-events-none absolute h-6 w-6 text-primary-foreground opacity-0 transition-opacity peer-checked:opacity-100" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="m5 12 4 4L19 6" />
        </svg>
      </span>
      <span class="group-hover:underline group-hover:underline-offset-4">{option.label}</span>
    </label>
  {/each}
  <p class="mt-2 text-sm text-muted-foreground" role="status" aria-live="polite">
    Aktif: {[email && 'Email', reminder && 'Pengingat'].filter(Boolean).join(', ') || 'Tidak ada'}.
  </p>
</fieldset>
