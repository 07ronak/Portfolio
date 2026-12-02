import type { ImageMetadata } from "astro";
import { optimizedImage, type PageImage } from "../lib/images";

// Thumbnail sources. They're resized at build time (see getProjects), so the
// large originals are never sent to visitors.
import airbnb from "../assets/images/projects/airbnb.webp";
import bookIt from "../assets/images/projects/book-it.webp";
import botcam from "../assets/images/projects/botcam.png";
import gameVault from "../assets/images/projects/game-vault.webp";
import memento from "../assets/images/projects/memento.webp";
import portfolio from "../assets/images/projects/portfolio.webp";
import simon from "../assets/images/projects/simon.webp";
import youtubeLogo from "../assets/images/projects/youtube-logo.svg";

/** An extra link on a project card, shown as a small button (opens in a new tab). */
export interface ProjectLink {
  label: string;
  href: string;
}

interface ProjectBase<TImage> {
  /** Small preview shown beside the text (from 1024px up). */
  image: TImage;
  /** "contain" shows the whole image (for logos); the default crops to fill. */
  imageFit?: "cover" | "contain";
  /** GitHub repository URL. The card links here, and its name is the card title. */
  repository: string;
  /** One or two lines on what it does. */
  description: string;
  /** Tools used, listed after a tag icon. */
  tools: string[];
  /** GitHub stars and forks. Shown only when above 0; projects are sorted by stars. */
  stars: number;
  forks: number;
  /** SPDX license identifier, e.g. "MIT". */
  license: string;
  /** Extra links such as a live demo, shown as buttons. */
  links?: ProjectLink[];
}

export type Project = ProjectBase<PageImage>;

const projects: ProjectBase<ImageMetadata>[] = [
  {
    repository: "https://github.com/07ronak/book-it",
    image: bookIt,
    description:
      "Full-stack experience booking app with a secure payment flow, real-time availability tracking and promo codes.",
    tools: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "Express.js",
      "Tailwind CSS",
      "PostgreSQL",
      "Prisma",
      "Neon",
    ],
    stars: 11,
    forks: 4,
    license: "MIT",
    links: [
      {
        label: "Live Demo",
        href: "https://book-it-pearl-ten.vercel.app/experiences",
      },
    ],
  },
  {
    repository: "https://github.com/07ronak/botCam",
    image: botcam,
    description:
      "Turns your phone camera into a wireless webcam for your PC, over peer-to-peer WebRTC with a Node.js WebSocket signaling server.",
    tools: ["WebRTC", "Node.js", "WebSocket", "Google STUN", "P2P"],
    stars: 0,
    forks: 0,
    license: "MIT",
    links: [
      {
        label: "Demo video",
        href: "https://drive.google.com/file/d/1jfcuFZR173rTwtnF3kft4nKyfTsL5R1M/view?usp=sharing",
      },
      {
        label: "How to use",
        href: "https://drive.google.com/file/d/16SYci-jLbIGVZU8-GxztiMKoBJg4I2H-/view?usp=drive_link",
      },
      {
        label: "Working flow",
        href: "https://drive.google.com/file/d/1RpqZlUHNNrSAZe9hBbw8KgeZnfBDCSS9/view?usp=drive_link",
      },
    ],
  },
  {
    repository: "https://github.com/07ronak/YouTube-clone",
    image: youtubeLogo,
    imageFit: "contain",
    description:
      "Serverless video platform on Google Cloud: upload videos, have them transcoded to 360p automatically, and stream them publicly.",
    tools: ["Next.js", "TypeScript", "Firebase", "Google Cloud", "Docker"],
    stars: 0,
    forks: 0,
    license: "MIT",
    links: [
      {
        label: "Architecture",
        href: "https://drive.google.com/file/d/15PsML1ijhhbY9Id2rCesrg2cuUyEHCOc/view",
      },
      {
        label: "Live Demo",
        href: "https://yt-web-client-368875372157.us-central1.run.app/",
      },
    ],
  },
  {
    repository: "https://github.com/07ronak/Game-Vault",
    image: gameVault,
    description:
      "Game discovery hub built on the RAWG.io API, with detailed game info and advanced filtering and sorting.",
    tools: ["React", "Chakra UI", "Bootstrap"],
    stars: 0,
    forks: 0,
    license: "MIT",
    links: [{ label: "Live Demo", href: "https://game-vault-jet.vercel.app/" }],
  },
  {
    repository: "https://github.com/07ronak/Portfolio",
    image: portfolio,
    description:
      "This website: my portfolio, statically built and SEO-friendly, with light and dark themes.",
    tools: ["Astro", "TypeScript", "Preact", "Tailwind CSS", "Bun"],
    stars: 0,
    forks: 0,
    license: "MIT",
  },
  {
    repository: "https://github.com/07ronak/AirBNB-Clone",
    image: airbnb,
    description:
      "Full-stack rental listings with feature filters, interactive maps, reviews and owner controls. The demo may take a moment to wake up.",
    tools: ["Node.js", "Express.js", "EJS", "MongoDB", "JavaScript"],
    stars: 0,
    forks: 0,
    license: "MIT",
    links: [
      {
        label: "Live Demo",
        href: "https://airbnb-clone-1-za17.onrender.com/listing",
      },
    ],
  },
  {
    repository: "https://github.com/07ronak/MemoryGame1",
    image: memento,
    description:
      "Match 16 face-down cards into 8 pairs. An offline-ready Progressive Web App hosted on Firebase.",
    tools: ["React", "Firebase", "PWA"],
    stars: 0,
    forks: 0,
    license: "MIT",
    links: [{ label: "Live Demo", href: "https://memento-edd64.web.app/" }],
  },
  {
    repository: "https://github.com/07ronak/Simon-Says-Game",
    image: simon,
    description:
      "Repeat the growing sequence of flashing cards; every round adds one more to remember.",
    tools: ["JavaScript"],
    stars: 0,
    forks: 0,
    license: "MIT",
    links: [
      {
        label: "Live Demo",
        href: "https://simon-says-game-ecru-alpha.vercel.app/",
      },
    ],
  },
];

/** Repository name from its URL, e.g. "book-it" for github.com/07ronak/book-it. */
export const repoName = (project: { repository: string }) =>
  new URL(project.repository).pathname.split("/").filter(Boolean).pop() ?? "";

/**
 * Projects sorted by stars, most first. Projects with the same number of
 * stars keep the order they're listed in above.
 */
export async function getProjects(): Promise<Project[]> {
  const sorted = [...projects].sort((a, b) => b.stars - a.stars);
  return Promise.all(
    sorted.map(async (project) => ({
      ...project,
      // Thumbnail: 240px wide on screen, with a 2x version for retina
      image: await optimizedImage(project.image, {
        width: 240,
        densities: [1, 2],
      }),
    })),
  );
}
