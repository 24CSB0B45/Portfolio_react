import './Skills.css';

function Skills({ skills }) {
  return (
    <ul className="skills-list">
      {skills.map((skill) => (
        <li key={skill}>{skill}</li>
      ))}
    </ul>
  );
}

export default Skills;
