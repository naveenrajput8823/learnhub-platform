
"use client";

import { Suspense, useState } from "react";import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  BookOpen,
  Clock,
  Users,
  GraduationCap,
  CheckCircle2,
  PlayCircle,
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
      "Learn Java fundamentals, object-oriented programming, collections, exception handling and practical programming concepts.",
    learn: [
      "Understand Java fundamentals and syntax",
      "Master Object-Oriented Programming",
      "Work with Collections and Exception Handling",
      "Build practical Java applications",
    ],
    curriculum: [
      {
        title: "Module 1: Java Fundamentals",
        lessons: ["Introduction to Java", "Variables and Data Types", "Operators and Control Flow"],
      },
      {
        title: "Module 2: Object-Oriented Programming",
        lessons: ["Classes and Objects", "Inheritance and Polymorphism", "Abstraction and Encapsulation"],
      },
      {
        title: "Module 3: Advanced Java",
        lessons: ["Collections Framework", "Exception Handling", "Multithreading Basics"],
      },
    ],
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
      "Learn to build modern, responsive and interactive web applications using React.js and reusable components.",
    learn: [
      "Understand React components and JSX",
      "Manage state using React Hooks",
      "Work with APIs and forms",
      "Build reusable frontend applications",
    ],
    curriculum: [
      {
        title: "Module 1: React Fundamentals",
        lessons: ["Introduction to React", "JSX and Components", "Props and State"],
      },
      {
        title: "Module 2: React Hooks",
        lessons: ["useState Hook", "useEffect Hook", "Custom Hooks"],
      },
      {
        title: "Module 3: Practical React",
        lessons: ["API Integration", "React Forms", "Project Development"],
      },
    ],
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
      "Understand relational databases, SQL queries, database design and essential database management concepts.",
    learn: [
      "Understand relational database concepts",
      "Write SQL queries",
      "Work with joins and relationships",
      "Understand database normalization",
    ],
    curriculum: [
      {
        title: "Module 1: Database Fundamentals",
        lessons: ["Introduction to DBMS", "Database Models", "ER Diagrams"],
      },
      {
        title: "Module 2: SQL",
        lessons: ["SQL Basics", "Joins and Subqueries", "Aggregate Functions"],
      },
      {
        title: "Module 3: Database Design",
        lessons: ["Normalization", "Indexes", "Transactions"],
      },
    ],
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
      "Develop scalable backend applications and REST APIs using Spring Boot and modern Java technologies.",
    learn: [
      "Understand Spring Boot architecture",
      "Create RESTful APIs",
      "Connect applications to databases",
      "Implement backend application layers",
    ],
    curriculum: [
      {
        title: "Module 1: Spring Boot Basics",
        lessons: ["Introduction to Spring Boot", "Dependency Injection", "Project Structure"],
      },
      {
        title: "Module 2: REST API Development",
        lessons: ["REST Controllers", "Request and Response", "Exception Handling"],
      },
      {
        title: "Module 3: Database Integration",
        lessons: ["Spring Data JPA", "Entity Relationships", "CRUD Operations"],
      },
    ],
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
      "Learn the foundations of frontend development and create responsive websites using HTML, CSS and JavaScript.",
    learn: [
      "Structure pages using HTML",
      "Style websites using CSS",
      "Understand JavaScript fundamentals",
      "Create responsive web pages",
    ],
    curriculum: [
      {
        title: "Module 1: HTML",
        lessons: ["HTML Structure", "Forms and Tables", "Semantic HTML"],
      },
      {
        title: "Module 2: CSS",
        lessons: ["CSS Selectors", "Flexbox and Grid", "Responsive Design"],
      },
      {
        title: "Module 3: JavaScript",
        lessons: ["Variables and Functions", "DOM Manipulation", "Events"],
      },
    ],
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
      "Practice SQL queries, joins, subqueries and database operations for application development.",
    learn: [
      "Write SQL queries",
      "Understand joins and subqueries",
      "Perform database operations",
      "Improve query understanding",
    ],
    curriculum: [
      {
        title: "Module 1: SQL Essentials",
        lessons: ["SELECT Queries", "Filtering and Sorting", "Aggregate Functions"],
      },
      {
        title: "Module 2: Advanced SQL",
        lessons: ["Inner and Outer Joins", "Subqueries", "Common Table Expressions"],
      },
      {
        title: "Module 3: Practical Database Work",
        lessons: ["Insert, Update and Delete", "Constraints", "Query Practice"],
      },
    ],
  },
];

