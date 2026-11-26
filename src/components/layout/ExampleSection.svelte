<script>
  import CodeBlock from "./CodeBlock.svelte";

  let { title, description, component: DemoComponent, code } = $props();
</script>

<section class="mt-10 border-t border-border pt-8">
  <h2 class="text-2xl font-bold">{title}</h2>
  <p class="mt-3 max-w-2xl text-sm leading-7 text-muted-foreground">{description}</p>
  <div class="mt-6 min-w-0 rounded-xl border border-border bg-muted p-4 sm:p-8" data-preview>
    <DemoComponent />
  </div>
  <CodeBlock {code} label="Kode Svelte" />
</section>
