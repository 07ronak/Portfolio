import { repoName, type Project } from "../../data/projects";
import ProjectCard from "../ui/ProjectCard";
import SectionHeading from "../ui/SectionHeading";

/** Projects, most-starred first (sorted in src/data/projects.ts). */
const Projects = ({ projects }: { projects: Project[] }) => (
  <div className="container mx-auto py-8" id="projects">
    <SectionHeading title="Projects" />

    {/* One column at a comfortable reading width; thin lines between projects */}
    <ul className="mx-auto max-w-4xl divide-y divide-gray-200 dark:divide-gray-800">
      {projects.map((project) => (
        <li key={repoName(project)}>
          <ProjectCard project={project} />
        </li>
      ))}
    </ul>

    {/* Bottom HR */}
    <div className="flex items-center justify-center mt-6 w-full">
      <hr className="grow border-gray-300" />
    </div>
  </div>
);

export default Projects;
