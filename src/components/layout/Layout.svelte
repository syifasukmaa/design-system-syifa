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
  <div class="mx-auto flex max-w-[92rem] items-center justify-between gap-4 px-3 py-3 sm:px-5">
    <a
      class="inline-flex min-h-11 items-center gap-2.5 text-lg font-bold text-brand no-underline"
      href="/"
      onclick={(e) => router.navigate("/", e)}
    >
      <img
        src="/assets/logo_syifa.png"
        alt="Logo Syifa"
        class="h-8 w-8 shrink-0 rounded-md object-contain"
        width="32"
        height="32"
      />
      <span>
        Syifa<span class="text-primary">.</span>
        <span class="text-sm font-medium text-muted-foreground">Design System</span>
      </span>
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

<div class="mx-auto max-w-[92rem] px-3 sm:px-5 lg:grid lg:grid-cols-[14.5rem_minmax(0,1fr)] lg:gap-8">
  <aside class="hidden border-r border-border py-6 pr-3 lg:block">
    <div class="sticky top-20 max-h-[calc(100vh-6rem)] overflow-y-auto">
      <SidebarNav {active} />
    </div>
  </aside>

  <details
    class="mt-4 rounded-lg border border-border bg-card p-3 lg:hidden"
    bind:open={mobileMenuOpen}
  >
    <summary class="min-h-11 cursor-pointer px-2 py-2 font-semibold">Menu dokumentasi</summary>
    <div class="border-t border-border pt-3">
      <SidebarNav {active} onNavigate={() => (mobileMenuOpen = false)} />
    </div>
  </details>

  <main class="min-w-0 pb-20 pt-8" id="isi">
    {@render children()}
  </main>
</div>

<footer class="border-t border-border bg-card px-3 py-8 text-sm text-muted-foreground sm:px-5">
  <div class="mx-auto max-w-[92rem]">Syifa Design System · Dokumentasi komponen Svelte dan tema proyek</div>
</footer>

<p class="sr-only" id="copy-status" role="status" aria-live="polite">{router.copyStatus}</p>
