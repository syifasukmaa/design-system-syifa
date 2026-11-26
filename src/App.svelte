<script>
  import Layout from "./components/layout/Layout.svelte";
  import HomePage from "./pages/HomePage.svelte";
  import ComponentPage from "./pages/ComponentPage.svelte";
  import IconsPage from "./pages/IconsPage.svelte";
  import ProjectsIndexPage from "./pages/ProjectsIndexPage.svelte";
  import ProjectThemePage from "./pages/ProjectThemePage.svelte";
  import { componentPages } from "./lib/catalog.js";
  import { router } from "./lib/router.svelte.js";
  import { theme } from "./lib/theme.svelte.js";

  let route = $derived.by(() => {
    const path = router.path;
    if (path === "/" || path === "/index") {
      return {
        kind: "home",
        active: "home",
        title: "Mulai",
        summary: "Syifa Design System dengan 66 komponen Svelte 5, 4 preset gaya, ikon SVG, dan 3 tema proyek.",
      };
    }

    if (path === "/icons") {
      return {
        kind: "icons",
        active: "icons",
        title: "Ikon SVG",
        summary: "Koleksi ikon SVG ringan untuk Syifa Design System.",
      };
    }

    if (path.startsWith("/components/")) {
      const slug = path.slice("/components/".length);
      const page = componentPages[slug];
      if (page) {
        return {
          kind: "component",
          active: slug,
          title: page.title,
          summary: page.summary,
          page,
        };
      }
    }

    if (path === "/projects") {
      return {
        kind: "projects",
        active: "projects",
        title: "Tema proyek",
        summary: "Dokumentasi warna dan tipografi untuk Portofolio Astro, Super Backoffice, dan Qori Tilawah.",
      };
    }

    if (path === "/projects/qori-tilawah") {
      return {
        kind: "project-theme",
        active: "qori-tilawah",
        projectId: "qori-tilawah",
        title: "Qori Tilawah",
        summary: "Tema warna dan font Qori Tilawah untuk Syifa Design System.",
      };
    }

    if (path === "/projects/kantor") {
      return {
        kind: "project-theme",
        active: "kantor",
        projectId: "kantor",
        title: "Kantor (Super Backoffice)",
        summary: "Tema warna dan font Super Backoffice untuk proyek kantor.",
      };
    }

    if (path === "/projects/portofolio") {
      return {
        kind: "project-theme",
        active: "portofolio",
        projectId: "portofolio",
        title: "Portofolio (Astro)",
        summary: "Tema warna dan font Web Portofolio Astro.",
      };
    }

    return {
      kind: "home",
      active: "home",
      title: "Mulai",
      summary: "Syifa Design System dengan 66 komponen Svelte 5, 4 preset gaya, ikon SVG, dan 3 tema proyek.",
    };
  });

  let activeThemeFile = $derived(
    route.kind === "project-theme"
      ? route.projectId
      : theme.project !== "syifa"
        ? theme.project
        : null
  );
</script>

<svelte:head>
  <title>{route.title} | Syifa Design System</title>
  <meta name="description" content={route.summary} />
  {#if activeThemeFile}
    <link rel="stylesheet" href="/themes/{activeThemeFile}.css" />
  {/if}
</svelte:head>

<Layout active={route.active}>
  {#if route.kind === "home"}
    <HomePage />
  {:else if route.kind === "icons"}
    <IconsPage />
  {:else if route.kind === "component"}
    <ComponentPage page={route.page} />
  {:else if route.kind === "projects"}
    <ProjectsIndexPage />
  {:else if route.kind === "project-theme"}
    <ProjectThemePage projectId={route.projectId} />
  {/if}
</Layout>
