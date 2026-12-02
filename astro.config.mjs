// @ts-check
import { defineConfig, fontProviders } from "astro/config";
import preact from "@astrojs/preact";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  // Production URL, used for absolute links: canonical URL, og:image, sitemap
  site: "https://ronakhingonia.vercel.app",
  // Web fonts. Astro downloads them at build time and serves them from this
  // site (no request to Google), with size-matched fallbacks so text doesn't
  // jump while they load; <Font /> in BaseLayout.astro adds each one. Pages
  // only download the fonts their text actually uses.
  fonts: [
    {
      // Section headings and the About greeting (the `font-heading` class)
      provider: fontProviders.google(),
      name: "Manrope",
      cssVariable: "--font-manrope",
      // Variable font: one file covers every weight from 200 to 800
      weights: ["200 800"],
      // Manrope has no italic; browsers slant the normal style instead
      styles: ["normal"],
      subsets: ["latin"],
      fallbacks: ["sans-serif"],
    },
    {
      // The hero line, "Ronak Hingonia, Software engineer at ..." (`font-hero`)
      provider: fontProviders.google(),
      name: "Lora",
      cssVariable: "--font-lora",
      // Variable font: one file covers every weight from 400 to 700
      weights: ["400 700"],
      styles: ["normal"],
      subsets: ["latin"],
      fallbacks: ["serif"],
    },
  ],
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
