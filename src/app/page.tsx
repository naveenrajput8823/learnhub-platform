"use client";

import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Code2,
  Database,
  Globe,
  GraduationCap,
  PlayCircle,
  Sparkles,
  Users,
  Trophy,
  CheckCircle2,
} from "lucide-react";

const courses = [
  {
    id: 1,
    title: "Java Programming Masterclass",
    category: "Programming",
    instructor: "John Smith",
    lessons: "45 Lessons",
    level: "Beginner",
    icon: Code2,
    color: "bg-orange-50 text-orange-600",
  },
  {
    id: 2,
    title: "React.js Complete Course",
    category: "Web Development",
    instructor: "Sarah Johnson",
    lessons: "38 Lessons",
    level: "Intermediate",
    icon: Globe,
    color: "bg-blue-50 text-blue-600",
  },
  {
    id: 3,
    title: "Database Management System",
    category: "Database",
    instructor: "David Wilson",
    lessons: "32 Lessons",
    level: "Beginner",
    icon: Database,
    color: "bg-emerald-50 text-emerald-600",
  },
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      {/* Navbar */}
      <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 backdrop-blur">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-600 text-white">
              <GraduationCap size={23} />
            </div>
            <span className="text-xl font-bold tracking-tight">
              Learn<span className="text-violet-600">Hub</span>
            </span>
          </Link>

          <div className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
            <a href="#home" className="transition hover:text-violet-600">Home</a>
            <a href="#courses" className="transition hover:text-violet-600">Courses</a>
            <a href="#features" className="transition hover:text-violet-600">Features</a>
            <Link href="/help" className="transition hover:text-violet-600">Help</Link>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="hidden rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 sm:block"
            >
              Login
            </Link>
            <Link
              href="/register"
              className="rounded-xl bg-violet-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-violet-700"
            >
              Get Started
            </Link>
          </div>
        </nav>
      </header>

      {/* Hero */}
      <section id="home" className="overflow-hidden bg-gradient-to-br from-violet-50 via-white to-indigo-50">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 md:grid-cols-2 lg:px-8 lg:py-28">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet-100 bg-white px-4 py-2 text-sm font-semibold text-violet-700 shadow-sm">
              <Sparkles size={16} />
              Learn something new every day
            </div>

            <h1 className="max-w-xl text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Build Your Skills.
              <span className="block text-violet-600">Shape Your Future.</span>
            </h1>

            <p className="mt-6 max-w-lg text-base leading-8 text-slate-600 sm:text-lg">
              Discover practical courses, learn from structured content, and
              move closer to your career goals with LearnHub.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/course-library"
                className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-violet-200 transition hover:bg-violet-700"
              >
                Explore Courses
                <ArrowRight size={18} />
              </Link>

              <Link
                href="/register"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-sm font-semibold text-slate-700 transition hover:border-violet-300 hover:text-violet-700"
              >
                Create Free Account
              </Link>
            </div>

            <div className="mt-9 flex flex-wrap gap-5 text-sm text-slate-500">
              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-emerald-500" />
                Structured Learning
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-emerald-500" />
                Learn at Your Pace
              </span>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -left-8 -top-8 h-40 w-40 rounded-full bg-violet-200/50 blur-3xl" />
            <div className="absolute -bottom-8 -right-8 h-40 w-40 rounded-full bg-indigo-200/50 blur-3xl" />

            <div className="relative rounded-3xl border border-white bg-white p-5 shadow-2xl shadow-violet-100 sm:p-8">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-slate-500">Your Learning Space</p>
                  <h3 className="mt-1 text-xl font-bold">Start Learning Today</h3>
                </div>
                <div className="rounded-xl bg-violet-50 p-3 text-violet-600">
                  <BookOpen size={25} />
                </div>
              </div>

              <div className="mt-8 space-y-4">
                <div className="rounded-2xl bg-orange-50 p-5">
                  <div className="flex items-center gap-4">
                    <div className="rounded-xl bg-white p-3 text-orange-600">
                      <Code2 size={25} />
                    </div>
                    <div>
                      <h4 className="font-bold">Java Development</h4>
                      <p className="mt-1 text-xs text-slate-500">Programming fundamentals</p>
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl bg-blue-50 p-5">
                  <div className="flex items-center gap-4">
                    <div className="rounded-xl bg-white p-3 text-blue-600">
                      <Globe size={25} />
                    </div>
                    <div>
                      <h4 className="font-bold">Frontend Development</h4>
                      <p className="mt-1 text-xs text-slate-500">Build modern web interfaces</p>
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl bg-emerald-50 p-5">
                  <div className="flex items-center gap-4">
                    <div className="rounded-xl bg-white p-3 text-emerald-600">
                      <Database size={25} />
                    </div>
                    <div>
                      <h4 className="font-bold">Database Skills</h4>
                      <p className="mt-1 text-xs text-slate-500">Understand data management</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex items-center gap-3 rounded-xl bg-violet-600 p-4 text-white">
                <PlayCircle size={28} />
                <div>
                  <p className="text-sm font-bold">Your next lesson awaits</p>
                  <p className="mt-1 text-xs text-violet-100">Explore courses and get started</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-slate-100 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-5 py-10 md:grid-cols-4 lg:px-8">
          {[
            { value: "Practical", label: "Learning Approach", icon: GraduationCap },
            { value: "Flexible", label: "Learning Schedule", icon: BookOpen },
            { value: "Community", label: "Knowledge Sharing", icon: Users },
            { value: "Progress", label: "Track Your Learning", icon: Trophy },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.label} className="text-center">
                <Icon size={25} className="mx-auto text-violet-600" />
                <h3 className="mt-3 text-xl font-bold">{item.value}</h3>
                <p className="mt-1 text-xs text-slate-500 sm:text-sm">{item.label}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Courses */}
      <section id="courses" className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-violet-600">
              Explore Learning
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Popular Courses
            </h2>
            <p className="mt-3 text-slate-500">
              Explore courses designed to help you develop practical skills.
            </p>
          </div>

          <Link
            href="/course-library"
            className="inline-flex items-center gap-2 text-sm font-bold text-violet-600 hover:text-violet-800"
          >
            View All Courses <ArrowRight size={17} />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {courses.map((course) => {
            const Icon = course.icon;
            return (
              <article
                key={course.id}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="flex h-44 items-center justify-center bg-gradient-to-br from-violet-50 to-indigo-100">
                  <div className={`rounded-2xl p-6 ${course.color}`}>
                    <Icon size={48} />
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-violet-50 px-3 py-1 text-xs font-semibold text-violet-700">
                      {course.category}
                    </span>
                    <span className="text-xs text-slate-500">{course.level}</span>
                  </div>

                  <h3 className="mt-4 text-lg font-bold">{course.title}</h3>
                  <p className="mt-2 text-sm text-slate-500">
                    Instructor: {course.instructor}
                  </p>
                  <p className="mt-2 text-xs text-slate-500">{course.lessons}</p>

                  <Link
                    href={`/courses/${course.id}`}
                    className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl border border-violet-200 py-3 text-sm font-bold text-violet-700 transition hover:bg-violet-50"
                  >
                    View Course <ArrowRight size={16} />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Features */}
      <section id="features" className="bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-widest text-violet-600">
              Why LearnHub
            </p>
            <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
              Learning Made Simple
            </h2>
            <p className="mt-4 leading-7 text-slate-500">
              Everything you need to organize your learning journey in one place.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              {
                icon: BookOpen,
                title: "Structured Courses",
                description: "Explore organized learning content across different technology topics.",
              },
              {
                icon: Trophy,
                title: "Track Your Progress",
                description: "Keep track of your learning activity and course progress.",
              },
              {
                icon: Users,
                title: "Learning Community",
                description: "Connect with learners and exchange ideas and knowledge.",
              },
            ].map((feature) => {
              const Icon = feature.icon;
              return (
                <div key={feature.title} className="rounded-2xl border border-slate-200 bg-white p-7">
                  <div className="inline-flex rounded-xl bg-violet-50 p-3 text-violet-600">
                    <Icon size={25} />
                  </div>
                  <h3 className="mt-5 text-lg font-bold">{feature.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-500">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 py-20">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl bg-gradient-to-r from-violet-700 to-indigo-700 px-7 py-14 text-center text-white sm:px-14">
          <h2 className="text-3xl font-extrabold sm:text-4xl">
            Ready to Start Learning?
          </h2>
          <p className="mx-auto mt-4 max-w-xl leading-7 text-violet-100">
            Create your LearnHub account and take the next step in your learning journey.
          </p>
          <Link
            href="/register"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-7 py-3.5 text-sm font-bold text-violet-700 transition hover:bg-violet-50"
          >
            Get Started Free <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-8 sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <Link href="/" className="flex items-center gap-2">
            <GraduationCap className="text-violet-600" size={24} />
            <span className="text-lg font-bold">
              Learn<span className="text-violet-600">Hub</span>
            </span>
          </Link>

          <div className="flex flex-wrap gap-5 text-sm text-slate-500">
            <Link href="/course-library" className="hover:text-violet-600">Courses</Link>
            <Link href="/help" className="hover:text-violet-600">Help</Link>
            <Link href="/privacy" className="hover:text-violet-600">Privacy</Link>
            <Link href="/terms" className="hover:text-violet-600">Terms</Link>
            <Link href="/login" className="hover:text-violet-600">Login</Link>
          </div>

          <p className="text-xs text-slate-400">
            © 2026 LearnHub. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}