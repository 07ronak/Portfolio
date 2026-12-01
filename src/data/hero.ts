import profilePhoto from "../assets/images/profile.jpg";
import { optimizedImage, type PageImage } from "../lib/images";
import { site, socialLinks, type SocialLink } from "./site";

export interface HeroContent {
  name: string;
  /** Shown right before the company link. */
  role: string;
  company: { label: string; href: string };
  photo: PageImage;
  photoAlt: string;
  socialLinks: SocialLink[];
}

/** The top section: name, role, social links and profile photo. */
export async function getHero(): Promise<HeroContent> {
  return {
    name: site.author,
    role: "Software engineer at",
    company: { label: ". . . :)", href: "#" },
    // 480px wide on screen, with a 2x version for retina displays
    photo: await optimizedImage(profilePhoto, {
      width: 480,
      densities: [1, 2],
    }),
    photoAlt: site.author,
    socialLinks,
  };
}
