import { ExternalLink } from "lucide-react";
import GithubIcon from "./GithubIcon";
import type {
  Project,
  ProjectAction,
  ProjectActionStyle,
} from "../../data/projects";

const actionStyles: Record<
  ProjectActionStyle,
  { className: string; iconSize?: number }
> = {
  demo: {
    className:
      "ml-2 text-sm text-gray-500 dark:text-gray-400 border border-gray-400 dark:border-gray-600 px-2 py-1 rounded-sm flex items-center gap-1",
    iconSize: 16,
  },
  resource: {
    className:
      "ml-2 text-sm text-gray-500 dark:text-gray-400 italic border border-gray-400 dark:border-gray-600 px-2 py-1 rounded-sm flex items-center gap-1",
    iconSize: 16,
  },
  compact: {
    className:
      "text-xs text-gray-500 dark:text-gray-400 italic border border-gray-400 dark:border-gray-600 px-2 py-1 rounded-sm flex items-center gap-1",
    iconSize: 12,
  },
  note: {
    className:
      "ml-2 text-sm text-gray-500 dark:text-gray-400 italic border border-gray-400 dark:border-gray-600 px-2 py-1 rounded-sm",
  },
  current: {
    className:
      "ml-2 text-sm text-green-600 dark:text-green-400 italic border border-green-600 dark:border-green-400 px-2 py-1 rounded-sm flex items-center gap-1",
    iconSize: 16,
  },
};

const Action = ({ label, href, style }: ProjectAction) => {
  const { className, iconSize } = actionStyles[style];
  const content = (
    <>
      {iconSize && <ExternalLink size={iconSize} />}
      {label}
    </>
  );

  return href ? (
    <a href={href} target="_blank" className={className}>
      {content}
    </a>
  ) : (
    <span className={className}>{content}</span>
  );
};

const ProjectCard = ({ project }: { project: Project }) => {
  const actions = project.actions.map((action) => (
    <Action key={action.label} {...action} />
  ));

  const cover = (
    <img
      className={project.imageClassName}
      src={project.image.src}
      width={project.image.width}
      height={project.image.height}
      alt={project.imageAlt}
      loading="lazy"
      decoding="async"
      style={
        project.imageAspectRatio
          ? { aspectRatio: project.imageAspectRatio }
          : undefined
      }
    />
  );

  return (
    <div className="rounded-sm overflow-hidden shadow-lg dark:bg-gray-900/60 dark:ring-1 dark:ring-white/10">
      {project.imageHref ? (
        <a href={project.imageHref} target="_blank">
          {cover}
        </a>
      ) : (
        cover
      )}
      <div className="px-6 py-4">
        <div className="font-bold text-xl mb-2 text-gray-700 dark:text-gray-200">
          {project.title}
        </div>
        <p className="text-gray-700 dark:text-gray-300 text-base mb-6">
          {project.lead && <u>{project.lead}</u>}
          {project.description}
        </p>
        <div className="flex items-center justify-between">
          <a
            href={project.repository}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.title} on GitHub`}
            className="dark:text-gray-100"
          >
            <GithubIcon className="w-[29px] h-9" />
          </a>
          {project.actionsClassName ? (
            <div className={project.actionsClassName}>{actions}</div>
          ) : (
            actions
          )}
        </div>
      </div>
      <div className="px-6 pt-4 pb-2">
        {project.tags.map((tag) => (
          <span
            key={tag.label}
            className={`inline-block ${tag.className} rounded-full px-3 py-1 text-sm font-semibold mr-2 mb-2`}
          >
            {`#${tag.label}`}
          </span>
        ))}
      </div>
    </div>
  );
};

export default ProjectCard;
