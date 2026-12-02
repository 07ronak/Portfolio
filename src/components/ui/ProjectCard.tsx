import { ArrowUpRight, ExternalLink, Scale, Star } from "lucide-react";
import { Fragment } from "react";
import { repoName, type Project } from "../../data/projects";
import GitBranchIcon from "./GitBranchIcon";
import GithubIcon from "./GithubIcon";

/** 1234 -> "1.2K", so large counts stay short. */
const formatCount = (n: number) =>
  new Intl.NumberFormat("en", { notation: "compact" }).format(n);

const countClass =
  "inline-flex items-center gap-1.5 text-base font-semibold text-gray-900 dark:text-stone-200";

/**
 * Stars, forks and license. No color: they stand out through weight and size
 * (bold counts in the main text color), with the license a step quieter.
 * Stars and forks show only when above 0.
 */
const Stats = ({
  project,
  className = "",
}: {
  project: Project;
  className?: string;
}) => (
  <p className={`flex flex-wrap items-center gap-x-5 gap-y-2 ${className}`}>
    {project.stars > 0 && (
      <span className={countClass} title={`${project.stars} stars`}>
        <Star className="w-[1.125rem] h-[1.125rem]" aria-hidden="true" />
        {formatCount(project.stars)}
        <span className="sr-only"> stars</span>
      </span>
    )}
    {project.forks > 0 && (
      <span className={countClass} title={`${project.forks} forks`}>
        <GitBranchIcon className="w-[1.125rem] h-[1.125rem]" />
        {formatCount(project.forks)}
        <span className="sr-only"> forks</span>
      </span>
    )}
    <span
      className="inline-flex items-center gap-1.5 text-sm font-medium text-gray-700 dark:text-gray-300"
      title={`${project.license} license`}
    >
      <Scale className="w-4 h-4" aria-hidden="true" />
      {project.license}
      <span className="sr-only"> license</span>
    </span>
  </p>
);

/**
 * One project in the list, stacked top to bottom: repo name, description,
 * stars/forks/license, tools, then any extra links. A small thumbnail sits on
 * the right from 1024px up.
 *
 * The whole entry links to the GitHub repo: the title link stretches over it
 * (`after:inset-0`), and the extra links sit above that, so each stays
 * separately clickable without nesting links.
 */
const ProjectCard = ({ project }: { project: Project }) => {
  const name = repoName(project);
  const contain = project.imageFit === "contain";
  return (
    // No box: the list draws thin lines between projects. On hover (or
    // keyboard focus), the title underlines and an arrow appears.
    <article className="group relative flex items-center gap-12 py-10">
      <div className="min-w-0 flex-1">
        {/* 1. Name */}
        <h3 className="flex items-center gap-2.5 text-xl font-semibold text-gray-900 dark:text-stone-200">
          <GithubIcon className="w-5 h-5 shrink-0 text-gray-500 dark:text-gray-400" />
          <a
            href={project.repository}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${name} on GitHub (opens in a new tab)`}
            className="min-w-0 break-words underline-offset-4 decoration-1 group-hover:underline after:absolute after:inset-0 focus-visible:underline focus-visible:outline-none"
          >
            {name}
          </a>
          <ArrowUpRight
            className="w-5 h-5 shrink-0 text-gray-400 opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100"
            aria-hidden="true"
          />
        </h3>

        {/* 2. What it does */}
        <p className="mt-3 text-base leading-relaxed text-gray-600 dark:text-gray-400">
          {project.description}
        </p>

        {/* 3. Stars, forks and license */}
        <Stats project={project} className="mt-4" />

        {/* 4. Tools */}
        <p className="mt-4 text-sm text-gray-500 dark:text-gray-400">
          <span className="sr-only">Tools: </span>
          {/* Each tool wraps as a whole, never mid-name, and the dot stays
              with the tool before it, so no line starts with a dot */}
          {project.tools.map((tool, i) => (
            <Fragment key={tool}>
              {i > 0 && " "}
              <span className="whitespace-nowrap">
                {tool}
                {i < project.tools.length - 1 && " ·"}
              </span>
            </Fragment>
          ))}
        </p>

        {/* 5. Extra links, above the entry-wide link so each stays clickable */}
        {project.links && project.links.length > 0 && (
          <div className="relative z-10 mt-6 flex flex-wrap gap-2.5">
            {project.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-gray-300 dark:border-gray-700 px-3 py-1.5 text-sm text-gray-600 dark:text-gray-300 transition-colors hover:border-gray-500 hover:text-gray-900 dark:hover:border-gray-500 dark:hover:text-stone-200"
              >
                {link.label}
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            ))}
          </div>
        )}
      </div>

      {/* Small preview from 1024px up (narrower screens need the room for
          text); decorative, the text says what the project is */}
      <div className="hidden lg:block w-60 shrink-0">
        <div
          className={`w-full aspect-[16/10] overflow-hidden rounded-md ring-1 ring-black/5 dark:ring-white/10 ${
            contain ? "bg-white dark:bg-gray-100" : ""
          }`}
        >
          <img
            src={project.image.src}
            srcSet={project.image.srcSet}
            width={project.image.width}
            height={project.image.height}
            alt=""
            loading="lazy"
            decoding="async"
            className={`h-full w-full ${
              contain ? "object-contain p-5" : "object-cover object-top"
            }`}
          />
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;
