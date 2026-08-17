import { useState } from 'react';
import { Link } from 'react-router-dom';
import TechStack from './TechStack';
import './ProjectCard.css';

function ProjectCard({ id, title, description, image, techStack, codeLink, demoLink, features }) {
  const [showDetails, setShowDetails] = useState(false);

  return (
    <article className="project-card">
      <img src={image} alt={`Screenshot of ${title}`} width="400" height="220" />
      <div className="project-card-body">
        <h3>{title}</h3>
        <p>{description}</p>

        <TechStack techStack={techStack} />

        {showDetails && (
          <ul className="project-features">
            {features.slice(0, 3).map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        )}

        <div className="project-card-actions">
          <button
            type="button"
            className="btn btn-outline btn-small"
            aria-expanded={showDetails}
            onClick={() => setShowDetails((prev) => !prev)}
          >
            {showDetails ? 'Hide Details' : 'View Details'}
          </button>
          <Link to={`/projects/${id}`} className="btn btn-primary btn-small">
            Full Page
          </Link>
        </div>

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
    </article>
  );
}

export default ProjectCard;
