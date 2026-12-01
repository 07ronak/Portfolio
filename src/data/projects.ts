import type { ImageMetadata } from "astro";
import { compressedPhoto, originalImage, type PageImage } from "../lib/images";

// Screenshots are lossless WebP and served as-is; botcam.png is a photo that
// Astro compresses at build time (`isPhoto`). See src/lib/images.ts.
import airbnb from "../assets/images/projects/airbnb.webp";
import bookIt from "../assets/images/projects/book-it.webp";
import botcam from "../assets/images/projects/botcam.png";
import gameVault from "../assets/images/projects/game-vault.webp";
import memento from "../assets/images/projects/memento.webp";
import portfolio from "../assets/images/projects/portfolio.webp";
import simon from "../assets/images/projects/simon.webp";
import youtubeLogo from "../assets/images/projects/youtube-logo.svg";

/**
 * How a project action is styled:
 * - `demo`: bordered "Live Demo"-style link
 * - `resource`: like `demo`, in italics
 * - `compact`: small italic link (used when a card has several)
 * - `note`: italic text, no icon, not a link
 * - `current`: green badge for the site you're looking at
 */
export type ProjectActionStyle =
  | "demo"
  | "resource"
  | "compact"
  | "note"
  | "current";

export interface ProjectAction {
  label: string;
  /** Rendered as a link (new tab) when set, otherwise as plain text. */
  href?: string;
  style: ProjectActionStyle;
}

export interface ProjectTag {
  label: string;
  /** Tailwind background + text color classes for the pill. */
  className: string;
}

interface ProjectBase<TImage> {
  title: string;
  /** Optional underlined lead-in shown right before the description. */
  lead?: string;
  description: string;
  image: TImage;
  /** Photos are re-encoded as lossy WebP; everything else is served as stored. */
  isPhoto?: boolean;
  imageAlt: string;
  /** Extra classes and inline aspect ratio for the cover image. */
  imageClassName: string;
  imageAspectRatio?: string;
  /** Where clicking the cover image goes (opens in a new tab). Omit for a plain image. */
  imageHref?: string;
  repository: string;
  actions: ProjectAction[];
  /** Wrapper classes when a card has several actions side by side. */
  actionsClassName?: string;
  tags: ProjectTag[];
}

type ProjectSource = ProjectBase<ImageMetadata>;
export type Project = ProjectBase<PageImage>;