function CourseDetailsContent()  {
  const params = useParams<{ id: string }>();
  const course = courses.find((item) => item.id === Number(params.id));

  const [isEnrolled, setIsEnrolled] = useState(false);

  if (!course) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
        <div className="text-center">
          <BookOpen size={45} className="mx-auto text-slate-400" />
          <h1 className="mt-4 text-2xl font-bold text-slate-900">
            Course Not Found
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            The course you are looking for does not exist.
          </p>
          <Link
            href="/course-library"
            className="mt-5 inline-block rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700"
          >
            Browse Courses
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <Link
          href="/course-library"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-blue-600"
        >
          <ArrowLeft size={17} />
          Back to Course Library
        </Link>

        <section className="rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 p-8 text-white sm:p-10">
          <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold">
            {course.category}
          </span>

          <h1 className="mt-5 max-w-3xl text-3xl font-bold sm:text-4xl">
            {course.title}
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-7 text-blue-100">
            {course.description}
          </p>

          <div className="mt-6 flex flex-wrap gap-5 text-sm text-blue-100">
            <span className="flex items-center gap-2">
              <GraduationCap size={18} />
              {course.level}
            </span>
            <span className="flex items-center gap-2">
              <Clock size={18} />
              {course.duration}
            </span>
            <span className="flex items-center gap-2">
              <Users size={18} />
              {course.students} Students
            </span>
          </div>
        </section>

        <div className="mt-8 grid gap-8 lg:grid-cols-3">
          <div className="space-y-8 lg:col-span-2">
            <section className="rounded-2xl border border-slate-200 bg-white p-6">
              <h2 className="text-xl font-bold text-slate-900">
                About This Course
              </h2>
              <p className="mt-4 text-sm leading-7 text-slate-600">
                {course.description}
              </p>
              <p className="mt-4 text-sm text-slate-500">
                Instructor: <strong className="text-slate-800">{course.instructor}</strong>
              </p>
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white p-6">
              <h2 className="text-xl font-bold text-slate-900">
                What You&apos;ll Learn
              </h2>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {course.learn.map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <CheckCircle2
                      size={19}
                      className="mt-0.5 shrink-0 text-green-600"
                    />
                    <p className="text-sm leading-6 text-slate-600">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white p-6">
              <h2 className="text-xl font-bold text-slate-900">
                Course Curriculum
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Explore the modules and lessons included in this course.
              </p>

              <div className="mt-5 space-y-4">
                {course.curriculum.map((module, index) => (
                  <div
                    key={module.title}
                    className="rounded-xl border border-slate-200 p-5"
                  >
                    <h3 className="font-semibold text-slate-900">
                      {module.title}
                    </h3>

                    <div className="mt-4 space-y-3">
                      {module.lessons.map((lesson) => (
                        <div
                          key={lesson}
                          className="flex items-center gap-3 text-sm text-slate-600"
                        >
                          <PlayCircle
                            size={17}
                            className="text-blue-600"
                          />
                          {lesson}
                        </div>
                      ))}
                    </div>

                    <p className="mt-4 text-xs text-slate-400">
                      Module {index + 1} · {module.lessons.length} Lessons
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <aside>
            <div className="sticky top-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex h-40 items-center justify-center rounded-xl bg-blue-50">
                <BookOpen size={65} className="text-blue-600" />
              </div>

              <h2 className="mt-5 text-lg font-bold text-slate-900">
                Course Overview
              </h2>

              <div className="mt-5 space-y-4 text-sm text-slate-600">
                <div className="flex justify-between">
                  <span>Instructor</span>
                  <strong className="text-slate-900">{course.instructor}</strong>
                </div>
                <div className="flex justify-between">
                  <span>Level</span>
                  <strong className="text-slate-900">{course.level}</strong>
                </div>
                <div className="flex justify-between">
                  <span>Duration</span>
                  <strong className="text-slate-900">{course.duration}</strong>
                </div>
                <div className="flex justify-between">
                  <span>Lessons</span>
                  <strong className="text-slate-900">
                    {course.curriculum.reduce(
                      (total, module) => total + module.lessons.length,
                      0
                    )}
                  </strong>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsEnrolled(true)}
                disabled={isEnrolled}
                className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:bg-green-600"
              >
                {isEnrolled ? (
                  <>
                    <CheckCircle2 size={19} />
                    Enrolled Successfully
                  </>
                ) : (
                  "Enroll Now"
                )}
              </button>

              <p className="mt-3 text-center text-xs text-slate-400">
                Enrollment is currently a frontend demo.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
export default function CourseDetailsPage() {
  return (
    <Suspense fallback={<div className="p-8">Loading course details...</div>}>
      <CourseDetailsContent />
    </Suspense>
  );
}