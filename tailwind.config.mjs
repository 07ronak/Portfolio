/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
  // `dark:` utilities apply while <html> has the `dark` class (set by the
  // theme script in BaseLayout.astro and the toggle in the header)
  darkMode: "selector",
  theme: {
    extend: {
      fontFamily: {
        // Loaded from Google Fonts in src/layouts/BaseLayout.astro
        kalam: ['"Kalam"', "cursive"],
      },
      keyframes: {
        typing: {
          "0%": { width: "0" },
          "100%": { width: "100%" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
      animation: {
        typing: "typing 4s",
        // Contact form success dialog
        "fade-in": "fade-in 200ms ease-out",
      },
    },
  },
  plugins: [],
};
