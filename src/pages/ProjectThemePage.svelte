<script>
  import PageHeading from "../components/layout/PageHeading.svelte";
  import CodeBlock from "../components/layout/CodeBlock.svelte";
  import { portofolioCss, kantorCss, qoriCss } from "../lib/catalog.js";
  import { theme } from "../lib/theme.svelte.js";
  import { router } from "../lib/router.svelte.js";

  let { projectId } = $props();

  const META = {
    portofolio: {
      title: "Portofolio (Astro)",
      source: "web-portofolio-astro",
      summary:
        "Mengambil palet BlueGrey dan Ocean Blue serta tipografi DM Sans, Poppins, dan JetBrains Mono dari situs portofolio Astro Anda.",
      fonts: "Display: Poppins · Body: DM Sans · Mono: JetBrains Mono",
      recommendedPreset: "minimal",
      recommendedPresetLabel: "Minimal / Tanpa Border",
      file: "portofolio.css",
      css: portofolioCss,
      swatches: [
        { label: "BlueGrey · latar", cls: "border border-border bg-background" },
        { label: "Slate · identitas", cls: "bg-brand-strong" },
        { label: "Ocean Blue · aksi", cls: "bg-primary" },
      ],
    },
    kantor: {
      title: "Kantor (Super Backoffice)",
      source: "super-backoffice",
      summary:
        "Mengambil palet bersih putih/navy dengan aksen Teal dan tipografi Montserrat dari aplikasi Super Backoffice Anda.",
      fonts: "Display & Body: Montserrat · Mono: JetBrains Mono",
      recommendedPreset: "compact",
      recommendedPresetLabel: "Terstruktur",
      file: "kantor.css",
      css: kantorCss,
      swatches: [
        { label: "Putih / Navy · latar", cls: "border border-border bg-background" },
        { label: "Deep Teal · identitas", cls: "bg-brand-strong" },
        { label: "Teal · aksi utama", cls: "bg-primary" },
      ],
    },
    "qori-tilawah": {
      title: "Qori Tilawah",
      source: "qori_tilawah/landing-page",
      summary:
        "Memadukan krem hangat, marun, amber, serta tipografi Playfair Display dan Plus Jakarta Sans dari landing page Qori Tilawah.",
      fonts: "Display: Playfair Display · Body: Plus Jakarta Sans · Mono: JetBrains Mono",
      recommendedPreset: "elevated",
      recommendedPresetLabel: "Drop Shadow",
      file: "qori-tilawah.css",
      css: qoriCss,
      swatches: [
        { label: "Krem · latar", cls: "border border-border bg-background" },
        { label: "Marun · identitas", cls: "bg-brand-strong" },
        { label: "Amber · aksi", cls: "bg-primary" },
      ],
    },
  };

  let info = $derived(META[projectId] ?? META["qori-tilawah"]);

  function applyAndInspect() {
    theme.setProject(projectId);
    theme.setPreset(info.recommendedPreset);
    router.navigate("/components/button");
  }
</script>

<PageHeading eyebrow="Tema proyek · {info.source}" title={info.title} summary={info.summary} />

<div class="mt-6 flex flex-wrap items-center gap-3">
  <button
    type="button"
    class="min-h-11 rounded-md bg-primary px-5 text-sm font-semibold text-primary-foreground hover:brightness-95"
    onclick={applyAndInspect}
  >
    Aktifkan tema & lihat 66 komponen
  </button>
  <span class="rounded-md border border-border bg-card px-3.5 py-2.5 text-xs font-medium text-muted-foreground">
    Rekomendasi preset: <strong class="text-foreground">{info.recommendedPresetLabel}</strong>
  </span>
</div>

<div class="mt-8 grid gap-4 sm:grid-cols-3">
  {#each info.swatches as swatch}
    <div class="rounded-lg border border-border bg-card p-5">
      <span class="block h-20 rounded-md {swatch.cls}"></span>
      <p class="mt-3 text-sm font-semibold text-foreground">{swatch.label}</p>
    </div>
  {/each}
</div>

<div class="mt-6 rounded-lg border border-border bg-card p-5">
  <p class="text-xs font-bold uppercase tracking-widest text-brand">Tipografi Proyek</p>
  <p class="mt-2 font-display text-2xl font-bold text-foreground">Contoh Judul ({info.title})</p>
  <p class="mt-1 text-sm text-muted-foreground">{info.fonts}</p>
</div>

<section class="mt-10 border-t border-border pt-8">
  <h2 class="text-2xl font-bold">Cara memakai tema</h2>
  <p class="mt-3 text-sm leading-7 text-muted-foreground">
    Salin
    <a
      class="font-semibold text-brand underline underline-offset-4"
      href="/themes/{info.file}"
      download={info.file}
    >
      file tema {info.title}
    </a>, lalu impor setelah tema dasar Syifa. Semua 66 komponen akan langsung mengikuti warna dan font proyek ini.
  </p>
  <CodeBlock code={`@import "./syifa.css";\n@import "./${info.file}";`} label="CSS aplikasi" />
  <CodeBlock code={info.css} label="Token tema {info.title}" />
</section>
