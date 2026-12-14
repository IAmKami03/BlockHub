import type { Instructor } from "../../data/courses";

interface InstructorCardProps {
  instructor: Instructor;
}

// Small card: photo, name, role and social links for ONE instructor.
export default function InstructorCard({ instructor }: InstructorCardProps) {
  return (
    <article className="instructor">
      {instructor.avatar ? (
        <img
          className="instructor__photo"
          src={instructor.avatar}
          alt={instructor.name}
        />
      ) : (
        <span
          className="instructor__photo instructor__photo--fallback"
          aria-label={instructor.name}
        >
          GS
        </span>
      )}
      <div>
        <h3 className="instructor__name">{instructor.name}</h3>
        <p className="muted">{instructor.role}</p>
        <div className="instructor__social">
          <a href={instructor.twitter} aria-label={`${instructor.name} on X`}>
            X
          </a>
          <a
            href={instructor.linkedin}
            aria-label={`${instructor.name} on LinkedIn`}
          >
            in
          </a>
        </div>
      </div>
    </article>
  );
}
