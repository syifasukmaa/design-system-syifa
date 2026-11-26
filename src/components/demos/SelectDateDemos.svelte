<script>
  import Icon from "../ui/Icon.svelte";
  import { getPreset } from "../../lib/variants.js";

  let { slug, preset = "shadcn" } = $props();
  let p = $derived(getPreset(preset));

  // Select
  let selectOpen = $state(false);
  let selectedTheme = $state("Kantor (Super Backoffice)");
  const themeOptions = ["Syifa (Dasar)", "Portofolio (Astro)", "Kantor (Super Backoffice)", "Qori Tilawah"];

  // Native select
  let nativeRole = $state("Frontend");

  // Combobox
  let comboQuery = $state("");
  let comboSelected = $state("Svelte 5");
  let comboOpen = $state(false);
  const frameworks = ["Svelte 5", "Astro", "React", "Vue", "Nuxt", "Tailwind CSS v4"];
  let filteredFrameworks = $derived(
    frameworks.filter((f) => f.toLowerCase().includes(comboQuery.toLowerCase()))
  );

  // Command
  let cmdQuery = $state("");
  let cmdResult = $state("Ketik kata kunci untuk menyaring perintah.");
  const commands = [
    { group: "Navigasi", label: "Buka komponen Button", shortcut: "G B" },
    { group: "Navigasi", label: "Buka halaman Ikon", shortcut: "G I" },
    { group: "Tema", label: "Pakai tema Kantor", shortcut: "T K" },
    { group: "Tema", label: "Pakai tema Qori Tilawah", shortcut: "T Q" },
  ];
  let filteredCommands = $derived(
    commands.filter((c) => c.label.toLowerCase().includes(cmdQuery.toLowerCase()))
  );

  // Calendar & Date Picker
  let selectedDay = $state(18);
  let pickerOpen = $state(false);
  const days = Array.from({ length: 30 }, (_, i) => i + 1);

  // Questionnaire
  let step = $state(0);
  let answers = $state({ project: "Dashboard Kantor", preset: "Ant Design" });
  const questions = [
    { key: "project", title: "Jenis proyek yang sedang dibangun?", options: ["Portofolio Pribadi", "Dashboard Kantor", "Landing Page Layanan"] },
    { key: "preset", title: "Gaya komponen yang diinginkan?", options: ["Shadcn", "Ant Design", "PrimeVue", "Nuxt UI"] },
  ];
</script>

