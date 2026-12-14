import type { Lesson } from "../../data/courses";

interface LessonItemProps {
  lesson: Lesson;
  index: number;
}

// One row in the Lessons (modules) list.
// `index` is the 0-based position; we show index + 1 as the lesson number.
export default function LessonItem({ lesson, index }: LessonItemProps) {
  return (
    <li className="lesson">
      <div className="lesson__head">
        <h3 className="lesson__title">
          {index + 1}. {lesson.title}
        </h3>
        {/* Quiz badge only appears on lessons that include a quiz */}
        {lesson.hasQuiz && <span className="badge">Quiz</span>}
      </div>
      <p className="lesson__summary">{lesson.summary}</p>
      <p className="lesson__duration">⏱ Duration: {lesson.duration}</p>
    </li>
  );
}