const projects: ProjectSource[] = [
  {
    title: "Book It",
    description:
      "A Production-Grade Full Stack experience booking application with secure payment flow, real-time availability tracking, and promo code support.",
    image: bookIt,
    imageAlt: "bookit image",
    imageClassName: "w-full",
    imageHref: "https://book-it-pearl-ten.vercel.app/experiences",
    repository: "https://github.com/07ronak/book-it",
    actions: [
      {
        label: "Live Demo",
        href: "https://book-it-pearl-ten.vercel.app/experiences",
        style: "demo",
      },
    ],
    tags: [
      { label: "Next.js", className: "bg-black text-white" },
      { label: "TypeScript", className: "bg-blue-700 text-white" },
      { label: "Node + Express.js", className: "bg-gray-200 text-gray-700" },
      { label: "tailwind", className: "bg-blue-300 text-gray-700" },
      { label: "Neon.tech", className: "bg-[#00E599] text-black" },
      { label: "Postgres", className: "bg-[#336791] text-white" },
      { label: "Prisma", className: "bg-[#2D3748] text-[#56BFA1]" },
    ],
  },
  {
    title: "botCam",
    lead: "Convert your phone camera into a wireless WebCam for PC ",
    description:
      "Engineered using WebRTC over UDP for secure peer-to-peer connection with high-quality video streaming. Features a secure WebSocket signaling server built in Node.js for seamless device discovery and connection setup.",
    image: botcam,
    isPhoto: true,
    imageAlt: "botCam",
    imageClassName: "w-full h-auto object-cover",
    imageAspectRatio: "1895/893",
    imageHref: "https://github.com/07ronak/botCam",
    repository: "https://github.com/07ronak/botCam",
    actionsClassName: "flex gap-2 flex-wrap",
    actions: [
      {
        label: "Demo.mp4",
        href: "https://drive.google.com/file/d/1jfcuFZR173rTwtnF3kft4nKyfTsL5R1M/view?usp=sharing",
        style: "compact",
      },
      {
        label: "How-To-Use-Guide",
        href: "https://drive.google.com/file/d/16SYci-jLbIGVZU8-GxztiMKoBJg4I2H-/view?usp=drive_link",
        style: "compact",
      },
      {
        label: "Working flow",
        href: "https://drive.google.com/file/d/1RpqZlUHNNrSAZe9hBbw8KgeZnfBDCSS9/view?usp=drive_link",
        style: "compact",
      },
    ],
    tags: [
      { label: "WebRTC", className: "bg-orange-500 text-gray-700" },
      { label: "Node.js", className: "bg-green-600 text-gray-700" },
      { label: "WebSocket", className: "bg-purple-600 text-black" },
      { label: "Google STUN", className: "bg-red-500 text-white" },
      { label: "P2P", className: "bg-indigo-600 text-white" },
    ],
  },
  {
    title: "YouTube Clone",
    description:
      "A serverless video sharing platform built on Google Cloud Platform that enables authenticated users to upload videos, automatically processes them to 360p resolution, and allows public streaming without using YouTube APIs directly.",
    image: youtubeLogo,
    imageAlt: "YouTube Clone",
    // The logo's dark wordmark needs a light panel in dark mode
    imageClassName: "w-full h-auto object-contain dark:bg-gray-100",
    imageAspectRatio: "1895/893",
    imageHref: "https://yt-web-client-368875372157.us-central1.run.app/",
    repository: "https://github.com/07ronak/YouTube-clone",
    actionsClassName: "flex gap-2",
    actions: [
      {
        label: "Architecture Dataflow",
        href: "https://drive.google.com/file/d/15PsML1ijhhbY9Id2rCesrg2cuUyEHCOc/view",
        style: "resource",
      },
      {
        label: "Live Demo",
        href: "https://yt-web-client-368875372157.us-central1.run.app/",
        style: "demo",
      },
    ],
    tags: [
      { label: "Next.js", className: "bg-black text-white" },
      { label: "Firebase", className: "bg-yellow-500 text-gray-700" },
      { label: "GCP", className: "bg-blue-500 text-white" },
      { label: "Docker", className: "bg-blue-600 text-white" },
      { label: "TypeScript", className: "bg-blue-700 text-white" },
    ],
  },
  {
    title: "GameVault",
    description:
      "A comprehensive game hub allowing users to explore detailed game information. Built with the RAWG.io API, the platform offers advanced filtering options to sort games by various criteria.",
    image: gameVault,
    imageAlt: "gamevault image",
    imageClassName: "w-full",
    imageHref: "https://game-vault-jet.vercel.app/",
    repository: "https://github.com/07ronak/Game-Vault",
    actions: [
      {
        label: "Live Demo",
        href: "https://game-vault-jet.vercel.app/",
        style: "demo",
      },
    ],
    tags: [
      { label: "React", className: "bg-[#61DBFB] text-gray-700" },
      { label: "Chakra UI", className: "bg-teal-400 text-gray-700" },
      { label: "Bootstrap", className: "bg-purple-500 text-gray-700" },
    ],
  },
  {
    title: "Portfolio Page",
    description:
      "A sleek portfolio highlighting my current work, the tools I use for web development, recently deployed projects, and seamless access to my social media links.",
    image: portfolio,
    imageAlt: "Portfolio",
    imageClassName: "w-full",
    repository: "https://github.com/07ronak/Portfolio",
    actions: [{ label: "You are already here :)", style: "current" }],
    tags: [
      { label: "Astro", className: "bg-[#F4911E] text-gray-700" },
      { label: "tailwind", className: "bg-blue-300 text-gray-700" },
      { label: "javascript", className: "bg-yellow-300 text-gray-700" },
      { label: "Search Engine Optimization", className: "bg-black text-white" },
    ],
  },
  {
    title: "Airbnb Clone",
    description:
      "A FS project that allows users to filter resorts based on prominent features and view details like price and location on an interactive map. It uses GraphHopper's geocoding for location services and MongoDB Atlas for data storage. Users can log in, sign up, leave reviews or create one. Owners can delete one or edit details.",
    image: airbnb,
    imageAlt: "Airbnb clone",
    imageClassName: "w-full",
    imageHref: "https://airbnb-clone-1-za17.onrender.com/listing",
    repository: "https://github.com/07ronak/AirBNB-Clone",
    actionsClassName: "flex gap-1",
    actions: [
      { label: "Note: link may take a few moments to load", style: "note" },
      {
        label: "Live Demo",
        href: "https://airbnb-clone-1-za17.onrender.com/listing",
        style: "demo",
      },
    ],
    tags: [
      { label: "Expessjs", className: "bg-gray-200 text-gray-700" },
      { label: "EJS", className: "bg-lime-300 text-gray-700" },
      { label: "MongoDB", className: "bg-green-300 text-gray-700" },
      { label: "javascript", className: "bg-yellow-300 text-gray-700" },
      { label: "MAP Services", className: "bg-green-600 text-white" },
    ],
  },
  {
    title: "Memory Game",
    description:
      "This game features 16 upside-down cards that players need to match into 8 pairs to win. Designed as a Progressive Web App (PWA), it offers offline functionality and is deployed on Firebase for seamless access and performance.",
    image: memento,
    imageAlt: "Memory Game",
    imageClassName: "w-full",
    imageHref: "https://memento-edd64.web.app/",
    repository: "https://github.com/07ronak/MemoryGame1",
    actions: [
      {
        label: "Live Demo",
        href: "https://memento-edd64.web.app/",
        style: "demo",
      },
    ],
    tags: [
      { label: "React", className: "bg-[#61DBFB] text-gray-700" },
      { label: "Firebase", className: "bg-red-500 text-gray-700" },
      { label: "PWA", className: "bg-blue-800 text-gray-200" },
      { label: "mini-project", className: "bg-gray-200 text-gray-700" },
    ],
  },
  {
    title: "Simon Says Game",
    description:
      "After the game starts, a random card flashes, and you need to repeat the sequence shown. With each new card, the sequence gets longer, and you must remember all the previous cards plus the new one.",
    image: simon,
    imageAlt: "Simon game",
    imageClassName: "w-full object-fill",
    imageHref: "https://simon-says-game-ecru-alpha.vercel.app/",
    repository: "https://github.com/07ronak/Simon-Says-Game",
    actions: [
      {
        label: "Live Demo",
        href: "https://simon-says-game-ecru-alpha.vercel.app/",
        style: "demo",
      },
    ],
    tags: [
      { label: "javascript", className: "bg-yellow-300 text-gray-700" },
      { label: "mini-project", className: "bg-gray-200 text-gray-700" },
    ],
  },
];

/** Projects with their cover images resolved to final URLs at build time. */
export function getProjects(): Promise<Project[]> {
  return Promise.all(
    projects.map(async (project) => ({
      ...project,
      image: project.isPhoto
        ? await compressedPhoto(project.image)
        : originalImage(project.image),
    })),
  );
}
