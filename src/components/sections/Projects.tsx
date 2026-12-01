import type { Project } from "../../data/projects";
import ProjectCard from "../ui/ProjectCard";
import SectionHeading from "../ui/SectionHeading";

const Projects = ({ projects }: { projects: Project[] }) => (
  <div className="container mx-auto py-8" id="projects">
    <SectionHeading title="Personal Projects" />

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      {projects.map((project) => (
        <ProjectCard key={project.title} project={project} />
      ))}
    </div>

    {/* Bottom HR */}
    <div className="flex items-center justify-center mt-6 w-full">
      <hr className="flex-grow border-gray-300" />
    </div>
  </div>
);

export default Projects;
