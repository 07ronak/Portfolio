# Portfolio

Personal portfolio of Ronak Hingonia, built with [Astro](https://astro.build), React-style components running on [Preact](https://preactjs.com), and Tailwind CSS, using [Bun](https://bun.sh) as the package manager and runtime. The site is fully static and deploys to Vercel.

## Commands

| Command                       | What it does                                          |
| ----------------------------- | ----------------------------------------------------- |
| `bun install`                 | Install dependencies                                  |
| `bun run dev`                 | Start the dev server at `http://localhost:4321`       |
| `bun run build`               | Build the static site into `dist/`                    |
| `bun run preview`             | Serve the production build locally                    |
| `bun run check`               | Type-check Astro, TypeScript and `.tsx` components    |
| `bun run images:webp <files>` | Convert screenshots to lossless WebP (see **Images**) |

The project runs entirely on Bun; Node.js is not needed. The scripts call Astro through `bun x --bun astro`:

- `--bun` makes Astro run on Bun even on machines that also have Node.js installed, such as Vercel's build servers.
- `bun x` is used rather than the `node_modules/.bin` launchers. On Windows with Smart App Control enabled, the unsigned `.exe` launchers that Bun generates are blocked, and `bun x` avoids them.

Run Astro commands through the scripts (or `bun run astro <command>`) so they keep these flags.

## Project structure

```text
public/                     Served as-is at the site root
├─ documents/               PDFs linked from the site (CV, notes)
├─ z11.jpg                  Original profile photo (no longer used by the site)
└─ favicons, site.webmanifest
scripts/
└─ to-webp.ts               Lossless WebP converter (`bun run images:webp`)
src/
├─ assets/images/           Images processed and fingerprinted by Astro
│  ├─ about/                IIT-GN logo (education card)
│  ├─ leetcode/             "Kind words" reel: 1.webp, 2.webp, … (auto-discovered)
│  ├─ projects/             Project thumbnail sources (resized at build time)
│  ├─ tools/                Tool icons for the About chips (by name, e.g. nodejs.svg)
│  └─ profile.jpg           Hero photo
├─ components/
│  ├─ layout/               Header, Footer, WelcomeMessage (page chrome)
│  ├─ sections/             One component per page section (Hero, About, …)
│  └─ ui/                   Reusable pieces (SectionHeading, ProjectCard, DocumentCard)
├─ data/                    All site content: edit these to update the site
│  ├─ site.ts               Title, meta, nav links, social links, contact endpoint
│  ├─ hero.ts               Name, role, company link, profile photo
│  ├─ about.ts              About intro, story, chip groups, education
│  ├─ projects.ts           Projects (shown sorted by GitHub stars)
│  ├─ documents.ts          Document cards
│  └─ leetcode.ts           LeetCode stats and profile links
├─ layouts/BaseLayout.astro <html>/<head>, SEO and link-preview tags, fonts, footer
├─ lib/
│  ├─ images.ts             Build-time image helpers
│  └─ seo.ts                Link-preview image and structured data (JSON-LD)
├─ pages/
│  ├─ index.astro           The home page; composes the sections
│  ├─ 404.astro             "Page not found" (not indexed)
│  └─ robots.txt.ts         Generates /robots.txt
└─ styles/global.css        Tailwind setup and theme, global styles (animated background)
```

## How it fits together

- `src/pages/index.astro` loads the content from `src/data/`, prepares image URLs at build time, and passes everything to the section components as props.
- Components are written as React components (`.tsx`, importing from `"react"`), but in the browser they run on **Preact**, a much smaller library that runs the same code. `preact({ compat: true })` in `astro.config.mjs` swaps it in, and the `paths` in `tsconfig.json` give TypeScript the matching types. This cut the site's JavaScript from 56.7 KB to 23 KB (gzipped). Most React libraries work unchanged; check a new one in the browser before relying on it.
- Components can't use Astro's `<Image>`, so images are processed in `src/data/` with the helpers in `src/lib/images.ts` and passed in as URLs.
- Layout is responsive with Tailwind's breakpoints (`sm:`, `md:`, `lg:`, `xl:`); components carry no custom CSS.
- **Tailwind CSS v4** runs as a Vite plugin (`@tailwindcss/vite`, in `astro.config.mjs`). There is no `tailwind.config` file: the setup, custom fonts and animations (`@theme`) and the dark-mode variant all live at the top of `src/styles/global.css`. Its base layer also keeps three Tailwind v3 defaults: gray-200 borders, gray-400 placeholders and the hand cursor on buttons. Page-wide element styles go inside `@layer base`, so utility classes can still override them.
- **Fonts:**
  - **Body text** uses Tailwind's default system font stack (Segoe UI on Windows, San Francisco on Apple devices, Roboto on Android), so it needs no download.
  - **Manrope** is used for the section headings (My Documents, LeetCode Progress, Projects, Contact Me), the About greeting ("Hi,") and the footer's "Made with Love and Coffee" line, through the `font-heading` class. Add `font-heading` to any other text to use it there too.
  - It's loaded with Astro's Fonts API: the `fonts` list in `astro.config.mjs` downloads it at build time and serves it from this site (no request to Google). `<Font cssVariable="--font-manrope" />` in `BaseLayout.astro` adds it with a size-matched fallback, so text barely shifts while it loads. It's a single 24 KB variable-font file covering weights 200–800.
  - **Lora** (a serif, semibold) is used only for the name in the hero, "Ronak Hingonia,", through the `font-hero` class. It loads the same way as Manrope but is preloaded (`<Font cssVariable="--font-lora" preload />`), since it's the first text visitors see. It's a single 37 KB variable-font file.
  - **Kalam** (handwritten style, only for `font-kalam` on the 404 page) still loads from Google Fonts in `BaseLayout.astro`.
- Only components that need interactivity ship JavaScript (`client:load`): `Header` (mobile menu and theme toggle) and `Contact` (form submission to Formspree). Everything else, including the other sections and the welcome splash, is rendered to plain HTML at build time.
- Astro's `<ClientRouter />` (in `BaseLayout.astro`) makes links between your own pages swap in smoothly instead of reloading. It replaces the `<html>` classes on each swap, so scripts that set classes there re-apply them on the `astro:after-swap` event (see the theme and splash scripts).
- The footer year is set at build time, and a one-line script in `BaseLayout.astro` updates it to the current year in the browser, so it never goes stale between deploys.

## Welcome splash and motion

- **Welcome splash:** pure CSS, with no JavaScript. The typing effect and the fade-out after 4 seconds are both CSS animations. It's shown on the first page load of a browser session only: a small inline script in `BaseLayout.astro` remembers it in `sessionStorage` and hides it on later loads before the page renders.
- **Reduced motion:** visitors who turn on "reduce motion" on their device get a still background, no typing, spinning, pulsing or bouncing animations and an instant theme switch. The LeetCode reel keeps scrolling on purpose (it pauses on hover). When adding an animation, add `motion-reduce:animate-none` (or a `prefers-reduced-motion` rule) next to it.

## SEO

- **Title and description:** `title` and `description` in `src/data/site.ts` (keep the description under about 155 characters). Every page gets a canonical URL, and pages can override the title, description and preview image through `BaseLayout` props.
- **Link previews:** Open Graph and X (Twitter) tags with a compressed preview image (see **Images**).
- **Structured data:** the home page describes you to search engines as a Person (name, photo, role, location, education, skills and profiles) on a ProfilePage. It's built in `src/lib/seo.ts` from `site.ts`, `about.ts` and `leetcode.ts`. Its skills list (`KNOWS_ABOUT`) is separate from the About section, so update both. Check changes with [Google's Rich Results Test](https://search.google.com/test/rich-results).
- **Sitemap and robots.txt:** `@astrojs/sitemap` generates `/sitemap-index.xml` with every page except the 404, and `/robots.txt` points crawlers to it. New pages are added automatically.
- **404 page:** shown for any unknown URL, marked `noindex` so it never appears in search results.
- **After deploying:** submit `https://ronakhingonia.vercel.app/sitemap-index.xml` once in [Google Search Console](https://search.google.com/search-console). It speeds up indexing and shows how the site appears in search.

## Light and dark mode

- **Tailwind:** `dark:` utilities apply while `<html>` has the `dark` class (the `@custom-variant dark` line in `global.css`).
- **Default and first paint:** the site is **dark by default**: `<html>` ships with the `dark` class, so even visitors without JavaScript get dark mode. A choice saved by the header toggle (`localStorage`, key `theme`) wins, and an inline script at the top of `<head>` in `BaseLayout.astro` applies it before the page renders, so there's no flash of the wrong theme. The device's light/dark setting is not used.
- **Toggle:** `ThemeToggle.tsx`, at the top-left of the header, switches and saves the theme. The page crossfades using the View Transitions API, older browsers fade colors instead, and visitors who prefer reduced motion get an instant switch.
- **Background:** colors are CSS variables in `src/styles/global.css` (`--bg-base`, `--bg-glow-1` … `--bg-glow-4`). Both themes share the gradient layout and animation; dark mode uses the same hues, deepened.
- **Styling new elements:** give every color a `dark:` counterpart, e.g. `text-gray-600 dark:text-gray-400`.

## Updating content

- **Project:** add an entry to `src/data/projects.ts`.
  - `repository`: the GitHub URL. The whole card links there, and the repo name (from the URL) is the card title.
  - `description` (one or two lines), `tools`, `license` (e.g. "MIT").
  - `stars` and `forks`: the repo's current counts. Projects are sorted by stars, most first; ties keep the listed order. A count of 0 isn't shown.
  - `links` (optional): extra buttons like a live demo, each with a `label` and `href`.
  - `image`: a screenshot or logo in `src/assets/images/projects/`, imported at the top of the file. It's shown as a small thumbnail beside the text (from 1024px wide up) and resized at build time, so the original can be large. Set `imageFit: "contain"` for logos, which should show whole instead of being cropped.
- **Document:** put the PDF in `public/documents/` and add an entry to `src/data/documents.ts`.
- **LeetCode stats:** edit `leetcodeStats` in `src/data/leetcode.ts`.
- **LeetCode reel screenshot:** add the next numbered file (e.g. `18.png`) to `src/assets/images/leetcode/`, then convert it. It's picked up automatically, in numeric order.
- **Hero (role, company link, photo):** `src/data/hero.ts`.
- **About intro, story, chips, education:** `src/data/about.ts`. Text fields accept `*italic*` and `**bold**`.
  - The right-hand column is a list of `groups` (Backend, Frontend, Strengths). A `primary` group gets full-color chips, a `secondary` one smaller muted ones.
  - A chip can have a `note` (e.g. "learning"). Tool chips aren't links; their border darkens on hover.
- **Tool icons:** put the file in `src/assets/images/tools/`, named after the chip's `icon` value, e.g. `nodejs.svg` for `icon: "nodejs"`. It's picked up automatically; no code changes needed. Until a file exists, the chip shows an empty dashed slot of the same size.
  - Formats: `.svg` (best), `.png` or `.webp`. Square images look best; they're shown at 16px (14px in the Frontend group).
  - For logos that disappear on a dark background (black ones like Next.js or Express), also add a light version named `<icon>.dark.svg`, e.g. `nextjs.dark.svg`. It's shown in dark mode instead.
- **Nav, social links, title, meta:** `src/data/site.ts`.

## Images

- **Screenshots** (the LeetCode reel, project thumbnails) are stored as **lossless WebP**. They are pixel-identical to the original PNGs and much smaller, and they are served as-is. Convert new screenshots before adding them:

  ```sh
  bun run images:webp src/assets/images/leetcode/18.png
  ```

  The script replaces each file with a `.webp` next to it, and refuses to change anything if the result is not pixel-identical.

- **Social preview** (`og:image`, used by WhatsApp, LinkedIn, X, ...): generated at build time (`src/lib/seo.ts`) as a 1200px JPEG (about 65 KB) of the hero photo. Pages can pass their own with the layout's `image` prop.
- **Photos** (the hero photo) are kept in their original format, and Astro compresses them to WebP at build time. The hero photo is resized to 480px with a 2x version for retina screens.
- **Tool icons and the IIT-GN logo** are processed like Astro's `<Image>`: PNGs become WebP, SVGs pass through unchanged.

## Deployment

The production URL (`https://ronakhingonia.vercel.app`) is set as `site` in `astro.config.mjs` and is used to build absolute links: the canonical URL, `og:image`, the sitemap and `robots.txt`. Update it if the domain changes.

Vercel builds the site with the settings in `vercel.json`: `bun install --frozen-lockfile`, then `bun run build`, serving `dist/`. Commit `bun.lock` whenever dependencies change.

The build runs on Bun there too (the `--bun` flag in the scripts), using the Bun version set in `vercel.json` (`bunVersion`). Node.js isn't used.
