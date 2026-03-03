import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="not-found">
      <h1>404</h1>
      <p>Page Not Found</p>
      <Link className="note-link" to="/">Go Home</Link>
    </div>
  );
}

export default NotFound;