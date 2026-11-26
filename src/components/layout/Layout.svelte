<script>
  import ThemeToggle from "./ThemeToggle.svelte";
  import SidebarNav from "./SidebarNav.svelte";
  import { router } from "../../lib/router.svelte.js";

  let { active, children } = $props();
  let mobileMenuOpen = $state(false);
</script>

<a
  class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-3 focus:text-primary-foreground"
  href="#isi"
>
  Lewati ke isi
</a>

<header class="sticky top-0 z-40 border-b border-border bg-card">
  <div class="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
    <a
      class="min-h-11 self-center text-lg font-bold text-brand no-underline"
      href="/"
      onclick={(e) => router.navigate("/", e)}
    >
      Syifa<span class="text-primary">.</span>
      <span class="text-sm font-medium text-muted-foreground">Design System</span>
    </a>
    <nav class="hidden items-center gap-2 md:flex" aria-label="Navigasi utama">
      <a
        class="min-h-11 rounded-md px-4 py-3 text-sm font-medium text-foreground no-underline hover:bg-muted"
        href="/"
        onclick={(e) => router.navigate("/", e)}
      >
        Mulai
      </a>
      <a
        class="min-h-11 rounded-md px-4 py-3 text-sm font-medium text-foreground no-underline hover:bg-muted"
        href="/components/button"
        onclick={(e) => router.navigate("/components/button", e)}
      >
        Komponen
      </a>
      <a
        class="min-h-11 rounded-md px-4 py-3 text-sm font-medium text-foreground no-underline hover:bg-muted"
        href="/projects"
        onclick={(e) => router.navigate("/projects", e)}
      >
        Tema proyek
      </a>
    </nav>
    <ThemeToggle />
  </div>
</header>

<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:grid lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-10">
  <aside class="hidden border-r border-border py-8 pr-5 lg:block">
    <div class="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto">
      <SidebarNav {active} />
    </div>
  </aside>

  <details
    class="mt-4 rounded-lg border border-border bg-card p-3 lg:hidden"
    bind:open={mobileMenuOpen}
  >
    <summary class="min-h-11 cursor-pointer px-3 py-2 font-semibold">Menu dokumentasi</summary>
    <div class="border-t border-border pt-4">
      <SidebarNav {active} onNavigate={() => (mobileMenuOpen = false)} />
    </div>
  </details>

  <main class="min-w-0 pb-20 pt-10" id="isi">
    {@render children()}
  </main>
</div>

<footer class="border-t border-border bg-card px-4 py-8 text-sm text-muted-foreground sm:px-6">
  <div class="mx-auto max-w-7xl">Syifa Design System · Dokumentasi komponen Svelte dan tema proyek</div>
</footer>

<p class="sr-only" id="copy-status" role="status" aria-live="polite">{router.copyStatus}</p>
