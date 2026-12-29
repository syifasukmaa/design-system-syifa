<script>
  import PageHeading from "../components/layout/PageHeading.svelte";
  import CodeBlock from "../components/layout/CodeBlock.svelte";
  import { portofolioCss, readingBookCss, qoriCss } from "../lib/catalog.js";
  import { theme } from "../lib/theme.svelte.js";
  import { router } from "../lib/router.svelte.js";

  let { projectId } = $props();

  const META = {
    portofolio: {
      title: "Portofolio (Astro)",
      source: "web-portofolio-astro",
      summary:
        "Palet BlueGrey dan Ocean Blue dari situs portofolio Astro Anda. Dokumentasi dan contoh tetap memakai Poppins.",
      fonts: "Judul, isi, dan kontrol: Poppins",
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
    "reading-book-tracker": {
      title: "Reading Book Tracker",
      source: "reading-book/reading_book_frontend/src/routes/layout.css",
      summary:
        "Biru laut, navy, dan permukaan biru muda dari tema classic serta dark frontend yang aktif. Folder reading_book_tracker berisi backend; warna diambil dari antarmukanya. Border kontrol disesuaikan agar mudah dikenali. Poppins dipakai untuk contoh.",
      fonts: "Judul, isi, dan kontrol: Poppins",
      recommendedPreset: "soft",
      recommendedPresetLabel: "Tanpa Border",
      file: "reading-book-tracker.css",
      css: readingBookCss,
      swatches: [
        { label: "Biru muda / Navy · latar", cls: "border border-border bg-background" },
        { label: "Navy / Biru muda · identitas", cls: "bg-brand-strong" },
        { label: "Biru laut / Cyan · aksi utama", cls: "bg-primary" },
      ],
    },
    "qori-tilawah": {
      title: "Qori Tilawah",
      source: "qori_tilawah/landing-page",
      summary:
        "Krem hangat, marun, dan amber dari landing page Qori Tilawah, dengan Poppins untuk seluruh contoh dokumentasi.",
      fonts: "Judul, isi, dan kontrol: Poppins",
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

<PageHeading eyebrow="Tema proyek" title={info.title} summary={info.summary} />

<div class="mt-6 flex flex-wrap items-center gap-3">
  <button
    type="button"
    class="min-h-11 rounded-md bg-primary px-5 text-sm font-semibold text-primary-foreground hover:brightness-95"
    onclick={applyAndInspect}
  >
    Aktifkan tema & lihat komponen
  </button>
  <span class="rounded-md bg-muted px-3.5 py-2.5 text-xs font-medium text-muted-foreground">
    Rekomendasi preset: <strong class="text-foreground">{info.recommendedPresetLabel}</strong>
  </span>
</div>

<div class="mt-8 grid gap-4 sm:grid-cols-3">
  {#each info.swatches as swatch}
    <div class="rounded-lg bg-card p-5">
      <span class="block h-20 rounded-md {swatch.cls}"></span>
      <p class="mt-3 text-sm font-semibold text-foreground">{swatch.label}</p>
    </div>
  {/each}
</div>

<div class="mt-6 rounded-lg bg-card p-5">
  <p class="text-xs font-bold uppercase tracking-widest text-brand">Tipografi Proyek</p>
  <p class="mt-2 font-display text-2xl font-bold text-foreground">Contoh Judul ({info.title})</p>
  <p class="mt-1 text-sm text-muted-foreground">{info.fonts}</p>
</div>

<p class="mt-4 break-all text-xs leading-6 text-muted-foreground">Sumber palet: {info.source}</p>

<section class="mt-10 pt-8">
  <h2 class="text-2xl font-bold">Cara memakai tema</h2>
  <p class="mt-3 text-sm leading-7 text-muted-foreground">
    Salin
    <a
      class="font-semibold text-brand underline underline-offset-4"
      href="/themes/{info.file}"
      download={info.file}
    >
      file tema {info.title}
    </a>, lalu impor setelah tema dasar Syifa. Komponen mengikuti token warna proyek ini. Simpan kedua file di repositori aplikasi agar tidak bergantung pada situs dokumentasi.
  </p>
  <CodeBlock code={`@import "./syifa.css";\n@import "./${info.file}";`} label="CSS aplikasi" />
  <CodeBlock code={info.css} label="Token tema {info.title}" />
</section>
