import { Link } from "react-router-dom";

export function NotFound() {
  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center bg-light p-4">
      <div className="card border shadow-sm text-center p-4 p-md-5" style={{ maxWidth: "480px", width: "100%" }}>
        <div className="card-body">
          <h1 className="display-1 fw-bold text-primary mb-2">404</h1>
          <h2 className="h4 fw-bold mb-3">Page Not Found</h2>
          <p className="text-muted mb-4">
            Sorry, the page you are looking for does not exist or may have been moved.
          </p>
          <div className="d-flex justify-content-center gap-2">
            <Link to="/" className="btn btn-primary">
              Go to Home
            </Link>
            <Link to="/courses" className="btn btn-outline-secondary">
              View Courses
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
