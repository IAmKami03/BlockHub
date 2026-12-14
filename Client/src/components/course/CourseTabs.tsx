// Tab bar: Overview | Lessons | Reviews.
// Each tab is a <Link>, so the tab lives in the URL: it can be bookmarked,
// shared, and the browser Back button works between tabs.
import { Link } from "react-router-dom";

interface CourseTab {
  id: string;
  label: string;
}

interface CourseTabsProps {
  tabs: CourseTab[];
  active: string;
  basePath: string;
}

export default function CourseTabs({ tabs, active, basePath }: CourseTabsProps) {
  return (
    // role="tablist" + aria-selected make this usable with screen readers
    <div className="tabs" role="tablist" aria-label="Course sections">
      {tabs.map((t) => (
        <Link
          key={t.id}
          role="tab"
          id={`tab-${t.id}`}
          aria-selected={active === t.id}
          aria-controls={`panel-${t.id}`}
          // Overview is the base URL; the others append their id
          to={t.id === "overview" ? basePath : `${basePath}/${t.id}`}
          className={`tabs__tab ${active === t.id ? "is-active" : ""}`}
        >
          {t.label}
        </Link>
      ))}
    </div>
  );
}
