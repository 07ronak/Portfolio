// @ts-check
import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  // Production URL, used for absolute links: canonical URL, og:image, sitemap
  site: "https://ronakhingonia.vercel.app",
  // sitemap() lists every page (except 404) in /sitemap-index.xml
  integrations: [react(), sitemap()],
  vite: {
    // Tailwind CSS v4; its setup and theme live in src/styles/global.css
    plugins: [tailwindcss()],
  },
});
