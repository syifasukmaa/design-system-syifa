<script>
  import { onMount } from 'svelte';
  import Icon from '../ui/Icon.svelte';

  let { label, children } = $props();
  const id = $props.id();
  let trigger;
  let popup;
  let open = $state(false);
  let hovered = false;
  let focused = false;
  let hideTimer;
  let left = $state(16);
  let top = $state(16);

  function position() {
    if (!popup?.matches(':popover-open')) return;
    const rect = trigger.getBoundingClientRect();
    left = Math.max(16, Math.min(rect.left, window.innerWidth - popup.offsetWidth - 16));
    top = rect.bottom + 8;
    if (top + popup.offsetHeight > window.innerHeight - 16) top = Math.max(16, rect.top - popup.offsetHeight - 8);
  }

  function show() {
    clearTimeout(hideTimer);
    if (!popup.matches(':popover-open')) popup.showPopover();
    position();
  }

  function enter(event) {
    if (event.pointerType !== 'mouse') return;
    hovered = true;
    show();
  }

  function leave(event) {
    if (event.pointerType !== 'mouse') return;
    hovered = false;
    scheduleHide();
  }

  function scheduleHide() {
    clearTimeout(hideTimer);
    hideTimer = setTimeout(() => {
      if (!hovered && !focused && popup.matches(':popover-open')) popup.hidePopover();
    }, 160);
  }

  onMount(() => {
    window.addEventListener('resize', position);
    window.addEventListener('scroll', position, true);
    return () => {
      clearTimeout(hideTimer);
      window.removeEventListener('resize', position);
      window.removeEventListener('scroll', position, true);
    };
  });
</script>

<button
  bind:this={trigger}
  type="button"
  popovertarget={id}
  aria-label={label}
  aria-describedby={id}
  aria-expanded={open}
  class="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-brand"
  onpointerenter={enter}
  onpointerleave={leave}
  onfocus={() => {
    focused = trigger.matches(':focus-visible');
    if (focused) show();
  }}
  onblur={() => { focused = false; scheduleHide(); }}
>
  <Icon name="info" size={18} />
</button>

<div
  bind:this={popup}
  id={id}
  popover="auto"
  role="tooltip"
  class="m-0 max-h-[calc(100dvh-2rem)] w-80 max-w-[calc(100vw-2rem)] overflow-y-auto rounded-md border border-border/30 bg-card p-4 text-sm leading-6 text-foreground shadow-md"
  style="position: fixed; inset: auto; left: {left}px; top: {top}px;"
  onpointerenter={enter}
  onpointerleave={leave}
  ontoggle={(event) => {
    open = event.newState === 'open';
    if (open) position();
  }}
>
  {@render children()}
</div>
