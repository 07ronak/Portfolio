/** Site-wide metadata and settings. */
export const site = {
  title: "Ronak Hingonia",
  description: "Full Stack Developer",
  /** Social preview image, served from public/ so its URL never changes. */
  ogImage: "/z11.jpg",
  author: "Ronak Hingonia",
  copyrightYear: 2026,
  welcomeMessage: "159 million million million, was it?",
  /** Formspree endpoint the contact form posts to. */
  contactFormEndpoint: "https://formspree.io/f/mldrnzby",
} as const;

export interface NavLink {
  href: string;
  label: string;
  /** Open in a new tab. */
  newTab?: boolean;
  /** Render in bold in the desktop navigation. */
  emphasized?: boolean;
}

export const navLinks: NavLink[] = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact Me" },
  {
    href: "/documents/Ronak_Hingonia_MasterCV.pdf",
    label: "Master CV",
    newTab: true,
    emphasized: true,
  },
];

export interface SocialLink {
  label: string;
  href: string;
}

export const socialLinks: SocialLink[] = [
  {
    label: "Email",
    href: "https://mail.google.com/mail/?view=cm&fs=1&to=ronakhingonia1@gmail.com",
  },
  { label: "Github", href: "https://github.com/07ronak" },
  { label: "Linkedin", href: "https://www.linkedin.com/in/ronakhingonia" },
  { label: "Twitter", href: "https://x.com/07ronak1" },
];
