import type { Course } from "../types";
import thumbnail from "../assets/course-thumbnail.png";

export const courses: Course[] = [
  {
    id: "course-1",
    name: "Product Management Fundamentals",
    tutors: "Sarah Johnson",
    level: "Beginning",
    tag: "Management",
    modules: 12,
    rating: 4,
    thumbnail,
    sales: 1250,
  },
  {
    id: "course-2",
    name: "UI/UX Design Essentials",
    tutors: "Michael Chen",
    level: "Intermediate",
    tag: "Design",
    modules: 18,
    rating: 5,
    thumbnail,
    sales: 980,
  },
  {
    id: "course-3",
    name: "Full-Stack Web Development",
    tutors: "David Wilson",
    level: "Advanced",
    tag: "Development",
    modules: 24,
    rating: 5,
    thumbnail,
    sales: 1560,
  },
];
