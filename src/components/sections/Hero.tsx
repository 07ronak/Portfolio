import { Fragment } from "react";
import type { HeroContent } from "../../data/hero";

const gradientText =
  "bg-[linear-gradient(214deg,#ff285c,#b010fb)] bg-clip-text text-transparent";

const Hero = ({
  name,
  role,
  company,
  photo,
  photoAlt,
  socialLinks,
}: HeroContent) => (
  <>
    <hr className="max-sm:hidden dark:border-gray-700" />
    {/* Below md the hero sits lower on the screen. On phones the photo is
        hidden and the hero fills most of the first screen, so the About
        section starts near the bottom of it */}
    <section
      id="home"
      className="pt-12 md:pt-24 pb-52 max-md:mt-[20svh] max-sm:min-h-[62svh]"
    >
      <div className="container mx-auto px-8 flex flex-col md:flex-row justify-between items-center">
        <div className="space-y-2 mb-8 md:mb-0">
          {/* Name in Lora semibold; the role line in the default font, medium */}
          <h1 className="text-2xl font-medium">
            <span className="font-hero font-semibold">{name},</span> <br />
            {role}{" "}
            <span className="inline-block">
              <a href={company.href} target="_blank" className={gradientText}>
                {company.label}
              </a>
            </span>
          </h1>
          <div className="space-x-3">
            {socialLinks.map((link) => (
              // The space after each link keeps the original gap between them
              <Fragment key={link.href}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-lg text-black dark:text-white opacity-70"
                >
                  {link.label}
                </a>{" "}
              </Fragment>
            ))}
          </div>
        </div>

        {/* Photo: hidden on phones, centered below the text on small tablets,
            and beside it from md up, filling the space next to the text (up to
            30rem) and nudged right into the page margin */}
        <div className="max-sm:hidden w-full md:flex-1 flex justify-center md:justify-end">
          <img
            src={photo.src}
            srcSet={photo.srcSet}
            width={photo.width}
            height={photo.height}
            alt={photoAlt}
            loading="eager"
            decoding="async"
            className="w-full max-w-120 h-auto object-cover object-center [clip-path:circle()] md:relative md:left-[5.7rem]"
          />
        </div>
      </div>
    </section>
  </>
);

export default Hero;
