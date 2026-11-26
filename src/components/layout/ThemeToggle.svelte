<script>
  import { theme } from "../../lib/theme.svelte.js";
</script>

<button
  class="flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-border bg-card text-foreground hover:bg-muted"
  type="button"
  data-theme-toggle
  aria-label={theme.isDark ? "Aktifkan mode terang" : "Aktifkan mode gelap"}
  title="Ganti tema"
  onclick={() => theme.toggle()}
>
  {#if theme.isDark}
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      stroke-width="1.8"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <path d="M20.7 13A8.5 8.5 0 0 1 11 3.3 8.5 8.5 0 1 0 20.7 13Z" />
    </svg>
  {:else}
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      stroke-width="1.8"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <circle cx="12" cy="12" r="4" />
      <path
        d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"
      />
    </svg>
  {/if}
</button>
