import type { AboutContent, Chip, ChipGroup, ToolIcon } from "../../data/about";
import type { PageImage } from "../../lib/images";

const ruleClass = "border-gray-300 dark:border-gray-700";

const chipStyles = {
  primary: {
    chip: "px-3 py-1 text-sm font-medium border-gray-300 dark:border-gray-700 bg-white/70 dark:bg-gray-900/60 text-gray-800 dark:text-stone-200",
    icon: "w-4 h-4",
  },
  secondary: {
    chip: "px-2.5 py-0.5 text-xs border-gray-300 dark:border-gray-700 text-gray-600 dark:text-gray-400",
    icon: "w-3.5 h-3.5",
  },
};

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

/** Renders `*italic*` and `**bold**` inside a line of text. */
const RichText = ({ text }: { text: string }) => (
  <>
    {text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/).map((part, i) =>
      part.startsWith("**") ? (
        <strong key={i} className="font-semibold">
          {part.slice(2, -2)}
        </strong>
      ) : part.startsWith("*") ? (
        <em key={i}>{part.slice(1, -1)}</em>
      ) : (
        part
      ),
    )}
  </>
);

/**
 * A tool's icon, with its dark-mode version if there is one. Without an icon
 * file it shows an empty dashed slot of the same size, so adding the file
 * later doesn't shift anything.
 */
const ChipIcon = ({ icon, size }: { icon?: ToolIcon; size: string }) => {
  if (!icon) {
    return (
      <span
        aria-hidden="true"
        className={`${size} shrink-0 rounded-full border border-dashed border-gray-300 dark:border-gray-600`}
      />
    );
  }
  const className = `${size} shrink-0 object-contain`;
  return icon.dark ? (
    <>
      <Logo image={icon.light} alt="" className={`${className} dark:hidden`} />
      <Logo
        image={icon.dark}
        alt=""
        className={`${className} hidden dark:block`}
      />
    </>
  ) : (
    <Logo image={icon.light} alt="" className={className} />
  );
};

type ResolvedChip = Chip & { iconImage?: ToolIcon };

/** One chip: optional icon, name and muted note; a link when it has `href`. */
const ChipItem = ({
  chip,
  style,
  icons,
}: {
  chip: ResolvedChip;
  style: ChipGroup["style"];
  icons: boolean;
}) => {
  const { chip: chipClass, icon: iconSize } = chipStyles[style];
  const content = (
    <>
      {icons && <ChipIcon icon={chip.iconImage} size={iconSize} />}
      {chip.name}
      {chip.note && (
        <span className="text-xs font-normal italic text-gray-500 dark:text-gray-400">
          {chip.note}
        </span>
      )}
    </>
  );
  const className = `inline-flex items-center gap-1.5 rounded-full border ${chipClass}`;
  return (
    <li>
      {chip.href ? (
        <a
          href={chip.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${chip.name} (opens in a new tab)`}
          // Hover: the border darkens. Keyboard focus shows an outline.
          className={`${className} transition-colors hover:border-gray-500 dark:hover:border-gray-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-500`}
        >
          {content}
        </a>
      ) : (
        <span className={className}>{content}</span>
      )}
    </li>
  );
};

/** Group label, e.g. "BACKEND · my main thing". */
const GroupTitle = ({ title, caption }: { title: string; caption: string }) => (
  <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-gray-700 dark:text-gray-300">
    {title}
    <span className="font-normal normal-case tracking-normal text-gray-500 dark:text-gray-400">
      {" "}
      · {caption}
    </span>
  </h3>
);

const Group = ({ title, caption, style, icons, chips }: ChipGroup) => (
  <div>
    <GroupTitle title={title} caption={caption} />
    <ul className="flex flex-wrap gap-2">
      {chips.map((chip) => (
        <ChipItem key={chip.name} chip={chip} style={style} icons={icons} />
      ))}
    </ul>
  </div>
);

const About = ({ greeting, intro, story, groups, education }: AboutContent) => (
  <div id="about" className="px-1 mb-24">
    {/* Intro and story, with the groups below them. From xl up the groups sit
        beside them, aligned to the bottom so both columns end on the same line */}
    <div className="p-4 mb-6 leading-normal xl:grid xl:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] xl:gap-14">
      {/* Text width is capped for comfortable reading */}
      <div className="max-w-3xl text-gray-600 dark:text-gray-400">
        <h2 className="mb-2 font-heading text-2xl font-bold tracking-tight text-black dark:text-gray-200">
          {greeting}
        </h2>
        <p className="mb-6">
          <RichText text={intro} />
        </p>
        <div className="space-y-3">
          {story.map((paragraph) => (
            <p key={paragraph}>
              <RichText text={paragraph} />
            </p>
          ))}
        </div>
      </div>

      <div className="mt-8 xl:mt-0 xl:self-end space-y-6">
        {groups.map((group) => (
          <Group key={group.title} {...group} />
        ))}
      </div>
    </div>

    {education.map((entry) => (
      <div
        key={entry.school}
        className={`flex justify-between w-full min-h-40 mt-8 xl:mt-2 border ${ruleClass} rounded-lg shadow-xs`}
      >
        <div className="p-5">
          <h3 className="mb-6 text-xl leading-7 tracking-tight text-black dark:text-white opacity-90">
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
            className={`w-48 object-cover animate-spin-slow motion-reduce:animate-none will-change-transform ${entry.logo.darkImage ? "dark:hidden" : ""}`}
          />
          {entry.logo.darkImage && (
            <Logo
              image={entry.logo.darkImage}
              alt={entry.logo.alt}
              className="hidden dark:block w-48 object-cover animate-spin-slow motion-reduce:animate-none will-change-transform"
            />
          )}
        </div>
      </div>
    ))}

    <hr className={`mt-12 ${ruleClass}`} />
  </div>
);

export default About;
