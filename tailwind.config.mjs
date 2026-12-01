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
        // Ends hidden, so the faded element stops catching clicks
        "welcome-out": {
          "100%": { opacity: "0", visibility: "hidden" },
        },
      },
      animation: {
        typing: "typing 4s",
        // Rotating IIT-GN logo in the About section
        "spin-slow": "spin 20s linear infinite",
        // Contact form success dialog
        "fade-in": "fade-in 200ms ease-out",
        // Welcome splash fade-out (its delay is set in WelcomeMessage.tsx)
        "welcome-out": "welcome-out 500ms ease forwards",
      },
    },
  },
  plugins: [],
};
