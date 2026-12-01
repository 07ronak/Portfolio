// @ts-check
import { defineConfig } from "astro/config";
import tailwind from "@astrojs/tailwind";
import react from "@astrojs/react";

// https://astro.build/config
export default defineConfig({
  // Production URL, used to build absolute links (e.g. the og:image URL)
  site: "https://ronakhingonia.vercel.app",
  integrations: [tailwind(), react()],
});
