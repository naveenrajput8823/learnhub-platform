
import {
  BookOpen,
  GraduationCap,
  Clock3,
  TrendingUp,
  ArrowUpRight,
} from "lucide-react";

const stats = [
  {
    title: "My Courses",
    value: "0",
    description: "Enrolled courses",
    icon: BookOpen,
    iconStyle: "bg-blue-50 text-blue-600",
    progress: "0%",
    progressStyle: "bg-blue-500",
    trend: "Keep learning",
  },
  {
    title: "Completed",
    value: "0",
    description: "Courses completed",
    icon: GraduationCap,
    iconStyle: "bg-emerald-50 text-emerald-600",
    progress: "0%",
    progressStyle: "bg-emerald-500",
    trend: "Your achievements",
  },
  {
    title: "Learning Hours",
    value: "0",
    description: "Hours invested",
    icon: Clock3,
    iconStyle: "bg-violet-50 text-violet-600",
    progress: "0%",
    progressStyle: "bg-violet-500",
    trend: "Build your routine",
  },
];

export default function ActivityStats() {
  return (
    <section>
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold tracking-tight text-slate-900">
            Your Activity
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Track your learning progress
          </p>
        </div>

        <div className="hidden items-center gap-1.5 text-xs font-medium text-emerald-600 sm:flex">
          <TrendingUp size={15} />
          Keep growing
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="group rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-lg hover:shadow-slate-200/50 sm:p-6"
            >
              <div className="flex items-start justify-between">
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl ${stat.iconStyle}`}
                >
                  <Icon size={23} strokeWidth={2} />
                </div>

                <div className="rounded-lg p-2 text-slate-300 transition group-hover:bg-indigo-50 group-hover:text-indigo-600">
                  <ArrowUpRight size={18} />
                </div>
              </div>

              <div className="mt-6">
                <p className="text-sm font-medium text-slate-500">
                  {stat.title}
                </p>

                <div className="mt-1 flex items-baseline gap-2">
                  <h3 className="text-3xl font-bold tracking-tight text-slate-900">
                    {stat.value}
                  </h3>
                </div>

                <p className="mt-1 text-xs text-slate-400">
                  {stat.description}
                </p>
              </div>

              <div className="mt-6">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-xs font-medium text-slate-500">
                    Progress
                  </span>

                  <span className="text-xs font-semibold text-slate-700">
                    {stat.progress}
                  </span>
                </div>

                <div className="h-1.5 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className={`h-full rounded-full ${stat.progressStyle}`}
                    style={{ width: stat.progress }}
                  />
                </div>

                <p className="mt-3 text-xs font-medium text-slate-400">
                  {stat.trend}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
