<script>
  import ThemeToggle from "./ThemeToggle.svelte";
  import SidebarNav from "./SidebarNav.svelte";
  import FooterDemo from "../examples/FooterDemo.svelte";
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

<header class="docs-header sticky top-0 z-40 bg-card">
  <div class="mx-auto grid max-w-[92rem] grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-4 py-3 sm:px-6 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
    <a
      class="inline-flex min-h-11 w-fit items-center gap-2.5 text-lg font-bold text-brand no-underline"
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
      <span class="flex flex-wrap items-baseline gap-x-1.5">
        <span>Syifa<span class="text-brand">.</span></span>
        <span class="text-sm font-medium text-muted-foreground">Design System</span>
      </span>
    </a>
    <nav class="hidden items-center gap-1 lg:flex" aria-label="Navigasi utama">
      <a
        class="inline-flex min-h-11 items-center rounded-md px-4 text-sm font-medium no-underline hover:bg-muted {active === 'home' ? 'bg-accent text-accent-foreground' : 'text-muted-foreground'}"
        aria-current={active === 'home' ? 'page' : undefined}
        href="/"
        onclick={(e) => router.navigate("/", e)}
      >
        Mulai
      </a>
      <a
        class="inline-flex min-h-11 items-center rounded-md px-4 text-sm font-medium no-underline hover:bg-muted {!['home', 'projects', 'portofolio', 'qori-tilawah', 'reading-book-tracker'].includes(active) ? 'bg-accent text-accent-foreground' : 'text-muted-foreground'}"
        aria-current={!['home', 'projects', 'portofolio', 'qori-tilawah', 'reading-book-tracker'].includes(active) ? 'page' : undefined}
        href="/components/button"
        onclick={(e) => router.navigate("/components/button", e)}
      >
        Komponen
      </a>
      <a
        class="inline-flex min-h-11 items-center rounded-md px-4 text-sm font-medium no-underline hover:bg-muted {['projects', 'portofolio', 'qori-tilawah', 'reading-book-tracker'].includes(active) ? 'bg-accent text-accent-foreground' : 'text-muted-foreground'}"
        aria-current={['projects', 'portofolio', 'qori-tilawah', 'reading-book-tracker'].includes(active) ? 'page' : undefined}
        href="/projects"
        onclick={(e) => router.navigate("/projects", e)}
      >
        Tema proyek
      </a>
    </nav>
    <div class="justify-self-end"><ThemeToggle /></div>
  </div>
</header>

<div class="docs-body mx-auto max-w-[92rem] px-4 sm:px-6 lg:grid lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-12">
  <aside class="hidden py-8 pr-3 lg:block">
    <div class="sticky top-20 max-h-[calc(100vh-6rem)] overflow-y-auto">
      <SidebarNav {active} />
    </div>
  </aside>

  <details
    class="mt-4 rounded-lg bg-card p-3 lg:hidden"
    bind:open={mobileMenuOpen}
  >
    <summary class="min-h-11 cursor-pointer px-2 py-2 font-semibold">Menu dokumentasi</summary>
    <div class="pt-3">
      <SidebarNav {active} onNavigate={() => (mobileMenuOpen = false)} />
    </div>
  </details>

  <main class="min-w-0 pb-20 pt-8 lg:pt-12" id="isi">
    {@render children()}
  </main>
</div>

<FooterDemo description="Dokumentasi komponen Svelte, token warna, dan tema proyek Syifa." onNavigate={(href, event) => router.navigate(href, event)} />

<p class="sr-only" id="copy-status" role="status" aria-live="polite">{router.copyStatus}</p>
