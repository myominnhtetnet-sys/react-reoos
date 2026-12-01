import { Link } from "react-router-dom";

export function Home() {
  return (
    <div className="container-fluid">
      {/* Welcome Banner */}
      <div className="p-4 p-md-5 mb-4 bg-white border rounded-3 shadow-sm">
        <h1 className="h2 fw-bold text-primary mb-2">Welcome to Classroom LMS</h1>
        <p className="text-muted mb-4">
          Access your enrolled courses, check upcoming schedules, and track your learning progress.
        </p>
        <div className="d-flex gap-2">
          <Link to="/courses" className="btn btn-primary">
            View My Courses
          </Link>
          <Link to="/calendar" className="btn btn-outline-secondary">
            Open Calendar
          </Link>
        </div>
      </div>

      {/* Quick Overview Cards */}
      <div className="row g-3">
        <div className="col-md-4">
          <div className="card border shadow-sm h-100">
            <div className="card-body">
              <h6 className="text-muted text-uppercase small fw-bold">Enrolled Courses</h6>
              <p className="h3 fw-bold mb-1">3</p>
              <span className="small text-secondary">OJT, JWD, PFC</span>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card border shadow-sm h-100">
            <div className="card-body">
              <h6 className="text-muted text-uppercase small fw-bold">Active Term</h6>
              <p className="h3 fw-bold mb-1">2026</p>
              <span className="small text-secondary">Current Semester</span>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card border shadow-sm h-100">
            <div className="card-body">
              <h6 className="text-muted text-uppercase small fw-bold">Status</h6>
              <p className="h3 fw-bold text-success mb-1">Active</p>
              <span className="small text-secondary">All modules accessible</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
