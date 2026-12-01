import { Link } from "react-router-dom";

interface CourseCardProps {
  id: string;
  title: string;
  instructor: string;
}

export function CourseCard({ id, title, instructor }: CourseCardProps) {
  return (
    <Link to={`/courses/${id}`} className="text-decoration-none">
      <div className="card shadow-sm h-100">
        <div className="card-body">
          <h5 className="card-title text-primary mb-1">{title}</h5>
          <p className="card-text text-muted small mb-0">
            Instructor: {instructor}
          </p>
        </div>
      </div>
    </Link>
  );
}
