
import Link from "next/link";
import {
  ArrowRight,
  Play,
  BookOpen,
  GraduationCap,
  Sparkles,
} from "lucide-react";

export default function PromotionalBanner() {
  return (
    <section className="relative isolate overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-700 via-blue-700 to-blue-600 px-6 py-8 text-white shadow-xl shadow-blue-200/50 sm:px-9 sm:py-10 lg:px-12 lg:py-12">

      <div className="pointer-events-none absolute -right-20 -top-32 -z-10 h-80 w-80 rounded-full border border-white/10" />
      <div className="pointer-events-none absolute -right-10 -top-20 -z-10 h-64 w-64 rounded-full border border-white/10" />
      <div className="pointer-events-none absolute bottom-0 right-1/3 -z-10 h-40 w-40 rounded-full bg-cyan-400/10 blur-3xl" />

      <div className="relative flex flex-col items-center justify-between gap-10 lg:flex-row">

        <div className="max-w-2xl">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 backdrop-blur-sm">
            <Sparkles size={14} className="text-yellow-300" />
            <span className="text-xs font-semibold tracking-wide text-blue-50">
              YOUR LEARNING JOURNEY STARTS HERE
            </span>
          </div>

          <h2 className="text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            Learn New Skills.
            <br />
            <span className="text-cyan-300">
              Build Your Future.
            </span>
          </h2>

          <p className="mt-5 max-w-xl text-sm leading-7 text-blue-100 sm:text-base">
            Discover expert-led courses, improve your skills, and
            take the next step toward your career goals with LearnHub.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/course-library"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-indigo-700 shadow-lg transition hover:-translate-y-0.5 hover:bg-blue-50"
            >
              Explore Courses
              <ArrowRight size={17} />
            </Link>

            <Link
              href="/my-learning"
              className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
            >
              <Play size={16} />
              My Learning
            </Link>
          </div>
        </div>

        <div className="relative hidden h-56 w-64 flex-shrink-0 items-center justify-center lg:flex">

          <div className="absolute h-48 w-48 rounded-full border border-white/20 bg-white/5" />

          <div className="absolute right-5 top-2 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/20 bg-white/15 shadow-lg backdrop-blur-md">
            <GraduationCap size={28} className="text-cyan-200" />
          </div>

          <div className="relative z-10 flex h-36 w-36 rotate-[-6deg] items-center justify-center rounded-[30px] border border-white/20 bg-white/15 shadow-2xl backdrop-blur-xl">
            <BookOpen size={66} strokeWidth={1.5} className="text-white" />
          </div>

          <div className="absolute bottom-2 left-1 flex items-center gap-2 rounded-xl border border-white/20 bg-white/15 px-4 py-3 shadow-lg backdrop-blur-md">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-300 text-indigo-900">
              <Sparkles size={17} />
            </div>
            <div>
              <p className="text-xs font-bold text-white">Keep Growing</p>
              <p className="text-[10px] text-blue-100">One lesson at a time</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
