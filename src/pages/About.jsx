import Skills from '../components/Skills';
import './About.css';

const SKILLS = [
  'C++, Java & JavaScript',
  'React, Node.js & Express',
  'MongoDB & Mongoose',
  'Socket.io (Real-time Apps)',
  'Git, GitHub & Docker',
  'Data Structures & Algorithms',
];

function About() {
  return (
    <section className="about" aria-labelledby="about-heading">
      <div className="container about-div">
        <div className="about-text">
          <h2 id="about-heading">About Me</h2>
          <p>
            I&rsquo;m a third-year Computer Science undergraduate at the
            National Institute of Technology, Warangal, with a passion for
            full-stack development. I enjoy building complete,
            production-style applications &mdash; real-time features,
            authentication, and database design &mdash; using the MERN stack,
            TypeScript, and Socket.io.
          </p>
          <p>
            When I&rsquo;m not coding, I&rsquo;m solving problems on LeetCode
            and Codeforces (800+ solved across platforms) or exploring new
            frameworks in hackathons.
          </p>
          <h3>Skills</h3>
          <Skills skills={SKILLS} />
        </div>
      </div>
    </section>
  );
}

export default About;