{#if slug === "select"}
  <div class="relative max-w-xs">
    <button
      type="button"
      class="flex w-full items-center justify-between gap-2 {p.input}"
      aria-expanded={selectOpen}
      onclick={() => (selectOpen = !selectOpen)}
    >
      <span class="truncate">{selectedTheme}</span>
      <Icon name="chevron-down" size={16} />
    </button>
    {#if selectOpen}
      <ul class="mt-2 grid gap-1 {p.panel} p-1.5 shadow-lg" role="listbox">
        {#each themeOptions as opt}
          <li>
            <button
              type="button"
              class="flex min-h-11 w-full items-center justify-between rounded-md px-3 text-left text-sm {selectedTheme === opt
                ? 'bg-accent text-accent-foreground font-semibold'
                : 'text-foreground hover:bg-muted'}"
              onclick={() => {
                selectedTheme = opt;
                selectOpen = false;
              }}
            >
              <span>{opt}</span>
              {#if selectedTheme === opt}
                <Icon name="check" size={16} />
              {/if}
            </button>
          </li>
        {/each}
      </ul>
    {/if}
  </div>

{:else if slug === "native-select"}
  <div class="grid max-w-xs gap-2">
    <label class="text-sm font-semibold text-foreground" for="demo-native-select">Peran tim</label>
    <select id="demo-native-select" class={p.input} bind:value={nativeRole}>
      <option>Frontend</option>
      <option>Backend</option>
      <option>UI Designer</option>
      <option>Product Manager</option>
    </select>
    <p class="text-xs text-muted-foreground">Pilihan aktif: {nativeRole}</p>
  </div>

{:else if slug === "combobox"}
  <div class="grid max-w-xs gap-2">
    <label class="text-sm font-semibold text-foreground" for="demo-combo">Cari teknologi</label>
    <input
      id="demo-combo"
      class={p.input}
      placeholder="Ketik nama framework..."
      bind:value={comboQuery}
      onfocus={() => (comboOpen = true)}
    />
    {#if comboOpen}
      <div class="grid gap-1 {p.panel} p-1.5 shadow-sm">
        {#if filteredFrameworks.length === 0}
          <p class="px-3 py-2 text-xs text-muted-foreground">Tidak ditemukan.</p>
        {:else}
          {#each filteredFrameworks as item}
            <button
              type="button"
              class="flex min-h-11 items-center justify-between rounded-md px-3 text-left text-sm {comboSelected === item
                ? 'bg-accent text-accent-foreground font-semibold'
                : 'text-foreground hover:bg-muted'}"
              onclick={() => {
                comboSelected = item;
                comboQuery = item;
                comboOpen = false;
              }}
            >
              <span>{item}</span>
              {#if comboSelected === item}<Icon name="check" size={16} />{/if}
            </button>
          {/each}
        {/if}
      </div>
    {/if}
    <p class="text-xs text-muted-foreground">Terpilih: {comboSelected}</p>
  </div>

{:else if slug === "command"}
  <div class="max-w-md overflow-hidden {p.panel}">
    <div class="flex items-center gap-2 border-b border-border px-3.5">
      <Icon name="search" size={16} class="text-muted-foreground" />
      <input
        class="min-h-11 w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
        placeholder="Cari perintah atau halaman..."
        bind:value={cmdQuery}
      />
    </div>
    <div class="grid gap-1 p-2">
      {#each filteredCommands as item}
        <button
          type="button"
          class="flex min-h-11 items-center justify-between rounded-md px-3 text-left text-sm text-foreground hover:bg-muted"
          onclick={() => (cmdResult = `Menjalankan: ${item.label}`)}
        >
          <span>{item.label}</span>
          <kbd class="rounded border border-border bg-muted px-2 py-0.5 font-mono text-xs text-muted-foreground">{item.shortcut}</kbd>
        </button>
      {/each}
    </div>
    <p class="border-t border-border bg-muted px-3.5 py-2 text-xs text-muted-foreground" role="status" aria-live="polite">
      {cmdResult}
    </p>
  </div>

{:else if slug === "calendar"}
  <div class="max-w-xs {p.panel} p-4">
    <div class="mb-3 flex items-center justify-between">
      <span class="text-sm font-bold text-foreground">November 2026</span>
      <span class="text-xs text-muted-foreground">Tgl {selectedDay}</span>
    </div>
    <div class="grid grid-cols-7 gap-1 text-center text-xs font-semibold text-muted-foreground">
      {#each ["Sn", "Sl", "Rb", "Km", "Jm", "Sb", "Mg"] as d}
        <span class="py-1">{d}</span>
      {/each}
    </div>
    <div class="mt-1 grid grid-cols-7 gap-1">
      {#each days as day}
        <button
          type="button"
          class="h-9 rounded-md text-xs font-medium tabular-nums {selectedDay === day
            ? 'bg-primary font-bold text-primary-foreground'
            : 'text-foreground hover:bg-muted'}"
          onclick={() => (selectedDay = day)}
        >
          {day}
        </button>
      {/each}
    </div>
  </div>

{:else if slug === "date-picker"}
  <div class="grid max-w-xs gap-2">
    <button
      type="button"
      class="flex items-center justify-between gap-2 {p.input}"
      onclick={() => (pickerOpen = !pickerOpen)}
    >
      <span class="inline-flex items-center gap-2">
        <Icon name="calendar" size={16} />
        <span>{selectedDay} November 2026</span>
      </span>
      <Icon name="chevron-down" size={16} />
    </button>
    {#if pickerOpen}
      <div class="{p.panel} p-3 shadow-lg">
        <div class="grid grid-cols-7 gap-1">
          {#each days as day}
            <button
              type="button"
              class="h-9 rounded-md text-xs font-medium tabular-nums {selectedDay === day
                ? 'bg-primary font-bold text-primary-foreground'
                : 'text-foreground hover:bg-muted'}"
              onclick={() => {
                selectedDay = day;
                pickerOpen = false;
              }}
            >
              {day}
            </button>
          {/each}
        </div>
      </div>
    {/if}
  </div>

{:else if slug === "questionnaire"}
  <div class="max-w-lg {p.panel} p-5">
    <div class="flex items-center justify-between text-xs font-semibold text-brand">
      <span>Langkah {step + 1} dari {questions.length}</span>
      <span>{Math.round(((step + 1) / questions.length) * 100)}%</span>
    </div>
    <h3 class="mt-2 text-lg font-bold text-foreground">{questions[step].title}</h3>
    <div class="mt-4 grid gap-2">
      {#each questions[step].options as opt}
        <button
          type="button"
          class="flex min-h-11 items-center justify-between px-4 text-left text-sm font-medium {p.control} {answers[questions[step].key] === opt
            ? 'bg-accent text-accent-foreground font-semibold'
            : 'bg-card text-foreground hover:bg-muted'}"
          onclick={() => (answers[questions[step].key] = opt)}
        >
          <span>{opt}</span>
          {#if answers[questions[step].key] === opt}<Icon name="check" size={16} />{/if}
        </button>
      {/each}
    </div>
    <div class="mt-5 flex items-center justify-between gap-3">
      <button
        type="button"
        class={p.btnOutline}
        disabled={step === 0}
        onclick={() => (step = Math.max(0, step - 1))}
      >
        Kembali
      </button>
      {#if step < questions.length - 1}
        <button type="button" class={p.btnPrimary} onclick={() => (step += 1)}>Lanjut</button>
      {:else}
        <span class="text-xs font-semibold text-success-foreground">
          Rekomendasi: {answers.project} · {answers.preset}
        </span>
      {/if}
    </div>
  </div>
{/if}
