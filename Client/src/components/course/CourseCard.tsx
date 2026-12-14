// Card used in "Explore other courses". Clicking the button opens that course.
import { Link } from "react-router-dom";
import type { CourseSummary } from "../../data/courses";

interface CourseCardProps {
  course: CourseSummary;
}

export default function CourseCard({ course }: CourseCardProps) {
  return (
    <article className="course-card">
      <div className="course-card__media">
        <img src={course.image} alt="" />
        <span className="course-card__rating">★ {course.rating}</span>
      </div>
      <span className="badge badge--muted">{course.category}</span>
      <h3 className="course-card__title">{course.title}</h3>
      <p className="muted">Instructor: {course.instructor} • ({course.level})</p>
      <p className="muted course-card__duration">
        <img src="/images/Clock Circle.svg" alt="" />
        <span>Duration: {course.duration}</span>
      </p>
      {/* Link styled as a button: navigates without a full page reload */}
      <Link className="btn btn--outline btn--block" to={`/courses/${course.id}`}>Enrol now</Link>
    </article>
  );
}
