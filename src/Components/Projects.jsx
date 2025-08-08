import ProjectCard from "./Project-card";
import { projects } from "../Data/Projects";

function Projects() {
  return (
    <div>
      <h1 className="text-5xl md:text-7xl font-bold">Projects</h1>
      <section className="py-12 px-4 lg:px-20">
        <h2 className="text-4xl font-bold text-center mb-8">My Projects</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <ProjectCard key={index} {...project} />
          ))}
        </div>
      </section>
    </div>
  );
}

export default Projects;
