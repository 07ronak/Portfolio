import { getImage } from "astro:assets";
import profilePhoto from "../assets/images/profile.jpg";
import { leetcodeLinks } from "../data/leetcode";
import { site, socialLinks } from "../data/site";

export interface SocialImage {
  /** Root-relative or absolute URL. */
  src: string;
  alt: string;
  width?: number;
  height?: number;
  type?: string;
}

/**
 * Default link-preview image (WhatsApp, LinkedIn, X, ...): a compressed
 * 1200px JPEG of the profile photo. The original is several MB, too large for
 * most link previews; the page itself still shows the original.
 */
export async function getSocialImage(): Promise<SocialImage> {
  const image = await getImage({
    src: profilePhoto,
    width: 1200,
    format: "jpg",
    quality: 80,
  });
  return {
    src: image.src,
    alt: `Photo of ${site.author}`,
    width: Number(image.attributes.width),
    height: Number(image.attributes.height),
    type: "image/jpeg",
  };
}

/** Topics for the profile data. Keep in step with the tools in src/data/about.ts. */
const KNOWS_ABOUT = [
  // Core strengths
  "Backend Development",
  "System Design",
  "Data Structures and Algorithms",
  "Open Source",
  // Backend
  "TypeScript",
  "JavaScript",
  "Go",
  "Python",
  "Node.js",
  "Bun",
  "Express",
  "Elysia",
  "FastAPI",
  "PostgreSQL",
  "MySQL",
  "SQLite",
  "MongoDB",
  "Redis",
  "Docker",
  "Google Cloud Platform",
  // Frontend
  "React",
  "Next.js",
  "Astro",
  "Tailwind CSS",
];

interface ProfileSchemaOptions {
  /** Absolute URL of the page. */
  url: string;
  /** Absolute URL of a photo of the person. */
  imageUrl: string;
  /** Universities, for `alumniOf`. */
  schools: string[];
}

/**
 * Structured data (schema.org JSON-LD) describing the site and its owner, so
 * search engines can connect the name, photo, role and profiles:
 * a WebSite, a ProfilePage, and the Person the page is about.
 * Test changes at https://search.google.com/test/rich-results
 */
export function profileSchema({
  url,
  imageUrl,
  schools,
}: ProfileSchemaOptions) {
  const personId = `${url}#person`;
  const websiteId = `${url}#website`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": websiteId,
        url,
        name: site.author,
        description: site.description,
        inLanguage: "en",
        publisher: { "@id": personId },
      },
      {
        "@type": "ProfilePage",
        "@id": `${url}#profilepage`,
        url,
        name: site.title,
        isPartOf: { "@id": websiteId },
        mainEntity: { "@id": personId },
      },
      {
        "@type": "Person",
        "@id": personId,
        name: site.author,
        url,
        image: imageUrl,
        jobTitle: site.jobTitle,
        address: {
          "@type": "PostalAddress",
          addressLocality: site.location.city,
          addressCountry: site.location.country,
        },
        alumniOf: schools.map((name) => ({
          "@type": "CollegeOrUniversity",
          name,
        })),
        knowsAbout: KNOWS_ABOUT,
        // Profiles elsewhere (not the email link, which isn't a profile)
        sameAs: [
          ...socialLinks
            .filter((link) => link.label !== "Email")
            .map((link) => link.href),
          leetcodeLinks.profile,
        ],
      },
    ],
  };
}

/** Serializes JSON-LD for a <script> tag; escaping `<` keeps `</script>` in text from ending it. */
export const jsonLd = (data: unknown) =>
  JSON.stringify(data).replace(/</g, "\\u003c");
