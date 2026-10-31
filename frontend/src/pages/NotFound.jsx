import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <div className="page">
      <div className="container state-message">
        <h1 style={{ marginBottom: 10 }}>Page not found</h1>
        <p style={{ marginBottom: 20 }}>The page you're looking for doesn't exist.</p>
        <Link to="/" className="btn btn--primary">
          Go home
        </Link>
      </div>
    </div>
  );
}

export default NotFound;
