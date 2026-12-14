// Course data + fake API, now typed.
// The interfaces below describe the SHAPE every component expects, so TypeScript
// will warn you if the data (or your real API response) drifts from it.

export type CourseLevel = "Beginner" | "Intermediate" | "Advanced";

export interface Instructor {
  id: number;
  name: string;
  role: string;
  avatar: string; // image URL
  twitter: string; // profile link
  linkedin: string; // profile link
}

export interface Lesson {
  id: number;
  title: string;
  summary: string;
  duration: string; // e.g. "54min"
  hasQuiz: boolean; // shows the "Quiz" badge
}

export interface Review {
  id: number;
  author: string;
  text: string;
}

// The small version of a course: everything an "Explore other courses" card needs.
export interface CourseSummary {
  id: string; // used in the URL: /courses/:id
  title: string;
  category: string;
  image: string;
  instructor: string;
  level: CourseLevel;
  duration: string;
  rating: number;
}

// The full version shown on the details page = the summary + extra detail.
export interface Course extends CourseSummary {
  description: string;
  certificate: boolean; // shows "Certificate upon completion"
  lessonsCount: number;
  hours: number;
  ratingCount: number;
  price: number; // current price in naira
  originalPrice: number; // struck-through price
  outcomes: string[]; // "What you'll achieve" bullets
  instructors: Instructor[];
  lessons: Lesson[];
  reviews: Review[];
}

// ---------------- Mock data ----------------
// Replace with real API calls (fetch/axios/React Query) when your backend is ready.

const fullCourse: Course = {
  id: "technical-writing-masterclass",
  title: "Technical Writing, Business Development & Marketing Masterclass",
  description:
    "Lorem ipsum dolor sit amet consectetur. Est sed aliquam purus nunc nunc posuere tortor. Accumsan id at augue magna. Ipsum a ullamcorper scelerisque ipsum morbi.",
  image: "/images/robot.svg",
  category: "Marketing",
  instructor: "Gugura Samuel",
  duration: "28hrs",
  level: "Beginner",
  rating: 4.5,
  certificate: true,
  lessonsCount: 13,
  hours: 28,
  ratingCount: 34592,
  price: 20000,
  originalPrice: 50000,
  outcomes: [
    "Editable, plug-and-play portfolio designed for Web3 talent.",
    "Showcase your proof-of-work, technical writing, and business growth wins.",
    "Optimized for clients, founders, and recruiters.",
  ],
  instructors: [
    {
      id: 1,
      name: "Gugura Samuel",
      role: "Senior Project manager",
      avatar: "",
      twitter: "#",
      linkedin: "#",
    },
    {
      id: 2,
      name: "Gugura Samuel",
      role: "Senior Project manager",
      avatar: "",
      twitter: "#",
      linkedin: "#",
    },
  ],
  lessons: [
    {
      id: 1,
      title: "Welcome To Solidity Fundamentals",
      summary:
        "A comprehensive guide to Solidity Fundamentals - This lesson explores the world of Solidity as the most",
      duration: "54min",
      hasQuiz: false,
    },
    {
      id: 2,
      title: "Topic",
      summary:
        "A comprehensive guide to Solidity Fundamentals - This lesson explores the world of Solidity as the most",
      duration: "54min",
      hasQuiz: false,
    },
    {
      id: 3,
      title: "Topic",
      summary:
        "A comprehensive guide to Solidity Fundamentals - This lesson explores the world of Solidity as the most",
      duration: "54min",
      hasQuiz: true,
    },
    {
      id: 4,
      title: "Topic",
      summary:
        "A comprehensive guide to Solidity Fundamentals - This lesson explores the world of Solidity as the most",
      duration: "54min",
      hasQuiz: false,
    },
  ],
  reviews: [
    {
      id: 1,
      author: "Ahmed Faruku",
      text: "Lorem ipsum dolor sit amet consectetur. Est sed aliquam purus nunc nunc posuere tortor.",
    },
    {
      id: 2,
      author: "Ahmed Faruku",
      text: "Lorem ipsum dolor sit amet consectetur. Est sed aliquam purus nunc nunc posuere tortor.",
    },
  ],
};

// Summary-only courses (shown as cards in "Explore other courses")
const summaries: CourseSummary[] = [
  {
    id: "smart-contract-security",
    title: "Smart Contract Security",
    category: "Marketing",
    image: "/images/marketing.svg",
    instructor: "John Doe",
    level: "Beginner",
    duration: "54min",
    rating: 4.2,
  },
  {
    id: "nft-growth",
    title: "Smart Contract Security",
    category: "Marketing",
    image: "/images/marketing.svg",
    instructor: "John Doe",
    level: "Beginner",
    duration: "54min",
    rating: 4.2,
  },
  {
    id: "web3-design",
    title: "Smart Contract Security",
    category: "Marketing",
    image: "/images/marketing.svg",
    instructor: "John Doe",
    level: "Beginner",
    duration: "54min",
    rating: 4.2,
  },
];

// A Course is also a valid CourseSummary (it extends it), so one list holds both.
export const courses: CourseSummary[] = [fullCourse, ...summaries];

// Type guard: tells TypeScript "if this returns true, the value is a full Course".
function isFullCourse(c: CourseSummary): c is Course {
  return "lessons" in c;
}

// Simulates an API call. Resolves to the course, or null when the id doesn't exist.
export function getCourseById(id: string | undefined): Promise<Course | null> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const found = courses.find((c) => c.id === id);
      if (!found) return resolve(null);
      // Summary-only courses borrow the full demo data so their page opens too.
      // With a real backend, every course would return its own full data.
      resolve(isFullCourse(found) ? found : { ...fullCourse, ...found });
    }, 300);
  });
}

// "Explore other courses" = every course except the one being viewed.
export function getRelatedCourses(excludeId: string): CourseSummary[] {
  return courses.filter((c) => c.id !== excludeId);
}
