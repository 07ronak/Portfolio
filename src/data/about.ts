import type { ImageMetadata } from "astro";
import iitgnLogoDark from "../assets/images/about/iitgn-logo.dark.svg";
import iitgnLogo from "../assets/images/about/iitgn-logo.svg";
import { optimizedImage, type PageImage } from "../lib/images";

/** A tool's icon: the normal file, plus an optional dark-mode version. */
export interface ToolIcon {
  light: PageImage;
  dark?: PageImage;
}

/** One chip in a group. */
export interface Chip {
  name: string;
  /**
   * Icon file name (without extension) in src/assets/images/tools/, e.g.
   * "nodejs" for nodejs.svg. Groups with `icons: true` show an empty slot
   * until the file exists.
   */
  icon?: string;
  /** Small muted aside inside the chip, e.g. "learning". */
  note?: string;
  /** Makes the chip a link (opens in a new tab). */
  href?: string;
}

/** A labelled row of chips in the right-hand column. */
export interface ChipGroup<TIcon = ToolIcon> {
  title: string;
  /** Short muted text after the title. */
  caption: string;
  /** Primary groups get larger, full-color chips; secondary ones are smaller and muted. */
  style: "primary" | "secondary";
  /** Show an icon (or an empty icon slot) in each chip. */
  icons: boolean;
  chips: (Chip & { iconImage?: TIcon })[];
}

export interface Education<TImage = PageImage> {
  school: string;
  years: string;
  /** One line each, e.g. majors and minors. */
  details: string[];
  /** Rotating logo on the right of the card; `darkImage` replaces it in dark mode. */
  logo: { image: TImage; darkImage?: TImage; alt: string };
}

export interface AboutContent<TImage = PageImage, TIcon = ToolIcon> {
  greeting: string;
  /** Text fields below support *italic* and **bold**. */
  intro: string;
  /** Paragraphs of the open-source story. */
  story: string[];
  groups: ChipGroup<TIcon>[];
  education: Education<TImage>[];
}

const about: AboutContent<ImageMetadata, never> = {
  greeting: "Hi,",
  intro: "I'm Ronak, a **backend-first** software engineer from Jaipur, India.",
  story: [
    "Cut to my LinkedIn About: My habit of asking *why* things work eventually led me to open source.",
    "The more I explored, the more I realized how immensely powerful the open-source community is and how much it has contributed to the world. Today, I am a fan and I love exploring all kinds of open-source projects, understanding what problems they solve and how they solve them.",
    "What fascinates me the most is how people from different parts of the world come together to solve a common problem. And with their combined knowledge and experience, nothing seems impossible.",
    "And that's something I wanted to be a part of. Thus, I work on open-source projects of my own, trying to solve real-world problems and contribute something meaningful back to the community and society.",
  ],
  groups: [
    {
      title: "Backend",
      caption: "my main thing",
      style: "primary",
      icons: true,
      chips: [
        {
          name: "TypeScript",
          icon: "typescript",
          href: "https://www.typescriptlang.org/",
        },
        {
          name: "JavaScript",
          icon: "javascript",
          href: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
        },
        { name: "Go", icon: "go", note: "learning", href: "https://go.dev/" },
        { name: "Python", icon: "python", href: "https://www.python.org/" },
        { name: "Node.js", icon: "nodejs", href: "https://nodejs.org/" },
        { name: "Bun", icon: "bun", href: "https://bun.sh/" },
        { name: "Express", icon: "express", href: "https://expressjs.com/" },
        { name: "Elysia", icon: "elysia", href: "https://elysiajs.com/" },
        {
          name: "FastAPI",
          icon: "fastapi",
          href: "https://fastapi.tiangolo.com/",
        },
        {
          name: "PostgreSQL",
          icon: "postgresql",
          href: "https://www.postgresql.org/",
        },
        { name: "MySQL", icon: "mysql", href: "https://www.mysql.com/" },
        { name: "SQLite", icon: "sqlite", href: "https://www.sqlite.org/" },
        { name: "MongoDB", icon: "mongodb", href: "https://www.mongodb.com/" },
        {
          name: "Redis",
          icon: "redis",
          note: "learning",
          href: "https://redis.io/",
        },
        { name: "Docker", icon: "docker", href: "https://www.docker.com/" },
        {
          name: "Google Cloud",
          icon: "google-cloud",
          href: "https://cloud.google.com/",
        },
      ],
    },
    {
      title: "Frontend",
      caption: "when the job needs it",
      style: "secondary",
      icons: true,
      chips: [
        { name: "React", icon: "react", href: "https://react.dev/" },
        { name: "Next.js", icon: "nextjs", href: "https://nextjs.org/" },
        { name: "Astro", icon: "astro", href: "https://astro.build/" },
        {
          name: "Tailwind CSS",
          icon: "tailwindcss",
          href: "https://tailwindcss.com/",
        },
      ],
    },
    {
      title: "Strengths",
      caption: "what I focus on",
      style: "primary",
      icons: false,
      chips: [
        { name: "Backend Development" },
        { name: "System Design" },
        { name: "Data Structures & Algorithms" },
      ],
    },
  ],
  education: [
    {
      school: "Indian Institute of Technology Gandhinagar",
      years: "2020-2024",
      details: [
        "Material Science and Engineering (majors)",
        "Computer Science and Engineering (minors)",
      ],
      logo: {
        image: iitgnLogo,
        // Same logo with the black text in warm white
        darkImage: iitgnLogoDark,
        alt: "IIT-GN Logo",
      },
    },
  ],
};

/**
 * Tool icons, found by file name in src/assets/images/tools/:
 * `<icon>.svg` (or .png/.webp), plus an optional `<icon>.dark.svg` shown in
 * dark mode instead (for logos that are black, like Next.js or Express).
 */
const iconFiles = import.meta.glob<{ default: ImageMetadata }>(
  "../assets/images/tools/*.{svg,png,webp}",
  { eager: true },
);

const iconFile = (name: string, variant: "" | ".dark") =>
  Object.entries(iconFiles).find(([path]) =>
    new RegExp(`/${name}${variant.replace(".", "\\.")}\\.(svg|png|webp)$`).test(
      path,
    ),
  )?.[1].default;

async function resolveIcon(name?: string): Promise<ToolIcon | undefined> {
  const light = name && iconFile(name, "");
  if (!name || !light) return undefined;
  const dark = iconFile(name, ".dark");
  return {
    light: await optimizedImage(light),
    ...(dark && { dark: await optimizedImage(dark) }),
  };
}

/** The About section, with its icons and logos processed at build time. */
export async function getAbout(): Promise<AboutContent> {
  return {
    ...about,
    groups: await Promise.all(
      about.groups.map(async (group) => ({
        ...group,
        chips: await Promise.all(
          group.chips.map(async (chip) => ({
            ...chip,
            iconImage: group.icons ? await resolveIcon(chip.icon) : undefined,
          })),
        ),
      })),
    ),
    education: await Promise.all(
      about.education.map(async ({ logo, ...entry }) => ({
        ...entry,
        logo: {
          ...logo,
          image: await optimizedImage(logo.image),
          darkImage: logo.darkImage && (await optimizedImage(logo.darkImage)),
        },
      })),
    ),
  };
}
