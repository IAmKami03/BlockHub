import { Routes, Route, Navigate } from "react-router-dom";
import CourseDetailsPage from "./pages/CourseDetailsPage";

export default function App() {
  return (
    <Routes>
      {/* /courses/:courseId            -> Overview (first page)
          /courses/:courseId/lessons    -> Lessons / modules (next page)
          /courses/:courseId/reviews    -> Reviews
          Both routes render the same page; the page reads :tab to decide what to show. */}
      <Route path="/courses/:courseId" element={<CourseDetailsPage />} />
      <Route path="/courses/:courseId/:tab" element={<CourseDetailsPage />} />
      {/* Anything else redirects to the demo course so you can preview immediately */}
      <Route
        path="*"
        element={
          <Navigate to="/courses/technical-writing-masterclass" replace />
        }
      />
    </Routes>
  );
}
