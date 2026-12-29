<script>
  import PageHeading from "../components/layout/PageHeading.svelte";
  import { router } from "../lib/router.svelte.js";

  const cards = [
    {
      href: "/projects/portofolio",
      title: "Portofolio (Astro)",
      status: "Tema tersedia · Poppins",
      description: "Palet BlueGrey dan Ocean Blue yang diambil langsung dari repositori web-portofolio-astro.",
    },
    {
      href: "/projects/reading-book-tracker",
      title: "Reading Book Tracker",
      status: "Tema tersedia · Poppins",
      description: "Biru laut, navy, dan permukaan biru muda dari frontend Reading Book yang aktif.",
    },
    {
      href: "/projects/qori-tilawah",
      title: "Qori Tilawah",
      status: "Tema tersedia · Poppins",
      description: "Krem hangat, marun, dan amber berdasarkan landing page Qori Tilawah.",
    },
  ];
</script>

<PageHeading
  eyebrow="Tema proyek"
  title="Satu komponen, tiga identitas proyek."
  summary="Pilih palet dari proyek aslinya. Komponen memakai token semantik yang sama dan Poppins agar pengalaman dokumentasi tetap konsisten."
/>

<div class="mt-9 grid gap-4 md:grid-cols-2">
  {#each cards as card (card.href)}
    <a
      class="block rounded-lg bg-card p-6 text-foreground no-underline transition-colors hover:bg-muted"
      href={card.href}
      onclick={(e) => router.navigate(card.href, e)}
    >
      <span class="text-xs font-semibold text-brand">{card.status}</span>
      <h2 class="mt-3 text-xl font-bold">{card.title}</h2>
      <p class="mt-3 text-sm leading-7 text-muted-foreground">{card.description}</p>
    </a>
  {/each}
</div>
