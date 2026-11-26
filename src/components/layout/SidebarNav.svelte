<script>
  import { componentLinks, projectLinks } from "../../lib/catalog.js";
  import { router } from "../../lib/router.svelte.js";

  let { active, onNavigate } = $props();
  let filter = $state("");

  let filteredComponents = $derived(
    componentLinks.filter((item) =>
      item.label.toLowerCase().includes(filter.trim().toLowerCase())
    )
  );

  function handleClick(href, event) {
    router.navigate(href, event);
    onNavigate?.();
  }
</script>

<nav aria-label="Daftar dokumentasi" class="grid gap-0.5">
  <p class="px-2.5 pb-1 text-xs font-bold uppercase tracking-widest text-muted-foreground">Dasar</p>
  <a
    class="block min-h-10 rounded-md px-2.5 py-2.5 text-sm font-medium no-underline {active === 'home'
      ? 'bg-accent text-accent-foreground'
      : 'text-muted-foreground hover:bg-muted hover:text-foreground'}"
    href="/"
    aria-current={active === "home" ? "page" : undefined}
    onclick={(e) => handleClick("/", e)}
  >
    Mulai
  </a>
  <a
    class="block min-h-10 rounded-md px-2.5 py-2.5 text-sm font-medium no-underline {active === 'icons'
      ? 'bg-accent text-accent-foreground'
      : 'text-muted-foreground hover:bg-muted hover:text-foreground'}"
    href="/icons"
    aria-current={active === "icons" ? "page" : undefined}
    onclick={(e) => handleClick("/icons", e)}
  >
    Ikon SVG
  </a>

  <p class="mt-4 px-2.5 pb-1 text-xs font-bold uppercase tracking-widest text-muted-foreground">Tema proyek</p>
  <a
    class="block min-h-10 rounded-md px-2.5 py-2.5 text-sm font-medium no-underline {active === 'projects'
      ? 'bg-accent text-accent-foreground'
      : 'text-muted-foreground hover:bg-muted hover:text-foreground'}"
    href="/projects"
    aria-current={active === "projects" ? "page" : undefined}
    onclick={(e) => handleClick("/projects", e)}
  >
    Semua proyek
  </a>
  {#each projectLinks as item}
    <a
      class="block min-h-10 rounded-md px-2.5 py-2.5 text-sm font-medium no-underline {active === item.slug
        ? 'bg-accent text-accent-foreground'
        : 'text-muted-foreground hover:bg-muted hover:text-foreground'}"
      href="/projects/{item.slug}"
      aria-current={active === item.slug ? "page" : undefined}
      onclick={(e) => handleClick(`/projects/${item.slug}`, e)}
    >
      {item.label}
    </a>
  {/each}

  <p class="mt-4 px-2.5 pb-1 text-xs font-bold uppercase tracking-widest text-muted-foreground">
    Komponen ({componentLinks.length})
  </p>
  <div class="px-1 pb-2">
    <input
      type="search"
      class="min-h-10 w-full rounded-md border border-border bg-card px-2.5 text-xs text-foreground placeholder:text-muted-foreground"
      placeholder="Cari komponen..."
      aria-label="Cari komponen"
      bind:value={filter}
    />
  </div>
  {#if filteredComponents.length === 0}
    <p class="px-2.5 py-2 text-xs text-muted-foreground">Komponen tidak ditemukan.</p>
  {:else}
    {#each filteredComponents as item}
      <a
        class="block min-h-9 rounded-md px-2.5 py-2 text-sm font-medium no-underline {active === item.slug
          ? 'bg-accent text-accent-foreground'
          : 'text-muted-foreground hover:bg-muted hover:text-foreground'}"
        href="/components/{item.slug}"
        aria-current={active === item.slug ? "page" : undefined}
        onclick={(e) => handleClick(`/components/${item.slug}`, e)}
      >
        {item.label}
      </a>
    {/each}
  {/if}
</nav>
