// RIGHT column card: quick facts + price + Enrol button.
// Sticky on desktop (see .info-card in CSS) so it stays visible while scrolling lessons.

import type { Course } from "../../data/courses";

// Formats 20000 -> "₦20,000"
const naira = (n: number) => `₦${n.toLocaleString("en-NG")}`;

interface CourseInfoCardProps {
  course: Course;
  onEnrol: () => void;
}

interface CourseInfoRow {
  icon: string | null;
  label: string;
}

export default function CourseInfoCard({ course, onEnrol }: CourseInfoCardProps) {
  // Each row = one line in the card. Built as data so adding a row is one line.
  const rows: CourseInfoRow[] = [
    ...(course.certificate ? [{ icon: "/images/Verified Check.svg", label: "Certificate upon completion" }] : []),
    { icon: "/images/Chart 2.svg", label: course.level },
    { icon: "/images/Vector.svg", label: `${course.lessonsCount} Lessons` },
    { icon: "/images/Clock Circle.svg", label: `${course.hours}hrs` },
    { icon: null, label: `${course.rating} from ${course.ratingCount.toLocaleString()} people` },
  ];

  return (
    <aside className="info-card">
      <ul className="info-card__list">
        {rows.map((r) => (
          <li key={r.label}>
            {r.icon ? (
              <img className="info-card__icon" src={r.icon} alt="" />
            ) : (
              <span className="info-card__rating" aria-hidden="true">★</span>
            )}
            <span>{r.label}</span>
          </li>
        ))}
      </ul>

      <div className="info-card__footer">
        <p className="info-card__price">
          Price: {naira(course.price)}{" "}
          {/* <s> = strikethrough semantic element for the old price */}
          <s className="info-card__old-price">{naira(course.originalPrice)}</s>
        </p>
        <button className="btn btn--primary" onClick={onEnrol}>Enrol now</button>
      </div>
    </aside>
  );
}
