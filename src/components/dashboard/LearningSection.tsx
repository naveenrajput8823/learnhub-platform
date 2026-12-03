
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import CourseCard from "@/components/courses/CourseCard";

const courses = [
  {
    id: 1,
    title: "Java Programming Masterclass",
    instructor: "John Smith",
    category: "Programming",
    progress: 65,
  },
  {
    id: 2,
    title: "React.js Complete Course",
    instructor: "Sarah Johnson",
    category: "Web Development",
    progress: 40,
  },
  {
    id: 3,
    title: "Database Management System",
    instructor: "David Wilson",
    category: "Database",
    progress: 80,
  },
];

export default function LearningSection() {
  return (
    <section className="space-y-6">

      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="mb-2 flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
              <BookOpen size={17} />
            </div>

            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
              My Learning
            </span>
          </div>

          <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
            Continue Learning
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Pick up where you left off and keep making progress.
          </p>
        </div>

        <Link
          href="/course-library"
          className="group inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-600"
        >
          View All Courses
          <ArrowRight
            size={16}
            className="transition group-hover:translate-x-1"
          />
        </Link>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {courses.map((course) => (
          <CourseCard
            key={course.id}
            title={course.title}
            instructor={course.instructor}
            category={course.category}
            progress={course.progress}
          />
        ))}
      </div>
    </section>
  );
}
