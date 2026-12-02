export type Level = "Beginning" | "Intermediate" | "Advanced";
export type Tag = "Management" | "Design" | "Development";

export interface Course {
  id: string;
  name: string;
  tutors: string;
  level: Level;
  tag: Tag;
  modules: number;
  rating: number;
  thumbnail: string;
  sales: number;
}

export interface MonthlySales {
  month: string;
  sales: number;
}

export interface CourseSales {
  name: string;
  sales: number;
}

export type CourseFormValues = Pick<
  Course,
  "name" | "tutors" | "level" | "tag" | "modules"
>;
