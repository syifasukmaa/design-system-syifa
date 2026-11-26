<script>
  import PageHeading from "../components/layout/PageHeading.svelte";
  import { router } from "../lib/router.svelte.js";

  const cards = [
    {
      href: "/projects/portofolio",
      title: "Portofolio (Astro)",
      status: "Tema tersedia · DM Sans & Poppins",
      description: "Palet BlueGrey dan Ocean Blue yang diambil langsung dari repositori web-portofolio-astro.",
    },
    {
      href: "/projects/kantor",
      title: "Kantor (Super Backoffice)",
      status: "Tema tersedia · Montserrat",
      description: "Palet putih/navy bersih dan aksen Teal yang diambil dari repositori super-backoffice.",
    },
    {
      href: "/projects/qori-tilawah",
      title: "Qori Tilawah",
      status: "Tema tersedia · Playfair & Plus Jakarta",
      description: "Krem hangat, marun, dan amber berdasarkan landing page Qori Tilawah.",
    },
  ];
</script>

<PageHeading
  eyebrow="Tema proyek"
  title="Satu komponen, tiga identitas proyek."
  summary="Setiap proyek memakai 66 komponen Svelte yang sama. Cukup tukar file token CSS proyek agar warna dan tipografinya otomatis menyesuaikan tanpa menulis ulang komponen."
/>

<div class="mt-9 grid gap-4 md:grid-cols-2">
  {#each cards as card (card.href)}
    <a
      class="block rounded-lg border border-border bg-card p-6 text-foreground no-underline hover:bg-muted"
      href={card.href}
      onclick={(e) => router.navigate(card.href, e)}
    >
      <span class="text-xs font-bold uppercase tracking-widest text-brand">{card.status}</span>
      <h2 class="mt-3 text-xl font-bold">{card.title}</h2>
      <p class="mt-3 text-sm leading-7 text-muted-foreground">{card.description}</p>
    </a>
  {/each}
</div>
