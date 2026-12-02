import { ExternalLink, GitFork, Scale, Star, Tag } from "lucide-react";
import { repoName, type Project } from "../../data/projects";
import GithubIcon from "./GithubIcon";

/** 1234 -> "1.2K", so large counts stay short. */
const formatCount = (n: number) =>
  new Intl.NumberFormat("en", { notation: "compact" }).format(n);

const statClass = "inline-flex items-center gap-1.5";

/**
 * One project in the list: repo name (with any extra links on the right),
 * a short description, the tools, and the stars, forks and license, with a
 * small thumbnail on the right (from 1024px up).
 *
 * The whole box links to the GitHub repo: the title link stretches over it
 * (`after:inset-0`), and the extra links sit above that, so each stays
 * separately clickable without nesting links.
 */
const ProjectCard = ({ project }: { project: Project }) => {
  const name = repoName(project);
  const contain = project.imageFit === "contain";
  return (
    <article className="relative flex gap-6 rounded-xl border border-gray-200 dark:border-gray-800 p-6 transition-colors hover:border-gray-400 hover:bg-white/50 dark:hover:border-gray-600 dark:hover:bg-white/[0.03] focus-within:border-gray-400 dark:focus-within:border-gray-600">
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
          <h3 className="flex min-w-0 items-center gap-2.5 text-xl font-semibold text-gray-900 dark:text-stone-200">
            <GithubIcon className="w-5 h-5 shrink-0 text-gray-500 dark:text-gray-400" />
            <a
              href={project.repository}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${name} on GitHub (opens in a new tab)`}
              className="min-w-0 break-words after:absolute after:inset-0 after:rounded-xl focus-visible:outline-none"
            >
              {name}
            </a>
          </h3>

          {project.links && project.links.length > 0 && (
            // Above the box-wide link, so these stay clickable on their own
            <div className="relative z-10 flex flex-wrap gap-2">
              {project.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md border border-gray-300 dark:border-gray-700 px-2.5 py-1 text-sm text-gray-600 dark:text-gray-300 transition-colors hover:border-gray-500 hover:text-gray-900 dark:hover:border-gray-500 dark:hover:text-stone-200"
                >
                  {link.label}
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              ))}
            </div>
          )}
        </div>

        <p className="mt-3 text-base leading-relaxed text-gray-600 dark:text-gray-400">
          {project.description}
        </p>

        {/* Pushed to the bottom, so it lines up with the thumbnail's bottom */}
        <div className="mt-auto pt-5 flex flex-wrap items-center justify-between gap-x-8 gap-y-3 text-sm text-gray-500 dark:text-gray-400">
          <p className="flex items-start gap-2">
            <Tag className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
            <span>
              <span className="sr-only">Tools: </span>
              {project.tools.join(" · ")}
            </span>
          </p>

          <div className="flex items-center gap-5">
            {project.stars > 0 && (
              <span className={statClass} title={`${project.stars} stars`}>
                <Star className="w-4 h-4" aria-hidden="true" />
                {formatCount(project.stars)}
                <span className="sr-only"> stars</span>
              </span>
            )}
            {project.forks > 0 && (
              <span className={statClass} title={`${project.forks} forks`}>
                <GitFork className="w-4 h-4" aria-hidden="true" />
                {formatCount(project.forks)}
                <span className="sr-only"> forks</span>
              </span>
            )}
            <span className={statClass} title={`${project.license} license`}>
              <Scale className="w-4 h-4" aria-hidden="true" />
              {project.license}
              <span className="sr-only"> license</span>
            </span>
          </div>
        </div>
      </div>

      {/* Small preview from 1024px up (narrower screens need the room for
          text); decorative, the text says what the project is */}
      <div
        className={`hidden lg:block w-52 shrink-0 self-start aspect-[16/10] overflow-hidden rounded-lg border border-gray-200 dark:border-gray-800 ${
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
            contain ? "object-contain p-4" : "object-cover object-top"
          }`}
        />
      </div>
    </article>
  );
};

export default ProjectCard;
