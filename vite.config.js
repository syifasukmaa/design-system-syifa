import { copyFileSync, mkdirSync } from "node:fs";
import { resolve } from "node:path";
import { defineConfig } from "vite";
import { svelte } from "@sveltejs/vite-plugin-svelte";
import tailwindcss from "@tailwindcss/vite";

function syncSyifaTokens() {
  return {
    name: "sync-syifa-tokens",
    buildStart() {
      const root = import.meta.dirname;
      mkdirSync(resolve(root, "public/themes"), { recursive: true });
      copyFileSync(
        resolve(root, "src/tailwind/syifa.css"),
        resolve(root, "public/syifa.css")
      );
      for (const theme of ["qori-tilawah", "portofolio", "reading-book-tracker"]) {
        copyFileSync(
          resolve(root, `src/themes/${theme}.css`),
          resolve(root, `public/themes/${theme}.css`)
        );
      }
    },
  };
}

export default defineConfig({
  plugins: [syncSyifaTokens(), tailwindcss(), svelte()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        landing: resolve(import.meta.dirname, 'examples/landing.html'),
        preview: resolve(import.meta.dirname, 'preview.html'),
      },
    },
  },
});
