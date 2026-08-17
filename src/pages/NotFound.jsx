import { Link } from 'react-router-dom';
import './NotFound.css';

function NotFound() {
  return (
    <section className="not-found-page">
      <div className="container">
        <h1>404</h1>
        <h2>Page Not Found</h2>
        <p>The page you&rsquo;re looking for doesn&rsquo;t exist or has moved.</p>
        <Link className="btn btn-primary" to="/Home">
          Back to Home
        </Link>
      </div>
    </section>
  );
}

export default NotFound;
