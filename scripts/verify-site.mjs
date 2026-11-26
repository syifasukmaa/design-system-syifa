import assert from "node:assert/strict";
import { readFileSync, existsSync, readdirSync } from "node:fs";
import { dirname, resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const dist = resolve(root, "dist");
const read = (path) => readFileSync(resolve(root, path), "utf8");

assert.ok(existsSync(resolve(dist, "index.html")), "dist/index.html tidak ditemukan. Jalankan bun run build dulu.");
assert.equal(read("dist/syifa.css"), read("src/tailwind/syifa.css"));
for (const themeName of ["qori-tilawah", "portofolio", "kantor"]) {
  assert.equal(
    read(`dist/themes/${themeName}.css`).trim(),
    read(`src/themes/${themeName}.css`).trim(),
    `dist/themes/${themeName}.css tidak sinkron dengan src/themes/${themeName}.css`
  );
}

const assetsDir = resolve(dist, "assets");
const cssFiles = readdirSync(assetsDir).filter((file) => file.endsWith(".css") && file !== "legacy.css");
assert.ok(cssFiles.length > 0, "berkas CSS hasil build Vite tidak ditemukan di dist/assets/");
const builtCss = cssFiles.map((file) => readFileSync(resolve(assetsDir, file), "utf8")).join("\n");
for (const selector of [".rounded-md", ".rounded-lg", ".bg-primary", ".bg-brand-strong", ".bg-success-bg", ".font-sans"]) {
  assert.ok(builtCss.includes(selector), `utilitas ${selector} tidak ditemukan di CSS hasil build`);
}

const indexHtml = read("dist/index.html");
for (const font of ["Poppins", "DM+Sans", "Montserrat", "Playfair+Display", "Plus+Jakarta+Sans", "JetBrains+Mono"]) {
  assert.ok(indexHtml.includes(font), `dist/index.html: font ${font} tidak dimuat`);
}
assert.ok(!indexHtml.includes("Contoh landing") && !indexHtml.includes("Contoh dashboard"), "dist/index.html: contoh masuk dokumentasi utama");
assert.ok(!/\bv[12]\b/.test(indexHtml), "dist/index.html: label versi masih tampil");

const expectedSlugs = [
  "accordion", "alert", "alert-dialog", "aspect-ratio", "attachment", "avatar", "badge", "breadcrumb",
  "bubble", "button", "button-group", "calendar", "card", "carousel", "chart", "checkbox",
  "code-block", "collapsible", "combobox", "command", "context-menu", "data-table", "date-picker", "dialog",
  "direction", "drawer", "dropdown-menu", "empty", "field", "hover-card", "input", "input-group",
  "input-otp", "item", "kbd", "label", "marker", "menubar", "message", "message-scroller",
  "native-select", "navigation-menu", "pagination", "popover", "progress", "questionnaire", "radio-group", "resizable",
  "scroll-area", "select", "separator", "sheet", "sidebar", "skeleton", "slider", "spinner",
  "switch", "table", "tabs", "textarea", "toast", "toggle", "toggle-group", "tooltip",
  "trace", "typography",
];
const catalog = read("src/lib/catalog.js");
for (const slug of expectedSlugs) {
  assert.ok(catalog.includes(`slug: "${slug}"`), `catalog.js tidak memuat komponen ${slug}`);
}

const svelteDirs = ["src/components/demos", "src/components/layout", "src/components/ui", "src/pages"];
for (const dir of svelteDirs) {
  for (const file of readdirSync(resolve(root, dir)).filter((f) => f.endsWith(".svelte"))) {
    const content = read(`${dir}/${file}`);
    assert.ok(!/#[0-9a-fA-F]{3,8}\b/.test(content), `${dir}/${file}: ditemukan warna hex langsung`);
    assert.ok(!/\b(shadcn|ant design|primevue|nuxt ui)\b/i.test(content), `${dir}/${file}: penyebutan referensi luar masih tampil di UI`);
    const lines = content.split("\n").length;
    assert.ok(lines <= 700, `${dir}/${file}: melebihi batas 700 baris (${lines} baris)`);
  }
}

for (const dir of ["src/lib", "scripts"]) {
  for (const file of readdirSync(resolve(root, dir)).filter((f) => /\.(?:js|mjs)$/.test(f))) {
    const content = read(`${dir}/${file}`);
    const lines = content.split("\n").length;
    assert.ok(lines <= 700, `${dir}/${file}: melebihi batas 700 baris (${lines} baris)`);
    if (dir === "src/lib") {
      assert.ok(!/\b(shadcn|ant design|primevue|nuxt ui)\b/i.test(content), `${dir}/${file}: penyebutan referensi luar masih tampil`);
    }
  }
}

assert.ok(existsSync(resolve(dist, "assets/logo_syifa.png")), "dist/assets/logo_syifa.png tidak ditemukan");

const iconsSource = read("src/lib/icons.js");
const iconCount = (iconsSource.match(/\{\s*name:\s*"/g) || []).length;
assert.ok(iconCount >= 60, `Jumlah ikon (${iconCount}) kurang dari 60`);

const layoutSource = read("src/components/layout/Layout.svelte");
const themeToggleSource = read("src/components/layout/ThemeToggle.svelte");
assert.ok(themeToggleSource.includes("data-theme-toggle"), "ThemeToggle.svelte: atribut data-theme-toggle tidak ada");
assert.ok(!layoutSource.includes("Contoh landing") && !layoutSource.includes("Contoh dashboard"), "Layout.svelte: contoh masuk navbar utama");

for (const path of ["examples/landing.html", "examples/dashboard.html"]) {
  const html = read(`dist/${path}`);
  assert.ok(html.includes("Poppins"), `${path}: font Poppins tidak dimuat`);
  assert.ok(html.includes("../assets/legacy.css"), `${path}: CSS arsip tidak ditemukan`);
  assert.ok(!html.includes("../v1/"), `${path}: tautan lama masih ada`);
  for (const match of html.matchAll(/(?:href|src|content)="([^"]+)"/g)) {
    const url = match[1];
    if (url.startsWith("#") || /^(?:https?:|data:|mailto:|\d)/.test(url) || !/\.(?:html|css|js|woff2)(?:#.*)?$/.test(url)) continue;
    assert.ok(existsSync(resolve(dist, dirname(path), url.split("#")[0])), `${path}: tautan ${url} tidak ditemukan`);
  }
}

const theme = read("src/tailwind/syifa.css");
assert.match(theme, /--ds-font-display:\s*"Poppins"/);
assert.match(theme, /--ds-font-sans:\s*"Poppins"/);
const ratio = (a, b) => {
  const lum = (hex) => {
    const channels = hex.slice(1).match(/../g).map((part) => parseInt(part, 16) / 255);
    const linear = channels.map((channel) => (channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4));
    return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
  };
  const x = lum(a), y = lum(b);
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
};
for (const file of [
  "src/tailwind/syifa.css",
  "src/themes/portofolio.css",
  "src/themes/kantor.css",
  "src/themes/qori-tilawah.css",
]) {
  const values = read(file);
  const color = (name, mode) => {
    const token = new RegExp(`--ds-${name}:\\s*([^;]+);`);
    const value = values.match(token)?.[1] ?? theme.match(token)?.[1];
    assert.ok(value, `${file}: ${name} tidak ada`);
    const pair = value.match(/light-dark\((#[a-f\d]+),\s*(#[a-f\d]+)\)/i);
    return pair ? pair[mode === "light" ? 1 : 2] : value.trim();
  };
  for (const mode of ["light", "dark"]) {
    for (const [a, b] of [
      ["foreground", "background"],
      ["foreground", "card"],
      ["muted-foreground", "background"],
      ["muted-foreground", "card"],
      ["primary-foreground", "primary"],
      ["brand", "card"],
      ["brand-strong-foreground", "brand-strong"],
      ["accent-foreground", "accent"],
      ["success-foreground", "success-bg"],
      ["warning-foreground", "warning-bg"],
      ["danger-foreground", "danger-bg"],
    ]) {
      assert.ok(
        ratio(color(a, mode), color(b, mode)) >= 4.5,
        `${file} ${mode}: kontras ${a} (${color(a, mode)}) / ${b} (${color(b, mode)}) kurang dari 4,5:1`
      );
    }
  }
}

console.log(`OK: ${expectedSlugs.length} komponen Svelte, ${iconCount} ikon SVG, 4 tema proyek (kontras >= 4,5:1), 4 preset gaya, dan build Vite terverifikasi.`);
