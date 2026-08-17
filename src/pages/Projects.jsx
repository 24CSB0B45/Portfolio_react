import projects from '../data/projects';
import ProjectCard from '../components/ProjectCard';
import './Projects.css';

function Projects() {
  return (
    <section className="projects" aria-labelledby="projects-heading">
      <div className="container">
        <h2 id="projects-heading">Projects</h2>
        <div className="projects-grid">
          {projects.map((project) => (
            <ProjectCard key={project.id} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
