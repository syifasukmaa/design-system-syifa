<script>
  import { onMount } from 'svelte';
  import { componentPages } from '../lib/catalog.js';
  import { PROJECT_THEMES, theme } from '../lib/theme.svelte.js';
  import { STYLE_PRESETS } from '../lib/variants.js';

  const slug = new URLSearchParams(window.location.search).get('component');
  const page = Object.hasOwn(componentPages, slug) ? componentPages[slug] : null;
  let preset = $state(theme.preset);
  let project = $state(theme.project);
  let mode = $state(theme.isDark ? 'dark' : 'light');
  let stage;

  $effect(() => { document.documentElement.dataset.theme = mode; });

  onMount(() => {
    function post(data) { window.parent.postMessage(data, window.location.origin); }
    function measure() { post({ type: 'syifa-preview-size', height: Math.ceil(stage.getBoundingClientRect().height) }); }
    function configure(event) {
      if (event.source !== window.parent || event.origin !== window.location.origin || event.data?.type !== 'syifa-preview-config') return;
      const data = event.data;
      if (STYLE_PRESETS.some((item) => item.id === data.preset)) preset = data.preset;
      if (PROJECT_THEMES.some((item) => item.id === data.project)) project = data.project;
      if (data.mode === 'light' || data.mode === 'dark') mode = data.mode;
    }
    function navigate(event) {
      if (window.parent === window) return;
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target.closest?.('a[href]');
      if (!link || link.hasAttribute('download') || link.target === '_blank') return;
      const target = new URL(link.href, window.location.href);
      if (target.origin !== window.location.origin) return;
      event.preventDefault();
      const href = link.getAttribute('href');
      post({ type: 'syifa-preview-navigate', href: href.startsWith('#') ? href : target.pathname + target.search + target.hash });
    }
    const observer = new ResizeObserver(measure);
    observer.observe(stage);
    window.addEventListener('message', configure);
    stage.addEventListener('click', navigate);
    post({ type: 'syifa-preview-ready' });
    measure();
    return () => {
      observer.disconnect();
      window.removeEventListener('message', configure);
      stage.removeEventListener('click', navigate);
    };
  });
</script>

<svelte:head>
  <title>Pratinjau {page?.title ?? 'komponen'} | Syifa Design System</title>
  {#if project !== 'syifa'}<link rel="stylesheet" href="/themes/{project}.css" />{/if}
</svelte:head>

<main id="isi" bind:this={stage} class={slug === 'footer' ? 'min-w-0' : 'min-w-0 p-4 sm:p-6'} data-component-preview={slug}>
  {#if page}
    <page.DemoGroup {slug} {preset} />
  {:else}
    <p class="rounded-md bg-card p-4 text-sm text-foreground" role="alert">Komponen tidak ditemukan. Pilih komponen dari dokumentasi Syifa.</p>
  {/if}
</main>
