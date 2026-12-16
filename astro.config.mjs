import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://simpleinsurance.com.au",
  // Served from a GitHub Pages project site at /pi-insurance/. Asset and route
  // paths in components go through import.meta.env.BASE_URL so they resolve
  // under this prefix (and still work if deployed at root).
  base: "/pi-insurance/",
  build: { inlineStylesheets: "auto" },
  compressHTML: true,
});
