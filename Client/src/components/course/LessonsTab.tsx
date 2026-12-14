// "Lessons" tab (the "modules" screen): a bordered list of LessonItem rows
// with links back to Overview and on to Reviews.
import { Link } from "react-router-dom";
import type { Lesson } from "../../data/courses";
import LessonItem from "./LessonItem";

interface LessonsTabProps {
  lessons: Lesson[];
  prevHref: string;
  nextHref: string;
}

export default function LessonsTab({ lessons, prevHref, nextHref }: LessonsTabProps) {
  return (
    <div>
      {/* Empty state: tell the user what's going on instead of showing a blank box */}
      {!lessons.length ? (
        <p className="muted">Lessons will be added soon.</p>
      ) : (
        <ol className="lessons">
          {lessons.map((l, i) => <LessonItem key={l.id} lesson={l} index={i} />)}
        </ol>
      )}

      <div className="tab-nav tab-nav--split">
        <Link className="btn btn--outline" to={prevHref}>← Overview</Link>
        <Link className="btn btn--primary" to={nextHref}>Reviews →</Link>
      </div>
    </div>
  );
}
