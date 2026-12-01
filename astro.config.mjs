// @ts-check
import { defineConfig } from "astro/config";
import tailwind from "@astrojs/tailwind";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";

// https://astro.build/config
export default defineConfig({
  // Production URL, used for absolute links: canonical URL, og:image, sitemap
  site: "https://ronakhingonia.vercel.app",
  // sitemap() lists every page (except 404) in /sitemap-index.xml
  integrations: [tailwind(), react(), sitemap()],
});
