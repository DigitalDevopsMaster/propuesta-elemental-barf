// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// Propuesta, maqueta e identidad: se publican en GitHub Pages bajo /elemental-barf.
// Sitio final: SITIO=https://elementalbarf.com BASE=/ INDEXAR=1 npm run build
const SITIO = process.env.SITIO ?? "https://digitaldevopsmaster.github.io";
const BASE = process.env.BASE ?? "/elemental-barf";

export default defineConfig({
  site: SITIO,
  base: BASE,
  trailingSlash: "always",
  build: { format: "directory", inlineStylesheets: "auto" },
  compressHTML: true,
  integrations: [sitemap({ filter: (p) => !p.includes("/404") })],
});
