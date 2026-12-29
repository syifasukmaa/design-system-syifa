<script>
  let active = $state('projects');
  const items = [
    { id: 'home', label: 'Beranda', path: 'm3 10 9-8 9 8M5 9v12h5v-7h4v7h5V9' },
    { id: 'resume', label: 'Resume', path: 'M9 6V4h6v2M3 10h18M4 6h16v14H4zM10 10v3h4v-3' },
    { id: 'projects', label: 'Proyek', path: 'M3 7V4h7l3 3h8v13H3zM3 10h18' },
    { id: 'certificates', label: 'Sertifikat', path: 'M12 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12Zm-3-1-3 8 6-3 6 3-3-8M12 6a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z' },
    { id: 'contact', label: 'Kontak', path: 'M3 5h18v14H3zM3 6l9 7 9-7' },
  ];
  let selected = $derived(items.find((item) => item.id === active));
</script>

<div class="grid gap-8 font-sans">
  <div class="rounded-lg bg-card p-5 sm:p-8" role="region" aria-label="Bagian landing aktif" aria-live="polite">
    <p class="text-sm text-muted-foreground">Pratinjau navigasi portofolio</p>
    <h3 class="mt-2 text-2xl font-semibold text-foreground">{selected.label}</h3>
    <p class="mt-2 text-sm leading-6 text-muted-foreground">Bagian {selected.label.toLowerCase()} dipilih. Isi bagian ini dengan konten proyek Anda.</p>
  </div>

  <!-- Letakkan navigasi ini di bawah konten landing. Posisi tidak fixed agar tidak menutupi isi. -->
  <nav class="relative isolate mt-4 grid grid-cols-5 items-end rounded-xl bg-card px-1 pb-2 pt-3 shadow-sm sm:px-4" aria-label="Navigasi landing portofolio">
    <span class="pointer-events-none absolute -top-5 left-1/2 -z-10 h-16 w-24 -translate-x-1/2 rounded-t-full bg-card" aria-hidden="true"></span>
    {#each items as item}
      <button
        type="button"
        aria-current={active === item.id ? 'page' : undefined}
        class="group relative flex min-h-16 min-w-0 flex-col items-center justify-end gap-2 rounded-md px-0.5 pb-2 pt-1 text-[0.65rem] font-medium transition-colors hover:bg-muted sm:text-sm {active === item.id ? 'text-brand' : 'text-muted-foreground'}"
        onclick={() => (active = item.id)}
      >
        <span class="flex shrink-0 items-center justify-center transition-transform duration-200 group-hover:-translate-y-0.5 {item.id === 'projects' ? '-mt-9 mb-0.5 h-14 w-14 rounded-xl bg-brand-strong text-brand-strong-foreground shadow-md sm:h-16 sm:w-16' : 'h-8 w-8'}">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d={item.path} /></svg>
        </span>
        <span>{item.label}</span>
        <span class="h-1 w-4 rounded-sm {active === item.id ? 'bg-brand' : 'bg-transparent'}" aria-hidden="true"></span>
      </button>
    {/each}
  </nav>
</div>
