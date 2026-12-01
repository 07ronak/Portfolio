import type { ImageMetadata } from "astro";
import bunLogo from "../assets/images/about/bun-logo.svg";
import elysiaLogo from "../assets/images/about/elysia-logo.svg";
import gcpLogo from "../assets/images/about/gcp-logo.png";
import iitgnLogo from "../assets/images/about/iitgn-logo.svg";
import { optimizedImage, type PageImage } from "../lib/images";

interface Logo<TImage> {
  image: TImage;
  alt: string;
  /** Makes the logo a link (opens in a new tab). */
  href?: string;
  /** Tailwind size classes. */
  className: string;
}

export interface Skill<TImage = PageImage> {
  name: string;
  /** Small italic aside shown in parentheses after the name. */
  note?: string;
  logo?: Logo<TImage>;
}

export interface Education<TImage = PageImage> {
  school: string;
  years: string;
  /** One line each, e.g. majors and minors. */
  details: string[];
  /** Rotating logo on the right of the card. */
  logo: { image: TImage; alt: string };
}

export interface AboutContent<TImage = PageImage> {
  greeting: string;
  intro: string;
  passion: string;
  skillsHeading: string;
  skills: Skill<TImage>[];
  /** The "Now" status card. */
  now: { title: string; question: string; status: string };
  /** Paragraph between the rules: `text` <book>. `prompt` <url>♥. */
  interest: { text: string; book: string; prompt: string; url: string };
  education: Education<TImage>[];
  /** Closing line between two rules at the end of the section. */
  closing: string;
}

const about: AboutContent<ImageMetadata> = {
  greeting: "Hi,",
  intro:
    "I'm Ronak Hingonia, a versatile software engineer from Jaipur, India.",
  passion:
    "In a world driven by constant change, I am driven by my passion for new technologies, constantly seeking to understand and contribute to their potential.💪🏻",
  skillsHeading: "My primary tools of choice includes:",
  skills: [
    { name: "JavaScript / TypeScript" },
    { name: "Python" },
    { name: "Go", note: "learning" },
    {
      name: "Google Cloud Platform",
      logo: { image: gcpLogo, alt: "GCP Logo", className: "w-6 h-6" },
    },
    { name: "React/Next" },
    { name: "Astro" },
    {
      name: "Node.js",
      note: "I prefer Bun though",
      logo: {
        image: bunLogo,
        alt: "Bun Logo",
        href: "https://bun.sh/",
        className: "w-6 h-6",
      },
    },
    {
      name: "Express",
      note: "~~ Elysia",
      logo: {
        image: elysiaLogo,
        alt: "Elysia logo",
        href: "https://elysiajs.com/",
        className: "w-5 h-5",
      },
    },
    { name: "NoSQL: MongoDB" },
    { name: "SQL: PostgreSQL + MySQL" },
    { name: "Tailwind" },
  ],
  now: {
    title: "Now",
    question: "What's that?",
    status: "Probably learning something new :)",
  },
  interest: {
    text: "Alongside development, I have a strong interest in Computer & Network Security. Currently revising the online textbook",
    book: "CS 161: Computer Security",
    prompt: "Try giving it a visit:",
    url: "https://textbook.cs161.org/",
  },
  education: [
    {
      school: "Indian Institute of Technology Gandhinagar",
      years: "2020-2024",
      details: [
        "Material Science and Engineering (majors)",
        "Computer Science and Engineering (minors)",
      ],
      logo: { image: iitgnLogo, alt: "IIT-GN Logo" },
    },
  ],
  closing:
    "Feel free to reach out to me if you have any projects in mind, or just to say hello.👋",
};

/** The About section, with its logos processed at build time. */
export async function getAbout(): Promise<AboutContent> {
  return {
    ...about,
    skills: await Promise.all(
      about.skills.map(async ({ logo, ...skill }) =>
        logo
          ? {
              ...skill,
              logo: { ...logo, image: await optimizedImage(logo.image) },
            }
          : skill,
      ),
    ),
    education: await Promise.all(
      about.education.map(async ({ logo, ...entry }) => ({
        ...entry,
        logo: { ...logo, image: await optimizedImage(logo.image) },
      })),
    ),
  };
}
