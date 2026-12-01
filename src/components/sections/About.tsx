import type { AboutContent, Skill } from "../../data/about";
import type { PageImage } from "../../lib/images";

const noteClass = "text-sm text-gray-500 dark:text-gray-400 italic";
const ruleClass = "border-gray-300 dark:border-gray-700";

const Logo = ({
  image,
  alt,
  className,
}: {
  image: PageImage;
  alt: string;
  className: string;
}) => (
  <img
    src={image.src}
    width={image.width}
    height={image.height}
    alt={alt}
    loading="lazy"
    decoding="async"
    className={className}
  />
);

/** One tool: name, optional (note) and optional logo, which may be a link. */
const SkillItem = ({ name, note, logo }: Skill) => {
  const image = logo && (
    <Logo
      image={logo.image}
      alt={logo.alt}
      className={`inline-block align-middle ${logo.className}`}
    />
  );
  return (
    <li>
      <span>{name}</span>
      {note && (
        <>
          {" "}
          <span className={noteClass}>({note})</span>
        </>
      )}
      {logo && (
        <>
          {" "}
          {logo.href ? (
            <a href={logo.href} target="_blank" rel="noopener noreferrer">
              {image}
            </a>
          ) : (
            <span>{image}</span>
          )}
        </>
      )}
    </li>
  );
};

const About = ({
  greeting,
  intro,
  passion,
  skillsHeading,
  skills,
  now,
  interest,
  education,
  closing,
}: AboutContent) => (
  <div id="about" className="px-1 mb-24">
    {/* Intro and tools, with the "Now" card beside them (below on phones) */}
    <div className="flex flex-col md:flex-row justify-between">
      <div className="max-sm:w-full md:w-4/5 mr-20 p-4 leading-normal">
        <h2 className="mb-2 text-2xl font-bold tracking-tight">{greeting}</h2>
        <p className="mb-3 text-gray-600 dark:text-gray-400">{intro}</p>
        <p className="mb-3 text-gray-500 dark:text-gray-400">{passion}</p>
        <p className="mb-2">{skillsHeading}</p>
        <ul className="list-disc pl-5 space-y-1">
          {skills.map((skill) => (
            <SkillItem key={skill.name} {...skill} />
          ))}
        </ul>
      </div>

      <div className="md:w-1/4 h-40 mt-8 p-5 border border-gray-500 rounded-lg shadow-sm">
        <div className="flex items-center justify-between mb-2">
          <p className="text-gray-600 dark:text-gray-400">{now.title}</p>
          {/* Pulsing "live" dot */}
          <div className="relative inline-flex">
            <span className="animate-ping motion-reduce:animate-none absolute inline-flex h-2 w-2 rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
          </div>
        </div>
        <p className="mb-3 text-[9px] text-gray-400">{now.question}</p>
        <p className="text-xs text-gray-500 dark:text-gray-400">{now.status}</p>
      </div>
    </div>

    <div className="mt-16 sm:mt-4 pb-6 text-center">
      <hr className="dark:border-gray-700" />
      <p className="mt-4 mb-6">
        {interest.text}{" "}
        <span className="bg-[linear-gradient(214deg,#ff4500,#ff7300)] bg-clip-text text-transparent">
          {interest.book}
        </span>
        . {interest.prompt}{" "}
        <a href={interest.url} className="underline">
          {interest.url}
        </a>
        ♥.
      </p>
      <hr className="dark:border-gray-700" />
    </div>

    {education.map((entry) => (
      <div
        key={entry.school}
        className={`flex justify-between w-full min-h-40 mt-8 xl:mt-2 border ${ruleClass} rounded-lg shadow-sm`}
      >
        <div className="p-5">
          <h3 className="mb-6 text-xl tracking-tight text-black dark:text-white opacity-90">
            {entry.school}{" "}
            <span className="text-[10px] text-gray-500 dark:text-gray-400">
              ({entry.years})
            </span>
          </h3>
          <div className="space-y-4 text-sm text-gray-500 dark:text-gray-400">
            {entry.details.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
        </div>
        {/* Zero height, so the rotating logo overflows the card evenly
            instead of making it taller */}
        <div className="h-0 self-center flex justify-center items-center">
          <Logo
            image={entry.logo.image}
            alt={entry.logo.alt}
            className="w-48 object-cover animate-spin-slow motion-reduce:animate-none will-change-transform"
          />
        </div>
      </div>
    ))}

    <div className="flex items-center justify-center mt-12 w-full">
      <hr className={`flex-grow ${ruleClass}`} />
      <p className="text-gray-500 dark:text-gray-400 font-kalam text-center">
        {closing}
      </p>
      <hr className={`flex-grow ${ruleClass}`} />
    </div>
  </div>
);

export default About;
