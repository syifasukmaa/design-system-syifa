<script>
  let { eyebrow, title, summary } = $props();
</script>

<div class="max-w-3xl [overflow-wrap:anywhere]">
  <p class="text-sm font-semibold text-brand">{eyebrow}</p>
  <h1 class="mt-4 text-3xl font-bold leading-tight sm:text-5xl">{title}</h1>
  <p class="mt-5 text-base leading-8 text-muted-foreground">{summary}</p>
</div>
