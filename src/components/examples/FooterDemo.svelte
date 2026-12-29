<script>
  let {
    brand = 'Syifa.',
    description = 'Komponen, warna, dan pola antarmuka untuk proyek Syifa.',
    owner = 'Syifa Sukma Ramadhani',
    links = [
      { label: 'Mulai', href: '/' },
      { label: 'Komponen', href: '/components/button' },
      { label: 'Tema proyek', href: '/projects' },
    ],
    topHref = '#isi',
    onNavigate,
  } = $props();

  const year = new Date().getFullYear();
</script>

<!-- Ganti identitas dan tautan sesuai proyek. topHref menunjuk ke ID awal konten. -->
<footer class="footer-surface bg-card font-sans text-foreground" aria-label="Footer {brand}" data-syifa-footer>
  <div class="footer-layout mx-auto max-w-[92rem] gap-x-10 gap-y-6 px-5 py-8">
    <div class="footer-brand min-w-0">
      <p class="text-2xl font-bold leading-tight text-brand">{brand}</p>
      <p class="mt-3 max-w-sm text-sm leading-7 text-muted-foreground">{description}</p>
    </div>

    <nav class="footer-links" aria-label="Navigasi footer">
      {#each links as link}
        <a
          class="inline-flex min-h-11 items-center rounded-md px-3 text-sm font-medium text-foreground no-underline transition-colors hover:bg-muted hover:text-brand"
          href={link.href}
          onclick={(event) => onNavigate?.(link.href, event)}
        >{link.label}</a>
      {/each}
    </nav>

    <a class="footer-back inline-flex min-h-11 w-fit items-center justify-center gap-3 rounded-md bg-muted px-4 text-sm font-semibold text-brand no-underline transition-colors hover:bg-accent" href={topHref}>
      <span>Kembali ke atas</span>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M12 19V5m-6 6 6-6 6 6" />
      </svg>
    </a>

    <p class="footer-credit min-w-0 text-xs leading-6 text-muted-foreground">© {year} {owner}.</p>
  </div>
</footer>

<style>
  /* Ikuti lebar wadah, termasuk saat footer diletakkan dalam pratinjau. */
  .footer-surface { container: syifa-footer / inline-size; }
  .footer-layout {
    display: grid;
    grid-template-areas: 'brand' 'links' 'back' 'credit';
    grid-template-columns: minmax(0, 1fr);
    padding-bottom: max(2rem, env(safe-area-inset-bottom));
    overflow-wrap: anywhere;
  }
  .footer-brand { grid-area: brand; }
  .footer-links { grid-area: links; display: grid; gap: 0.25rem; margin-inline: -0.75rem; }
  .footer-back { grid-area: back; }
  .footer-credit { grid-area: credit; }

  @container syifa-footer (min-width: 40rem) {
    .footer-layout {
      grid-template-areas: 'brand brand' 'links back' 'credit credit';
      grid-template-columns: minmax(0, 1fr) auto;
      padding-inline: 2rem;
      padding-block: 2.5rem;
      padding-bottom: max(2.5rem, env(safe-area-inset-bottom));
    }
    .footer-links { display: flex; flex-wrap: wrap; align-items: center; gap: 0.25rem; }
    .footer-back { align-self: start; justify-self: end; }
  }

  @container syifa-footer (min-width: 64rem) {
    .footer-layout {
      grid-template-areas: 'brand links back' 'credit credit credit';
      grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr) auto;
      align-items: start;
    }
    .footer-links { justify-content: center; margin-inline: 0; }
  }
</style>
