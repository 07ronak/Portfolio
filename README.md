# Portfolio

Personal portfolio of Ronak Hingonia, built with [Astro](https://astro.build), React and Tailwind CSS, using [Bun](https://bun.sh) as the package manager and runtime. The site is fully static and deploys to Vercel.

## Commands

| Command                       | What it does                                          |
| ----------------------------- | ----------------------------------------------------- |
| `bun install`                 | Install dependencies                                  |
| `bun run dev`                 | Start the dev server at `http://localhost:4321`       |
| `bun run build`               | Build the static site into `dist/`                    |
| `bun run preview`             | Serve the production build locally                    |
| `bun run check`               | Type-check Astro, TypeScript and React files          |
| `bun run images:webp <files>` | Convert screenshots to lossless WebP (see **Images**) |

The scripts call Astro through `bun x astro` rather than the `node_modules/.bin` launchers. On Windows with Smart App Control enabled, the unsigned `.exe` launchers that Bun generates are blocked, and `bun x` avoids them.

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
│  ├─ about/                Logos used in the About section
│  ├─ leetcode/             "Kind words" reel: 1.webp, 2.webp, … (auto-discovered)
│  ├─ projects/             Project cover images
│  └─ profile.jpg           Hero photo
├─ components/
│  ├─ layout/               Header, Footer, WelcomeMessage (page chrome)
│  ├─ sections/             One component per page section (Hero, About, …)
│  └─ ui/                   Reusable pieces (SectionHeading, ProjectCard, DocumentCard)
├─ data/                    All site content: edit these to update the site
│  ├─ site.ts               Title, meta, nav links, social links, contact endpoint
│  ├─ hero.ts               Name, role, company link, profile photo
│  ├─ about.ts              About text, tools list, "Now" card, education
│  ├─ projects.ts           Project cards
│  ├─ documents.ts          Document cards
│  └─ leetcode.ts           LeetCode stats and profile links
├─ layouts/BaseLayout.astro <html>/<head>, SEO meta tags, fonts, footer
├─ lib/images.ts            Build-time image helpers
├─ pages/index.astro        The single page; composes the sections
└─ styles/global.css        Global styles (animated background)
```

## How it fits together

- `src/pages/index.astro` loads the content from `src/data/`, prepares image URLs at build time, and passes everything to the section components as props.
- All components are React (`.tsx`). They can't use Astro's `<Image>`, so images are processed in `src/data/` with the helpers in `src/lib/images.ts` and passed in as URLs.
- Layout is responsive with Tailwind's breakpoints (`sm:`, `md:`, `lg:`, `xl:`); components carry no custom CSS.
- Only components that need interactivity ship JavaScript (`client:load`): `WelcomeMessage` (splash timer), `Header` (mobile menu and theme toggle) and `Contact` (form submission to Formspree). Everything else, including the React sections, is rendered to plain HTML at build time.

## Welcome splash and motion

- **Welcome splash:** shown on the first page load of a browser session only. A small inline script in `BaseLayout.astro` remembers it in `sessionStorage` and hides it on later loads before the page renders.
- **Reduced motion:** visitors who turn on "reduce motion" on their device get a still background, no typing, spinning, pulsing or bouncing animations, an instant theme switch, and a LeetCode reel they scroll by hand. When adding an animation, add `motion-reduce:animate-none` (or a `prefers-reduced-motion` rule) next to it.

## Light and dark mode

- **Tailwind:** uses the `selector` dark-mode strategy. `dark:` utilities apply while `<html>` has the `dark` class.
- **First paint:** an inline script at the top of `<head>` in `BaseLayout.astro` sets that class before the page renders, so there's no flash of the wrong theme. A choice saved in `localStorage` (`theme`) wins. Otherwise it follows the device's light/dark setting, including live changes.
- **Toggle:** `ThemeToggle.tsx`, at the top-left of the header, switches and saves the theme. The page crossfades using the View Transitions API, older browsers fade colors instead, and visitors who prefer reduced motion get an instant switch.
- **Background:** colors are CSS variables in `src/styles/global.css` (`--bg-base`, `--bg-glow-1` … `--bg-glow-4`). Both themes share the gradient layout and animation; dark mode uses the same hues, deepened.
- **Styling new elements:** give every color a `dark:` counterpart, e.g. `text-gray-600 dark:text-gray-400`.

## Updating content

- **Project:** add an entry to `src/data/projects.ts` and its cover image to `src/assets/images/projects/`.
- **Document:** put the PDF in `public/documents/` and add an entry to `src/data/documents.ts`.
- **LeetCode stats:** edit `leetcodeStats` in `src/data/leetcode.ts`.
- **LeetCode reel screenshot:** add the next numbered file (e.g. `18.png`) to `src/assets/images/leetcode/`, then convert it. It's picked up automatically, in numeric order.
- **Hero (role, company link, photo):** `src/data/hero.ts`.
- **About text, tools, "Now" card, education:** `src/data/about.ts`. A tool can have a note and a logo (put logos in `src/assets/images/about/`).
- **Nav, social links, title, meta:** `src/data/site.ts`.

## Images

- **Screenshots** (project covers, LeetCode reel) are stored as **lossless WebP**. They are pixel-identical to the original PNGs and much smaller, and they are served as-is. Convert new screenshots before adding them:

  ```sh
  bun run images:webp src/assets/images/projects/my-project.png
  ```

  The script replaces each file with a `.webp` next to it, and refuses to change anything if the result is not pixel-identical.

- **Social preview** (`og:image`, used by WhatsApp, LinkedIn, X, ...): generated at build time in `BaseLayout.astro` as a 1200px JPEG (about 65 KB) of the hero photo. Pages can pass their own with the layout's `image` prop.
- **Photos** (the hero photo, `botcam.png`) are kept in their original format, and Astro compresses them to WebP at build time. For a photo project cover, set `isPhoto: true` in `projects.ts`. The hero photo is resized to 480px with a 2x version for retina screens.
- **About logos** are processed like Astro's `<Image>`: PNGs become WebP, SVGs pass through unchanged.

## Deployment

The production URL (`https://ronakhingonia.vercel.app`) is set as `site` in `astro.config.mjs` and is used to build absolute links such as the `og:image` URL. Update it if the domain changes.

Vercel builds the site with the settings in `vercel.json`: `bun install --frozen-lockfile`, then `bun run build`, serving `dist/`. Commit `bun.lock` whenever dependencies change.
