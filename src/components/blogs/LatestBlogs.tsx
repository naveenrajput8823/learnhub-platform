
import Link from "next/link";

import {
  ArrowUpRight,
  BookOpen,
  Clock3,
  Code2,
  Server,
  Layers3,
  Sparkles,
} from "lucide-react";

const blogs = [
  {
    id: 1,
    category: "Java",
    title: "Understanding Java 21 Features",
    description:
      "Explore modern Java features and understand how they improve application development.",
    readTime: "5 min read",
    icon: Code2,
    gradient: "from-orange-500 via-amber-500 to-yellow-400",
    iconColor: "text-white",
    badge: "bg-orange-50 text-orange-700",
    label: "PROGRAMMING",
  },
  {
    id: 2,
    category: "Spring Boot",
    title: "Building REST APIs with Spring Boot",
    description:
      "Learn the fundamentals of creating scalable backend REST APIs.",
    readTime: "8 min read",
    icon: Server,
    gradient: "from-emerald-600 via-teal-500 to-cyan-500",
    iconColor: "text-white",
    badge: "bg-emerald-50 text-emerald-700",
    label: "BACKEND",
  },
  {
    id: 3,
    category: "Technology",
    title: "Introduction to Microservices",
    description:
      "Understand microservice architecture and how independent services communicate.",
    readTime: "6 min read",
    icon: Layers3,
    gradient: "from-violet-600 via-purple-500 to-fuchsia-500",
    iconColor: "text-white",
    badge: "bg-violet-50 text-violet-700",
    label: "ARCHITECTURE",
  },
];

export default function LatestBlogs() {
  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="mb-2 flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-50 text-violet-600">
              <BookOpen size={17} />
            </div>

            <span className="text-xs font-bold uppercase tracking-wider text-violet-600">
              Knowledge Hub
            </span>
          </div>

          <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
            Latest Articles
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Explore articles and improve your technical knowledge.
          </p>
        </div>

        <div className="hidden items-center gap-2 rounded-full bg-violet-50 px-3 py-2 text-xs font-semibold text-violet-700 sm:flex">
          <Sparkles size={14} />
          Keep Exploring
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {blogs.map((blog) => {
          const Icon = blog.icon;

          return (
            <article
              key={blog.id}
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-violet-200 hover:shadow-xl hover:shadow-slate-200/60"
            >
              <div
                className={`relative flex h-44 items-center justify-center overflow-hidden bg-gradient-to-br ${blog.gradient}`}
              >
                <div className="absolute -right-10 -top-16 h-48 w-48 rounded-full border border-white/15" />

                <div className="absolute -bottom-16 -left-8 h-40 w-40 rounded-full border border-white/15" />

                <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl border border-white/20 bg-white/15 shadow-lg backdrop-blur-sm transition-transform duration-300 group-hover:scale-110">
                  <Icon
                    size={38}
                    strokeWidth={1.7}
                    className={blog.iconColor}
                  />
                </div>

                <span className="absolute bottom-4 left-4 text-[10px] font-bold tracking-[2px] text-white/80">
                  {blog.label}
                </span>

                <div className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/15 text-white backdrop-blur-sm">
                  <ArrowUpRight size={18} />
                </div>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <div>
                  <span
                    className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${blog.badge}`}
                  >
                    {blog.category}
                  </span>

                  <h3 className="mt-4 line-clamp-2 min-h-14 text-lg font-bold leading-7 text-slate-900 transition-colors group-hover:text-violet-600">
                    {blog.title}
                  </h3>

                  <p className="mt-2 line-clamp-3 text-sm leading-6 text-slate-500">
                    {blog.description}
                  </p>
                </div>

                <div className="mt-auto mt-6 flex items-center justify-between gap-3 border-t border-slate-100 pt-5">
                  <div className="flex items-center gap-2 text-xs font-medium text-slate-400">
                    <Clock3 size={15} />
                    {blog.readTime}
                  </div>

                  <Link
                    href={`/articles/${blog.id}`}
                    className="flex items-center gap-1 text-sm font-semibold text-violet-600 transition hover:text-violet-800"
                  >
                    Read Article
                    <ArrowUpRight size={16} />
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
