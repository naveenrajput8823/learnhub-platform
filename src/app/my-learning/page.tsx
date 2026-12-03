
import Link from "next/link";
import {
  BookOpen,
  Clock,
  GraduationCap,
  CheckCircle2,
  PlayCircle,
  ArrowLeft,
} from "lucide-react";

const courses = [
  {
    id: 1,
    title: "Java Programming Masterclass",
    category: "Programming",
    instructor: "John Smith",
    progress: 65,
    lessons: "26 / 40 Lessons",
    duration: "18 Hours",
    status: "In Progress",
  },
  {
    id: 2,
    title: "React.js Complete Course",
    category: "Web Development",
    instructor: "Sarah Johnson",
    progress: 40,
    lessons: "16 / 40 Lessons",
    duration: "14 Hours",
    status: "In Progress",
  },
  {
    id: 3,
    title: "Database Management System",
    category: "Database",
    instructor: "David Wilson",
    progress: 100,
    lessons: "30 / 30 Lessons",
    duration: "12 Hours",
    status: "Completed",
  },
];

const stats = [
  {
    title: "Enrolled Courses",
    value: "3",
    icon: BookOpen,
    color: "bg-blue-50 text-blue-600",
  },
  {
    title: "Completed Courses",
    value: "1",
    icon: GraduationCap,
    color: "bg-green-50 text-green-600",
  },
  {
    title: "Learning Hours",
    value: "44",
    icon: Clock,
    color: "bg-purple-50 text-purple-600",
  },
];

export default function MyLearningPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <Link
          href="/"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-blue-600"
        >
          <ArrowLeft size={17} />
          Back to Dashboard
        </Link>

        <div className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
            My Learning
          </p>

          <h1 className="mt-2 text-3xl font-bold text-slate-900">
            Your Learning Journey
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Track your courses, monitor progress, and keep learning.
          </p>
        </div>

        <div className="mb-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-500">{stat.title}</p>
                    <h2 className="mt-2 text-3xl font-bold text-slate-900">
                      {stat.value}
                    </h2>
                  </div>

                  <div className={`rounded-xl p-3 ${stat.color}`}>
                    <Icon size={24} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <section>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-bold text-slate-900">
                My Enrolled Courses
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Continue where you left off.
              </p>
            </div>

            <Link
              href="/course-library"
              className="text-sm font-semibold text-blue-600 hover:text-blue-700"
            >
              Explore More Courses
            </Link>
          </div>

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {courses.map((course) => (
              <article
                key={course.id}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-600">
                    {course.category}
                  </span>

                  {course.status === "Completed" ? (
                    <span className="flex items-center gap-1 text-xs font-semibold text-green-600">
                      <CheckCircle2 size={15} />
                      Completed
                    </span>
                  ) : (
                    <span className="text-xs font-semibold text-orange-500">
                      In Progress
                    </span>
                  )}
                </div>

                <h3 className="mt-5 text-lg font-bold text-slate-900">
                  {course.title}
                </h3>

                <p className="mt-2 text-sm text-slate-500">
                  Instructor: {course.instructor}
                </p>

                <div className="mt-5 flex items-center justify-between text-xs text-slate-500">
                  <span>{course.lessons}</span>
                  <span>{course.duration}</span>
                </div>

                <div className="mt-3 flex items-center justify-between">
                  <span className="text-sm font-medium text-slate-600">
                    Course Progress
                  </span>
                  <span className="text-sm font-bold text-blue-600">
                    {course.progress}%
                  </span>
                </div>

                <div
                  className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100"
                  role="progressbar"
                  aria-label={`${course.title} progress`}
                  aria-valuenow={course.progress}
                  aria-valuemin={0}
                  aria-valuemax={100}
                >
                  <div
                    className="h-full rounded-full bg-blue-600 transition-all"
                    style={{ width: `${course.progress}%` }}
                  />
                </div>

                <button
                  type="button"
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
                >
                  <PlayCircle size={18} />
                  {course.status === "Completed"
                    ? "Review Course"
                    : "Continue Learning"}
                </button>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
