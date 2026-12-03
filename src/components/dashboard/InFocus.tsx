
import {
  Target,
  Clock3,
  ArrowRight,
  Code2,
  Server,
  Sparkles,
} from "lucide-react";

const focusItems = [
  {
    id: 1,
    title: "Improve Your Java Skills",
    description:
      "Practice Core Java, OOP concepts, and problem-solving to strengthen your programming foundation.",
    duration: "20 min daily",
    category: "Programming",
    icon: Code2,
    gradient: "from-blue-600 to-indigo-600",
    iconBackground: "bg-blue-50",
    iconColor: "text-blue-600",
    target: "Daily Practice",
  },
  {
    id: 2,
    title: "Build Backend Projects",
    description:
      "Learn Spring Boot by building practical REST APIs and understanding real-world backend development.",
    duration: "30 min daily",
    category: "Backend Development",
    icon: Server,
    gradient: "from-emerald-500 to-teal-600",
    iconBackground: "bg-emerald-50",
    iconColor: "text-emerald-600",
    target: "Project Building",
  },
];

export default function InFocus() {
  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="mb-2 flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-50 text-amber-600">
              <Target size={17} />
            </div>

            <span className="text-xs font-bold uppercase tracking-wider text-amber-600">
              Personal Goals
            </span>
          </div>

          <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
            In Focus
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Small steps every day lead to big progress.
          </p>
        </div>

        <div className="hidden items-center gap-2 rounded-full bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-700 sm:flex">
          <Sparkles size={14} />
          Stay Consistent
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        {focusItems.map((item) => {
          const Icon = item.icon;

          return (
            <article
              key={item.id}
              className="group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-xl hover:shadow-slate-200/50 sm:p-6"
            >
              <div
                className={`pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-gradient-to-br ${item.gradient} opacity-[0.06] blur-2xl transition-opacity group-hover:opacity-15`}
              />

              <div className="relative">
                <div className="flex items-start justify-between gap-4">
                  <div
                    className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl ${item.iconBackground} ${item.iconColor} transition-transform duration-300 group-hover:scale-110`}
                  >
                    <Icon size={26} strokeWidth={1.8} />
                  </div>

                  <span className="rounded-full border border-slate-100 bg-slate-50 px-3 py-1.5 text-[11px] font-semibold text-slate-500">
                    {item.category}
                  </span>
                </div>

                <h3 className="mt-5 text-lg font-bold tracking-tight text-slate-900 transition-colors group-hover:text-indigo-600">
                  {item.title}
                </h3>

                <p className="mt-2 min-h-12 text-sm leading-6 text-slate-500">
                  {item.description}
                </p>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                  <div className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-50 text-slate-500">
                      <Clock3 size={16} />
                    </div>

                    <div>
                      <p className="text-[10px] font-medium uppercase tracking-wider text-slate-400">
                        Daily Target
                      </p>
                      <p className="mt-0.5 text-xs font-bold text-slate-700">
                        {item.duration}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-xs font-semibold text-indigo-600 transition-all group-hover:gap-3">
                    {item.target}
                    <ArrowRight size={16} />
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
