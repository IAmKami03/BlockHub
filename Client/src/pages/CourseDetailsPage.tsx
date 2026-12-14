// PAGE: assembles everything. Owns data loading + which tab is active.
//
// Layout (desktop):
//   ┌──────────────────────── Navbar ────────────────────────┐
//   │ LEFT (flexible)                  │ RIGHT (sticky, 380px) │
//   │  CourseHeader (title, cover)     │  CourseInfoCard       │
//   │  CourseTabs                      │                       │
//   │  Active tab panel                │                       │
//   ├──────────────────────────────────┴───────────────────────┤
//   │  Meet your instructors  (full width)                     │
//   │  Explore other courses  (full width)                     │
//   └──────────────────────── Footer ────────────────────────┘
// On mobile (<900px) the two columns stack: info card first, then content.

import { useEffect, useState } from "react";
import { useParams, Navigate } from "react-router-dom";
import { getCourseById, getRelatedCourses } from "../data/courses";
import type { Course } from "../data/courses";

import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import CourseHeader from "../components/course/CourseHeader";
import CourseInfoCard from "../components/course/CourseInfoCard";
import CourseTabs from "../components/course/CourseTabs";
import OverviewTab from "../components/course/OverviewTab";
import LessonsTab from "../components/course/LessonsTab";
import ReviewsTab from "../components/course/ReviewsTab";
import InstructorCard from "../components/course/InstructorCard";
import ExploreCourses from "../components/course/ExploreCourses";

// Tab definitions live here so labels/ids are in one place
const TABS = [
  { id: "overview", label: "Overview" },
  { id: "lessons", label: "Lessons" },
  { id: "reviews", label: "Reviews" },
];

type CourseLoadState =
  | { courseId: string | undefined; status: "loading" }
  | { courseId: string | undefined; status: "notfound" }
  | { courseId: string | undefined; status: "ready"; course: Course };

export default function CourseDetailsPage() {
  // :courseId and :tab both come from the URL (see App.jsx)
  const { courseId, tab } = useParams();
  const [loadedCourse, setLoadedCourse] = useState<CourseLoadState>({
    courseId: undefined,
    status: "loading",
  });
  const courseState: CourseLoadState =
    loadedCourse.courseId === courseId
      ? loadedCourse
      : { courseId, status: "loading" };

  // The active tab IS the URL. No tab in the URL = Overview.
  const activeTab = tab || "overview";
  const basePath = `/courses/${courseId}`;

  // Load the course whenever the URL id changes
  useEffect(() => {
    let cancelled = false; // prevents setting state if the user navigated away mid-request
    window.scrollTo({ top: 0 });

    getCourseById(courseId).then((data) => {
      if (cancelled) return;
      setLoadedCourse(
        data
          ? { courseId, status: "ready", course: data }
          : { courseId, status: "notfound" },
      );
    });

    return () => { cancelled = true; };
  }, [courseId]);

  const handleEnrol = () => {
    // TODO: connect to your payment / enrolment flow
    console.log("Enrol clicked for", courseId);
  };

  // Unknown tab in the URL (e.g. /lessonz) -> go to the course Overview
  if (!TABS.some((t) => t.id === activeTab)) {
    return <Navigate to={basePath} replace />;
  }

  // ---- Loading / not-found states ----
  if (courseState.status === "loading") {
    return (<><Navbar /><main className="container state-msg">Loading course…</main></>);
  }
  if (courseState.status === "notfound") {
    return (<><Navbar /><main className="container state-msg">We couldn’t find that course.</main></>);
  }

  const { course } = courseState;

  return (
    <>
      <Navbar />
      <main className="container">
        {/* Two-column grid */}
        <div className="details-layout">
          <div className="details-layout__main">
            <CourseHeader title={course.title} description={course.description} image={course.image} />

            <CourseTabs tabs={TABS} active={activeTab} basePath={basePath} />

            {/* Only the active panel is rendered. role="tabpanel" links it to its tab for accessibility */}
            <div role="tabpanel" id={`panel-${activeTab}`} aria-labelledby={`tab-${activeTab}`} className="tab-panel">
              {activeTab === "overview" && <OverviewTab outcomes={course.outcomes} nextHref={`${basePath}/lessons`} />}
              {activeTab === "lessons" && <LessonsTab lessons={course.lessons} prevHref={basePath} nextHref={`${basePath}/reviews`} />}
              {activeTab === "reviews" && <ReviewsTab reviews={course.reviews} />}
            </div>
          </div>

          <div className="details-layout__side">
            <CourseInfoCard course={course} onEnrol={handleEnrol} />
          </div>
        </div>

        {/* Full-width sections under the grid */}
        <section className="section">
          <h2 className="section-title">Meet your instructors</h2>
          <div className="instructors">
            {course.instructors.map((i) => <InstructorCard key={i.id} instructor={i} />)}
          </div>
        </section>

        <ExploreCourses courses={getRelatedCourses(course.id)} />
      </main>
      <Footer />
    </>
  );
}
