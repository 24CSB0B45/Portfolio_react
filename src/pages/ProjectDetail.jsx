import { Link, useParams } from 'react-router-dom';
import projects from '../data/projects';
import TechStack from '../components/TechStack';
import './ProjectDetail.css';

function ProjectDetail() {
  const { projectId } = useParams();
  const project = projects.find((item) => item.id === projectId);

  if (!project) {
    return (
      <section className="project-detail not-found">
        <div className="container">
          <h2>Project Not Found</h2>
          <p>We couldn&rsquo;t find a project matching &ldquo;{projectId}&rdquo;.</p>
          <Link className="btn btn-primary" to="/projects">
            Back to Projects
          </Link>
        </div>
      </section>
    );
  }

  const { title, description, image, techStack, codeLink, demoLink, features } = project;

  return (
    <section className="project-detail" aria-labelledby="detail-heading">
      <div className="container">
        <Link className="back-link" to="/projects">
          &larr; Back to Projects
        </Link>

        <div className="project-detail-grid">
          <img src={image} alt={`Screenshot of ${title}`} className="project-detail-image" />

          <div>
            <h2 id="detail-heading">{title}</h2>
            <p className="project-detail-description">{description}</p>

            <TechStack techStack={techStack} />

            <h3>Key Features</h3>
            <ul className="project-detail-features">
              {features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>

            <div className="project-links">
              <a href={codeLink} aria-label={`View ${title} source code on GitHub`}>
                Code
              </a>
              {demoLink && (
                <a href={demoLink} aria-label={`View ${title} live demo`}>
                  Live Demo
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProjectDetail;
