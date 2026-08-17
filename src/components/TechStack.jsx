import './TechStack.css';

function TechStack({ techStack }) {
  return (
    <ul className="tech-tags">
      {techStack.map((tech) => (
        <li key={tech}>{tech}</li>
      ))}
    </ul>
  );
}

export default TechStack;
