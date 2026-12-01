import { CourseCard } from "../components/courses/CourseCard";

const mod_courses = [
  { id: '101', title: 'OJT', instructor: 'DMZ' },
  { id: '102', title: 'JWD', instructor: 'DTDM' },
  { id: '103', title: 'PFC', instructor: 'DSMH' },
];

export function CoursePage() {
  return (
    <div className="container-fluid">
      <h1 className="h3 fw-bold mb-4">Our Courses</h1>
      <div className="row g-3">
        {mod_courses.map((course) => (
          <div className="col-12 col-md-6 col-lg-4" key={course.id}>
            <CourseCard
              id={course.id}
              title={course.title}
              instructor={course.instructor}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
