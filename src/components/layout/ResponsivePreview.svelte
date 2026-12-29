<script>
  import { onMount } from 'svelte';

  let { slug, title, preset, project, isDark, onNavigate } = $props();
  const devices = [
    { id: 'laptop', label: 'Laptop', width: 1280, height: 720, path: 'M4 3h16v12H4zM2 19l2-4h16l2 4H2z' },
    { id: 'tablet', label: 'Tablet', width: 768, height: 900, path: 'M4 3h16v18H4zM11 18h2' },
    { id: 'phone', label: 'HP', width: 390, height: 844, path: 'M7 2h10v20H7zM10 5h4M11 19h2' },
  ];
  let active = $state('laptop');
  let wrapper;
  let frame = $state();
  let availableWidth = $state(0);
  let contentHeight = $state(360);
  let ready = $state(false);
  let failed = $state(false);
  let reloadCount = $state(0);
  let device = $derived(devices.find((item) => item.id === active));
  let scale = $derived(availableWidth ? Math.min(1, availableWidth / device.width) : 1);
  let frameHeight = $derived(Math.min(device.height, Math.max(360, contentHeight)));
  let frameUrl = $derived(`/preview.html?component=${encodeURIComponent(slug)}&reload=${reloadCount}`);
  let panelId = $derived(`responsive-${slug}-panel`);

  function sendConfig() {
    frame?.contentWindow?.postMessage({ type: 'syifa-preview-config', preset, project, mode: isDark ? 'dark' : 'light' }, window.location.origin);
  }

  $effect(() => {
    sendConfig();
  });

  $effect(() => {
    frameUrl;
    ready = false;
    failed = false;
    contentHeight = 360;
    const timeout = setTimeout(() => { if (!ready) failed = true; }, 15000);
    return () => clearTimeout(timeout);
  });

  onMount(() => {
    active = window.innerWidth < 640 ? 'phone' : window.innerWidth < 1024 ? 'tablet' : 'laptop';
    const observer = new ResizeObserver(() => { availableWidth = wrapper.clientWidth; });
    observer.observe(wrapper);
    function receive(event) {
      if (event.origin !== window.location.origin || event.source !== frame?.contentWindow) return;
      const data = event.data;
      if (data?.type === 'syifa-preview-ready') {
        ready = true;
        failed = false;
        sendConfig();
      } else if (data?.type === 'syifa-preview-size' && Number.isFinite(data.height)) {
        contentHeight = Math.max(0, Math.min(data.height, 20000));
      } else if (data?.type === 'syifa-preview-navigate' && typeof data.href === 'string') {
        const target = new URL(data.href, window.location.href);
        if (target.origin === window.location.origin) onNavigate?.(data.href);
      }
    }
    window.addEventListener('message', receive);
    return () => {
      observer.disconnect();
      window.removeEventListener('message', receive);
    };
  });

  function handleKeys(event, index) {
    let next;
    if (event.key === 'ArrowRight') next = (index + 1) % devices.length;
    else if (event.key === 'ArrowLeft') next = (index + devices.length - 1) % devices.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = devices.length - 1;
    else return;
    event.preventDefault();
    active = devices[next].id;
    event.currentTarget.parentElement.querySelectorAll('[role="tab"]')[next].focus();
  }
</script>

<div class="mt-4 min-w-0 rounded-xl bg-muted p-4 sm:p-6">
  <div class="flex flex-wrap items-center justify-between gap-3">
    <div class="inline-flex flex-wrap gap-1 rounded-md bg-card p-1" role="tablist" aria-label="Ukuran pratinjau komponen">
      {#each devices as item, index}
        <button
          type="button"
          role="tab"
          id="preview-{slug}-{item.id}"
          aria-selected={active === item.id}
          aria-controls={panelId}
          tabindex={active === item.id ? 0 : -1}
          class="inline-flex min-h-11 items-center gap-2 rounded-md px-3 text-sm font-semibold transition-colors {active === item.id ? 'bg-brand-strong text-brand-strong-foreground' : 'text-muted-foreground hover:bg-muted hover:text-foreground'}"
          onclick={() => (active = item.id)}
          onkeydown={(event) => handleKeys(event, index)}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d={item.path} /></svg>
          <span>{item.label}</span>
        </button>
      {/each}
    </div>
    <p class="text-xs leading-6 text-muted-foreground" role="status">{device.width} px{scale < 1 ? ` · diperkecil ${Math.round(scale * 100)}% agar muat` : ' · ukuran asli'}</p>
  </div>

  <div class="mt-5 rounded-md" role="tabpanel" id={panelId} aria-labelledby="preview-{slug}-{active}" data-preview>
    {#if !ready && !failed}<p class="mb-3 text-sm text-muted-foreground" role="status">Memuat pratinjau {title}…</p>{/if}
    {#if failed}
      <div class="mb-4 rounded-md bg-card p-4">
        <p class="text-sm text-foreground" role="alert">Pratinjau belum dapat dimuat. Coba muat ulang.</p>
        <button type="button" class="mt-3 min-h-11 rounded-md bg-brand-strong px-4 text-sm font-semibold text-brand-strong-foreground" onclick={() => reloadCount++}>Muat ulang pratinjau</button>
      </div>
    {/if}
    <div class="relative w-full overflow-hidden" style:height="{Math.ceil(frameHeight * scale)}px" bind:this={wrapper}>
      <iframe
        bind:this={frame}
        src={frameUrl}
        title="Pratinjau {title} · {device.label} ({device.width} px)"
        width={device.width}
        height={frameHeight}
        class="absolute left-1/2 top-0 origin-top-left border-0 bg-muted"
        style:width="{device.width}px"
        style:height="{frameHeight}px"
        style:transform="translateX(-{device.width * scale / 2}px) scale({scale})"
        allow="clipboard-write"
        onload={sendConfig}
        onerror={() => (failed = true)}
        data-device-width={device.width}
      ></iframe>
    </div>
  </div>
</div>
