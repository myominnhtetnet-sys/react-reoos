import { Link } from "react-router-dom";

export function About() {
  return (
    <div className="container-fluid">
      {/* Header Section */}
      <div className="p-4 p-md-5 mb-4 bg-white border rounded-3 shadow-sm">
        <h1 className="h2 fw-bold text-primary mb-2">About Classroom LMS</h1>
        <p className="text-muted mb-0">
          Classroom LMS is a centralized learning management portal built to help students
          easily access course materials, view schedules, and stay connected with instructors.
        </p>
      </div>

      {/* Feature Cards */}
      <div className="row g-3 mb-4">
        <div className="col-md-4">
          <div className="card border shadow-sm h-100">
            <div className="card-body">
              <h5 className="card-title fw-bold mb-2">Structured Modules</h5>
              <p className="card-text text-muted small">
                Browse all enrolled modules such as OJT, JWD, and PFC with clear instructor details.
              </p>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card border shadow-sm h-100">
            <div className="card-body">
              <h5 className="card-title fw-bold mb-2">Schedule Tracking</h5>
              <p className="card-text text-muted small">
                Keep track of upcoming classes, deadlines, and key academic events in one place.
              </p>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card border shadow-sm h-100">
            <div className="card-body">
              <h5 className="card-title fw-bold mb-2">Simple Navigation</h5>
              <p className="card-text text-muted small">
                Designed with a clean, responsive layout for quick access across desktop and mobile devices.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer / Back Action */}
      <div>
        <Link to="/courses" className="btn btn-primary">
          Explore Courses
        </Link>
      </div>
    </div>
  );
}
