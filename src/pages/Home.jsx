import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import avatar from '../assets/images/avatar.png';
import './Home.css';

function Home() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return (
      <section className="hero hero-loading" aria-busy="true" aria-live="polite">
        <div className="container">
          <div className="loading-spinner" />
          <p>Loading portfolio&hellip;</p>
        </div>
      </section>
    );
  }

  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="container component-div">
        <img
          className="hero-avatar"
          src={avatar}
          alt="Illustrated avatar of Miryala Avas"
          width="180"
          height="180"
        />
        <div className="hero-text">
          <h1 id="hero-heading">Hi, I&rsquo;m Miryala Avas</h1>
          <p className="hero-subtitle">
            Computer Science undergraduate at NIT Warangal, building
            full-stack MERN applications with real-time features and clean,
            secure architecture.
          </p>
          <div className="hero-actions">
            <Link className="btn btn-primary" to="/projects">
              View My Work
            </Link>
            <Link className="btn btn-outline" to="/contact">
              Get In Touch
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Home;
