
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Code2,
  Database,
  Globe,
  GraduationCap,
  Play,
} from "lucide-react";

interface CourseCardProps {
  title: string;
  instructor: string;
  category: string;
  progress: number;
}

const categoryStyles: Record<
  string,
  {
    icon: typeof BookOpen;
    gradient: string;
    iconColor: string;
    badge: string;
  }
> = {
  Programming: {
    icon: Code2,
    gradient: "from-indigo-600 via-blue-600 to-cyan-500",
    iconColor: "text-white",
    badge: "bg-indigo-50 text-indigo-700",
  },
  "Web Development": {
    icon: Globe,
    gradient: "from-violet-600 via-purple-600 to-fuchsia-500",
    iconColor: "text-white",
    badge: "bg-violet-50 text-violet-700",
  },
  Database: {
    icon: Database,
    gradient: "from-emerald-600 via-teal-600 to-cyan-500",
    iconColor: "text-white",
    badge: "bg-emerald-50 text-emerald-700",
  },
};

export default function CourseCard({
  title,
  instructor,
  category,
  progress,
}: CourseCardProps) {
  const safeProgress = Math.min(100, Math.max(0, progress));
  const styles = categoryStyles[category] ?? {
    icon: BookOpen,
    gradient: "from-slate-700 to-slate-500",
    iconColor: "text-white",
    badge: "bg-slate-100 text-slate-700",
  };

  const Icon = styles.icon;
  const isCompleted = safeProgress === 100;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-xl hover:shadow-slate-200/60">

      <div
        className={`relative flex h-40 items-center justify-center overflow-hidden bg-gradient-to-br ${styles.gradient}`}
      >
        <div className="absolute -right-8 -top-12 h-40 w-40 rounded-full border border-white/15" />
        <div className="absolute -bottom-16 -left-8 h-44 w-44 rounded-full border border-white/15" />

        <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl border border-white/20 bg-white/15 shadow-lg backdrop-blur-sm transition-transform duration-300 group-hover:scale-110">
          <Icon size={38} strokeWidth={1.7} className={styles.iconColor} />
        </div>

        <div className="absolute bottom-3 left-4 flex items-center gap-1.5 rounded-full border border-white/20 bg-black/15 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-md">
          <GraduationCap size={14} />
          LearnHub Course
        </div>

        {isCompleted && (
          <span className="absolute right-3 top-3 rounded-full bg-white px-3 py-1 text-xs font-bold text-emerald-700 shadow-sm">
            Completed
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2">
          <span
            className={`rounded-full px-3 py-1 text-xs font-semibold ${styles.badge}`}
          >
            {category}
          </span>

          <span className="text-xs font-medium text-slate-400">
            {safeProgress}% complete
          </span>
        </div>

        <h3 className="mt-4 line-clamp-2 min-h-14 text-lg font-bold leading-7 text-slate-900 transition-colors group-hover:text-indigo-600">
          {title}
        </h3>

        <div className="mt-2 flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-slate-100 text-slate-600">
            <GraduationCap size={15} />
          </div>

          <p className="text-sm text-slate-500">
            {instructor}
          </p>
        </div>

        <div className="mt-6">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">
              Your Progress
            </span>

            <span className="text-xs font-bold text-indigo-600">
              {safeProgress}%
            </span>
          </div>

          <div
            className="h-2 overflow-hidden rounded-full bg-slate-100"
            role="progressbar"
            aria-label={`${title} progress`}
            aria-valuenow={safeProgress}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div
              className="h-full rounded-full bg-gradient-to-r from-indigo-600 to-blue-500 transition-all duration-700"
              style={{ width: `${safeProgress}%` }}
            />
          </div>
        </div>

        <div className="mt-auto pt-6">
          <Link
            href={`/courses/${category === "Programming" ? "1" : category === "Web Development" ? "2" : "3"}`}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white shadow-sm shadow-indigo-200 transition hover:bg-indigo-700"
          >
            <Play size={16} fill="currentColor" />
            {isCompleted ? "Review Course" : "Continue Learning"}
            <ArrowRight
              size={16}
              className="ml-auto transition-transform group-hover:translate-x-1"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}
