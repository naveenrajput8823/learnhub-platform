
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Search,
  BookOpen,
  Clock,
  Users,
  ArrowLeft,
  CheckCircle2,
  GraduationCap,
  Eye,
} from "lucide-react";

const courses = [
  {
    id: 1,
    title: "Java Programming Masterclass",
    category: "Programming",
    instructor: "John Smith",
    level: "Beginner",
    duration: "18 Hours",
    students: "2,450",
    description:
      "Learn Java fundamentals, OOP, collections and programming.",
  },
  {
    id: 2,
    title: "React.js Complete Course",
    category: "Web Development",
    instructor: "Sarah Johnson",
    level: "Intermediate",
    duration: "14 Hours",
    students: "1,850",
    description:
      "Build modern and responsive applications using React.",
  },
  {
    id: 3,
    title: "Database Management System",
    category: "Database",
    instructor: "David Wilson",
    level: "Beginner",
    duration: "12 Hours",
    students: "1,200",
    description:
      "Understand SQL, relational databases and database design.",
  },
  {
    id: 4,
    title: "Spring Boot & REST APIs",
    category: "Programming",
    instructor: "Michael Brown",
    level: "Advanced",
    duration: "22 Hours",
    students: "980",
    description:
      "Develop scalable backend applications using Spring Boot.",
  },
  {
    id: 5,
    title: "HTML, CSS & JavaScript",
    category: "Web Development",
    instructor: "Emma Wilson",
    level: "Beginner",
    duration: "16 Hours",
    students: "3,100",
    description:
      "Learn the foundations of modern frontend development.",
  },
  {
    id: 6,
    title: "SQL for Developers",
    category: "Database",
    instructor: "Robert Taylor",
    level: "Intermediate",
    duration: "10 Hours",
    students: "1,450",
    description:
      "Practice SQL queries, joins and database operations.",
  },
];

const categories = [
  "All",
  "Programming",
  "Web Development",
  "Database",
];

export default function CourseLibraryPage() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedLevel, setSelectedLevel] = useState("All");
  const [enrolledCourses, setEnrolledCourses] = useState<number[]>([]);

  const filteredCourses = useMemo(() => {
    return courses.filter((course) => {
      const matchesSearch =
        course.title.toLowerCase().includes(search.toLowerCase()) ||
        course.instructor.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        selectedCategory === "All" ||
        course.category === selectedCategory;

      const matchesLevel =
        selectedLevel === "All" ||
        course.level === selectedLevel;

      return matchesSearch && matchesCategory && matchesLevel;
    });
  }, [search, selectedCategory, selectedLevel]);

  const handleEnroll = (courseId: number) => {
    setEnrolledCourses((previous) =>
      previous.includes(courseId)
        ? previous
        : [...previous, courseId]
    );
  };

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

        <section className="mb-8 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 p-8 text-white sm:p-10">
          <p className="text-sm font-semibold uppercase tracking-wider text-blue-100">
            Explore & Learn
          </p>

          <h1 className="mt-3 text-3xl font-bold sm:text-4xl">
            Discover Your Next Course
          </h1>

          <p className="mt-3 max-w-2xl text-sm leading-6 text-blue-100">
            Explore professional courses, learn new skills, and take the
            next step in your learning journey.
          </p>

          <div className="mt-6 flex max-w-xl items-center gap-3 rounded-xl bg-white px-4 py-3">
            <Search size={20} className="text-slate-400" />

            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search courses or instructors..."
              aria-label="Search courses"
              className="w-full text-sm text-slate-900 outline-none placeholder:text-slate-400"
            />
          </div>
        </section>

        <div className="mb-8 grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <BookOpen className="text-blue-600" size={23} />

            <p className="mt-3 text-2xl font-bold text-slate-900">
              {courses.length}
            </p>

            <p className="text-sm text-slate-500">
              Available Courses
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <GraduationCap className="text-green-600" size={23} />

            <p className="mt-3 text-2xl font-bold text-slate-900">
              {categories.length - 1}
            </p>

            <p className="text-sm text-slate-500">
              Learning Categories
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <CheckCircle2 className="text-purple-600" size={23} />

            <p className="mt-3 text-2xl font-bold text-slate-900">
              {enrolledCourses.length}
            </p>

            <p className="text-sm text-slate-500">
              Your Enrollments
            </p>
          </div>
        </div>

        <section>
          <div className="mb-6 flex flex-col gap-4">
            <div>
              <h2 className="text-xl font-bold text-slate-900">
                Explore Courses
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Find the right course for your learning goals.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                    selectedCategory === category
                      ? "bg-blue-600 text-white"
                      : "border border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:text-blue-600"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <label
                htmlFor="course-level"
                className="text-sm font-medium text-slate-600"
              >
                Course Level:
              </label>

              <select
                id="course-level"
                value={selectedLevel}
                onChange={(event) => setSelectedLevel(event.target.value)}
                className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 outline-none focus:border-blue-500"
              >
                <option value="All">All Levels</option>
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
              </select>

              <span className="text-sm text-slate-500">
                {filteredCourses.length} courses found
              </span>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {filteredCourses.map((course) => {
              const isEnrolled = enrolledCourses.includes(course.id);

              return (
                <article
                  key={course.id}
                  className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-600">
                      {course.category}
                    </span>

                    <span className="text-xs font-medium text-slate-500">
                      {course.level}
                    </span>
                  </div>

                  <h3 className="mt-5 text-lg font-bold text-slate-900">
                    {course.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    {course.description}
                  </p>

                  <p className="mt-4 text-sm text-slate-600">
                    Instructor: {course.instructor}
                  </p>

                  <div className="mt-5 flex items-center gap-5 text-xs text-slate-500">
                    <span className="flex items-center gap-1">
                      <Clock size={15} />
                      {course.duration}
                    </span>

                    <span className="flex items-center gap-1">
                      <Users size={15} />
                      {course.students}
                    </span>
                  </div>

                  <div className="mt-auto space-y-3 pt-6">
                    <Link
                      href={`/courses/${course.id}`}
                      className="flex w-full items-center justify-center gap-2 rounded-xl border border-blue-600 px-4 py-3 text-sm font-semibold text-blue-600 transition hover:bg-blue-50"
                    >
                      <Eye size={17} />
                      View Details
                    </Link>

                    <button
                      type="button"
                      onClick={() => handleEnroll(course.id)}
                      disabled={isEnrolled}
                      className="w-full rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-green-600"
                    >
                      {isEnrolled
                        ? "Enrolled Successfully"
                        : "Enroll Now"}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          {filteredCourses.length === 0 && (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-5 py-16 text-center">
              <BookOpen
                size={35}
                className="mx-auto text-slate-400"
              />

              <h3 className="mt-4 font-semibold text-slate-800">
                No courses found
              </h3>

              <p className="mt-2 text-sm text-slate-500">
                Try another search or change your filters.
              </p>

              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setSelectedCategory("All");
                  setSelectedLevel("All");
                }}
                className="mt-4 text-sm font-semibold text-blue-600 hover:text-blue-700"
              >
                Clear Filters
              </button>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
