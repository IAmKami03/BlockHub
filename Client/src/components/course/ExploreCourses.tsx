// Section wrapper: heading + responsive grid of CourseCards.
import type { CourseSummary } from "../../data/courses";
import CourseCard from "./CourseCard";

interface ExploreCoursesProps {
  courses: CourseSummary[];
}

export default function ExploreCourses({ courses }: ExploreCoursesProps) {
  if (!courses.length) return null; // render nothing if there is nothing to recommend
  return (
    <section className="section">
      <h2 className="section-title">Explore other courses</h2>
      <div className="grid grid--3">
        {courses.map((c) => (
          <CourseCard key={c.id} course={c} />
        ))}
      </div>
    </section>
  );
}
