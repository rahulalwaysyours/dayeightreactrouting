import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <div className="page">
      <h1>404</h1>
      <h2>🔍 Page Not Found</h2>
      <p>The page you're looking for doesn't exist.</p>
      <Link to="/" className="button">Go Home</Link>
      
      <div className="info-box">
        <h3>💡 About 404 Routes:</h3>
        <p>This is a catch-all route defined with <code>path="*"</code> that handles any undefined routes.</p>
        <p>Try visiting a random URL like <code>/random-page</code> to see this in action.</p>
      </div>
    </div>
  );
}

export default NotFound;