// @ts-check
import { defineConfig } from "astro/config";
import preact from "@astrojs/preact";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  // Production URL, used for absolute links: canonical URL, og:image, sitemap
  site: "https://ronakhingonia.vercel.app",
  integrations: [
    // Components are written as React components; `compat` runs them on
    // Preact, a much smaller drop-in, so pages ship far less JavaScript
    preact({ compat: true }),
    // Lists every page (except 404) in /sitemap-index.xml
    sitemap(),
  ],
  vite: {
    // Tailwind CSS v4; its setup and theme live in src/styles/global.css
    plugins: [tailwindcss()],
  },
});
