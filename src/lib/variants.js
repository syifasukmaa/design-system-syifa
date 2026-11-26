export const STYLE_PRESETS = [
  {
    id: "shadcn",
    label: "Shadcn",
    tagline: "Minimalis, border tegas, netral bersih",
    recommendedFor: "Portofolio & aplikasi modern",
    control: "rounded-md border border-border",
    card: "rounded-lg border border-border bg-card",
    panel: "rounded-xl border border-border bg-card",
    btnPrimary:
      "min-h-11 rounded-md bg-primary px-4 font-semibold text-primary-foreground hover:brightness-95 transition-colors",
    btnSecondary:
      "min-h-11 rounded-md bg-brand-strong px-4 font-semibold text-brand-strong-foreground hover:brightness-110 transition-colors",
    btnOutline:
      "min-h-11 rounded-md border border-border bg-card px-4 font-semibold text-foreground hover:bg-muted transition-colors",
    btnGhost:
      "min-h-11 rounded-md px-4 font-medium text-foreground hover:bg-muted transition-colors",
    input:
      "min-h-11 w-full rounded-md border border-border bg-card px-3.5 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring",
    badge: "rounded-md px-2.5 py-1 text-xs font-semibold",
    tabList: "inline-flex rounded-md bg-muted p-1 border border-border",
    tabActive: "rounded bg-card text-foreground shadow-xs",
    tabIdle: "rounded text-muted-foreground hover:text-foreground",
  },
  {
    id: "antd",
    label: "Ant Design",
    tagline: "Terstruktur, kompak, bergaya enterprise",
    recommendedFor: "Super Backoffice & dashboard data",
    control: "rounded border border-border",
    card: "rounded-md border border-border bg-card",
    panel: "rounded-lg border border-border bg-card",
    btnPrimary:
      "min-h-11 rounded bg-primary px-4 font-semibold text-primary-foreground shadow-xs hover:brightness-95 transition-colors",
    btnSecondary:
      "min-h-11 rounded bg-brand-strong px-4 font-semibold text-brand-strong-foreground shadow-xs hover:brightness-110 transition-colors",
    btnOutline:
      "min-h-11 rounded border border-border bg-card px-4 font-medium text-foreground hover:border-brand hover:text-brand transition-colors",
    btnGhost:
      "min-h-11 rounded border border-dashed border-border px-4 font-medium text-foreground hover:border-brand hover:text-brand transition-colors",
    input:
      "min-h-11 w-full rounded border border-border bg-card px-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:border-brand focus-visible:outline-3 focus-visible:outline-offset-1 focus-visible:outline-ring",
    badge: "rounded px-2 py-0.5 text-xs font-medium border border-border",
    tabList: "inline-flex border-b border-border gap-4",
    tabActive: "border-b-2 border-brand text-brand font-semibold pb-2.5 -mb-px",
    tabIdle: "text-muted-foreground hover:text-foreground pb-2.5",
  },
  {
    id: "primevue",
    label: "PrimeVue",
    tagline: "Permukaan bertingkat, aksen lembut, ramah sentuh",
    recommendedFor: "Portal layanan & landing interaktif",
    control: "rounded-lg border border-border shadow-xs",
    card: "rounded-xl border border-border bg-card shadow-sm",
    panel: "rounded-xl border border-border bg-card shadow-md",
    btnPrimary:
      "min-h-11 rounded-lg bg-primary px-5 font-semibold text-primary-foreground shadow-sm hover:brightness-95 transition-all",
    btnSecondary:
      "min-h-11 rounded-lg bg-brand-strong px-5 font-semibold text-brand-strong-foreground shadow-sm hover:brightness-110 transition-all",
    btnOutline:
      "min-h-11 rounded-lg border-2 border-border bg-card px-5 font-semibold text-foreground hover:bg-muted transition-all",
    btnGhost:
      "min-h-11 rounded-lg bg-muted px-5 font-semibold text-foreground hover:bg-accent hover:text-accent-foreground transition-all",
    input:
      "min-h-11 w-full rounded-lg border border-border bg-card px-4 text-sm text-foreground shadow-xs placeholder:text-muted-foreground focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring",
    badge: "rounded-lg px-3 py-1 text-xs font-bold tracking-wide",
    tabList: "inline-flex rounded-lg bg-card p-1.5 border border-border shadow-xs gap-1",
    tabActive: "rounded-md bg-brand-strong text-brand-strong-foreground font-semibold",
    tabIdle: "rounded-md text-muted-foreground hover:bg-muted hover:text-foreground",
  },
  {
    id: "nuxtui",
    label: "Nuxt UI",
    tagline: "Ring halus, tint aksen modern, sangat bersih",
    recommendedFor: "SaaS, dokumentasi, & web produk",
    control: "rounded-lg ring-1 ring-border",
    card: "rounded-xl ring-1 ring-border bg-card",
    panel: "rounded-xl ring-1 ring-border bg-card shadow-sm",
    btnPrimary:
      "min-h-11 rounded-lg bg-primary px-4 font-semibold text-primary-foreground ring-1 ring-primary hover:brightness-95 transition-colors",
    btnSecondary:
      "min-h-11 rounded-lg bg-accent px-4 font-semibold text-accent-foreground ring-1 ring-border hover:brightness-95 transition-colors",
    btnOutline:
      "min-h-11 rounded-lg bg-card px-4 font-medium text-foreground ring-1 ring-border hover:bg-muted transition-colors",
    btnGhost:
      "min-h-11 rounded-lg px-4 font-medium text-muted-foreground hover:bg-muted hover:text-foreground transition-colors",
    input:
      "min-h-11 w-full rounded-lg bg-card px-3.5 text-sm text-foreground ring-1 ring-border placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
    badge: "rounded-md px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ring-border",
    tabList: "inline-flex rounded-lg bg-muted p-1 ring-1 ring-border gap-1",
    tabActive: "rounded-md bg-accent text-accent-foreground font-semibold ring-1 ring-border",
    tabIdle: "rounded-md text-muted-foreground hover:text-foreground",
  },
];

export function getPreset(id) {
  return STYLE_PRESETS.find((p) => p.id === id) ?? STYLE_PRESETS[0];
}
