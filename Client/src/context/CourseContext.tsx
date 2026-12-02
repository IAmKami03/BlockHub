// createContext creates a shared place for course data.
// useContext lets components read that shared data.
// useState stores changing data inside the provider.
// ReactNode describes any JSX content that can be passed as children.
import { createContext, useContext, useState, type ReactNode } from "react";
// Import the data shapes used for a course and the course form.
import type { Course, CourseFormValues } from "../types";
// Import the starting course list that will appear when the app loads.
import { courses as initialCourses } from "../data/courses";
// Import the image used when a new course is created.
import thumbnail from "../assets/course-thumbnail.png";

// This interface acts like a checklist for everything the course context provides.
interface CourseContextValue {
  // The list of courses currently stored in React state.
  courses: Course[];
  // Receives an ID and returns the matching course, if one exists.
  getCourseById: (id: string) => Course | undefined;
  // Receives form values and creates a new course.
  addCourse: (values: CourseFormValues) => void;
  // Finds a course by ID and replaces its form fields.
  updateCourse: (id: string, values: CourseFormValues) => void;
  // Finds a course by ID and removes it.
  deleteCourse: (id: string) => void;
}

// Create the context.
// It starts empty because CourseProvider will supply the real data later.
const CourseContext = createContext<CourseContextValue | undefined>(undefined);

// CourseProvider stores the course data and makes it available to child components.
// children means any JSX components placed between <CourseProvider> tags.
export const CourseProvider = ({ children }: { children: ReactNode }) => {
  // courses is the current value.
  // setCourses is the function used to replace or update that value.
  // initialCourses is the starting value used the first time the provider renders.
  const [courses, setCourses] = useState<Course[]>(initialCourses);

  // find() checks courses from the beginning and stops at the first course with this ID.
  // If no course matches, find() returns undefined.
  const getCourseById = (id: string) =>
    courses.find((course) => course.id === id);

  // This function runs when the app wants to add a course.
  const addCourse = (values: CourseFormValues) => {
    // Combine the submitted form values with required fields that the form does not provide.
    const newCourse: Course = {
      // Copy name, tutors, level, tag, and modules from the form.
      ...values,
      // Create an ID using the current time so it is unlikely to match another course.
      id: `course-${Date.now()}`,
      // Start a new course with zero rating and zero sales.
      rating: 0,
      thumbnail,
      sales: 0,
    };
    // prev contains the previous course array.
    // [newCourse, ...prev] creates a new array with the new course first.
    // This is used instead of directly changing the old array.
    setCourses((prev) => [newCourse, ...prev]);
  };

  // This function changes one existing course.
  const updateCourse = (id: string, values: CourseFormValues) => {
    // prev contains the previous course array.
    setCourses((prev) =>
      // map() creates a new array by checking every course.
      prev.map((course) =>
        // Keep existing fields, but replace matching form fields when this is the target ID.
        course.id === id ? { ...course, ...values } : course,
      ),
    );
  };

  // This function removes one existing course.
  const deleteCourse = (id: string) => {
    // filter() keeps every course except the one with the matching ID.
    setCourses((prev) => prev.filter((course) => course.id !== id));
  };

  return (
    // CourseContext.Provider makes the value object available to every nested component.
    <CourseContext.Provider
      value={{ courses, getCourseById, addCourse, updateCourse, deleteCourse }}
    >
      {/* children renders the components inside <CourseProvider>. */}
      {children}
    </CourseContext.Provider>
  );
};

// useCourses is a custom shortcut for reading and using CourseContext.
export const useCourses = () => {
  // useContext reads the nearest CourseProvider and gets its shared value.
  const context = useContext(CourseContext);
  // If the hook is used outside CourseProvider, context will be undefined.
  // Throwing an error helps us find that mistake immediately.
  if (!context) {
    throw new Error("useCourses must be inside a CourseProvider");
  }
  // After the check, TypeScript knows context exists, so it can be returned safely.
  return context;
};
