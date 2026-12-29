const THEME_KEY = "syifa-theme";
const PROJECT_KEY = "syifa-project-theme";
const PRESET_KEY = "syifa-style-preset";

export const PROJECT_THEMES = [
  { id: "syifa", label: "Syifa (Dasar)", font: "Poppins", source: "Token dasar" },
  { id: "portofolio", label: "Portofolio", font: "Poppins", source: "web-portofolio-astro" },
  { id: "reading-book-tracker", label: "Reading Book Tracker", font: "Poppins", source: "reading_book_frontend" },
  { id: "qori-tilawah", label: "Qori Tilawah", font: "Poppins", source: "qori_tilawah" },
];

function detectDark() {
  if (typeof document === "undefined") return false;
  const current = document.documentElement.dataset.theme;
  if (current === "dark") return true;
  if (current === "light") return false;
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

function readStorage(key, fallback, allowed) {
  if (typeof localStorage === "undefined") return fallback;
  try {
    const value = localStorage.getItem(key);
    return allowed.includes(value) ? value : fallback;
  } catch {
    return fallback;
  }
}

class ThemeStore {
  isDark = $state(detectDark());
  project = $state(
    readStorage(PROJECT_KEY, "syifa", PROJECT_THEMES.map(({ id }) => id))
  );
  preset = $state(
    readStorage(PRESET_KEY, "minimal", ["minimal", "elevated", "soft", "compact", "ring"])
  );

  constructor() {
    if (typeof window === "undefined") return;
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    media.addEventListener("change", () => {
      this.isDark = detectDark();
    });
  }

  toggle() {
    const next = this.isDark ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {}
    this.isDark = next === "dark";
  }

  setProject(id) {
    if (!PROJECT_THEMES.some((project) => project.id === id)) return;
    this.project = id;
    try {
      localStorage.setItem(PROJECT_KEY, id);
    } catch {}
  }

  setPreset(id) {
    this.preset = id;
    try {
      localStorage.setItem(PRESET_KEY, id);
    } catch {}
  }
}

export const theme = new ThemeStore();
