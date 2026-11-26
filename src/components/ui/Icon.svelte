<script>
  import { ICON_MAP } from "../../lib/icons.js";

  let { name, size = 20, strokeWidth = 1.8, class: className = "" } = $props();
  let icon = $derived(ICON_MAP[name]);
</script>

{#if icon}
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    width={size}
    height={size}
    fill="none"
    stroke="currentColor"
    stroke-width={strokeWidth}
    stroke-linecap="round"
    stroke-linejoin="round"
    class={className}
  >
    {@html icon.paths.join("")}
  </svg>
{/if}
