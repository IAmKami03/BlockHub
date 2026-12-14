// "Overview" tab content: the learning outcomes list + a link to the next page.
import { Link } from "react-router-dom";

interface OverviewTabProps {
  outcomes: string[];
  nextHref: string;
}

export default function OverviewTab({ outcomes, nextHref }: OverviewTabProps) {
  return (
    <div>
      <h2 className="section-title">What you’ll achieve after course</h2>
      <ul className="bullets">
        {outcomes.map((o, i) => <li key={i}>{o}</li>)}
      </ul>

      {/* Leads the learner from Overview to the Lessons (modules) page */}
      <div className="tab-nav">
        <Link className="btn btn--primary" to={nextHref}>View lessons →</Link>
      </div>
    </div>
  );
}
