import type { Review } from "../../data/courses";

interface ReviewsTabProps {
  reviews: Review[];
}

// "Reviews" tab: list of learner reviews.
export default function ReviewsTab({ reviews }: ReviewsTabProps) {
  if (!reviews.length) return <p className="muted">No reviews yet.</p>;

  return (
    <ul className="reviews">
      {reviews.map((r) => (
        <li key={r.id} className="review">
          <div className="review__author">
            <span className="avatar avatar--sm" aria-hidden="true" />
            <strong>{r.author}</strong>
          </div>
          <p>{r.text}</p>
        </li>
      ))}
    </ul>
  );
}
