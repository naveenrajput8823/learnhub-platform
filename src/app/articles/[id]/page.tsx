
"use client";

import { Suspense } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  BookOpen,
  Clock3,
  Code2,
  Server,
  Layers3,
  CalendarDays,
} from "lucide-react";

const articles = [
  {
    id: "1",
    category: "Java",
    title: "Understanding Java 21 Features",
    readTime: "5 min read",
    icon: Code2,
    gradient: "from-orange-500 via-amber-500 to-yellow-400",
    introduction:
      "Java 21 is an important Long-Term Support (LTS) release that introduces modern language features and improvements for developers.",
    sections: [
      {
        heading: "1. Virtual Threads",
        content:
          "Virtual Threads are lightweight threads managed by the Java runtime. They help developers build highly concurrent applications without creating a large number of expensive platform threads.",
      },
      {
        heading: "2. Record Patterns",
        content:
          "Record Patterns allow developers to deconstruct record values directly in pattern matching, making code cleaner and easier to understand.",
      },
      {
        heading: "3. Pattern Matching for switch",
        content:
          "Pattern Matching for switch allows more expressive conditional logic by matching values against types and patterns.",
      },
      {
        heading: "4. Sequenced Collections",
        content:
          "Sequenced Collections provide a uniform way to work with collections that have a defined encounter order.",
      },
    ],
    conclusion:
      "Java 21 provides powerful features that improve developer productivity, application performance, and code readability.",
  },
  {
    id: "2",
    category: "Spring Boot",
    title: "Building REST APIs with Spring Boot",
    readTime: "8 min read",
    icon: Server,
    gradient: "from-emerald-600 via-teal-500 to-cyan-500",
    introduction:
      "Spring Boot simplifies backend development by providing tools to create production-ready REST APIs with minimal configuration.",
    sections: [
      {
        heading: "1. Create a Spring Boot Project",
        content:
          "Start with Spring Initializr and select Spring Web, Spring Data JPA, and the database dependency required for your project.",
      },
      {
        heading: "2. Create a REST Controller",
        content:
          "Use @RestController to define HTTP endpoints. The @GetMapping, @PostMapping, @PutMapping, and @DeleteMapping annotations handle common HTTP operations.",
      },
      {
        heading: "3. Add a Service Layer",
        content:
          "Keep business logic inside service classes. This separation makes your application easier to maintain and test.",
      },
      {
        heading: "4. Connect a Database",
        content:
          "Spring Data JPA helps communicate with databases using repositories, entities, and query methods.",
      },
    ],
    conclusion:
      "By combining controllers, services, repositories, and database integration, you can build scalable and maintainable REST APIs using Spring Boot.",
  },
  {
    id: "3",
    category: "Microservices",
    title: "Introduction to Microservices",
    readTime: "6 min read",
    icon: Layers3,
    gradient: "from-violet-600 via-purple-500 to-fuchsia-500",
    introduction:
      "Microservices architecture is an approach where an application is divided into small, independently deployable services.",
    sections: [
      {
        heading: "1. Independent Services",
        content:
          "Each microservice focuses on a specific business capability and can be developed, deployed, and maintained independently.",
      },
      {
        heading: "2. Communication",
        content:
          "Services commonly communicate using REST APIs, messaging systems, or event-driven communication.",
      },
      {
        heading: "3. Database per Service",
        content:
          "Each service can own its data and database, reducing tight coupling between different business capabilities.",
      },
      {
        heading: "4. Scalability",
        content:
          "Individual services can be scaled independently according to their workload and resource requirements.",
      },
    ],
    conclusion:
      "Microservices can improve flexibility and independent deployment, but they also introduce challenges such as distributed communication, monitoring, and data consistency.",
  },
];

function ArticleContent() {
  const params = useParams<{ id: string }>();
  const article = articles.find((item) => item.id === params.id);

  if (!article) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-slate-900">
            Article Not Found
          </h1>
          <p className="mt-3 text-slate-500">
            The article you are looking for does not exist.
          </p>
          <Link
            href="/"
            className="mt-6 inline-flex rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-violet-700"
          >
            Back to Dashboard
          </Link>
        </div>
      </main>
    );
  }

  const Icon = article.icon;

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-slate-600 transition hover:text-violet-600"
        >
          <ArrowLeft size={17} />
          Back to Dashboard
        </Link>

        <article className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
          <div
            className={`relative flex min-h-64 items-center justify-center overflow-hidden bg-gradient-to-br ${article.gradient}`}
          >
            <div className="absolute -right-12 -top-16 h-64 w-64 rounded-full border border-white/20" />
            <div className="absolute -bottom-24 -left-10 h-64 w-64 rounded-full border border-white/20" />

            <div className="relative flex h-24 w-24 items-center justify-center rounded-3xl border border-white/30 bg-white/15 text-white shadow-xl backdrop-blur-sm">
              <Icon size={48} strokeWidth={1.5} />
            </div>
          </div>

          <div className="p-6 sm:p-10">
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-violet-50 px-3 py-1 text-xs font-bold text-violet-700">
                {article.category}
              </span>

              <span className="flex items-center gap-1.5 text-xs text-slate-400">
                <Clock3 size={14} />
                {article.readTime}
              </span>

              <span className="flex items-center gap-1.5 text-xs text-slate-400">
                <CalendarDays size={14} />
                LearnHub Article
              </span>
            </div>

            <h1 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl">
              {article.title}
            </h1>

            <div className="mt-8 border-b border-slate-100 pb-8">
              <h2 className="mb-3 text-xl font-bold text-slate-900">
                Introduction
              </h2>
              <p className="text-base leading-8 text-slate-600">
                {article.introduction}
              </p>
            </div>

            <div className="space-y-8 py-8">
              {article.sections.map((section, index) => (
                <section key={index}>
                  <h2 className="mb-3 text-xl font-bold text-slate-900">
                    {section.heading}
                  </h2>
                  <p className="text-base leading-8 text-slate-600">
                    {section.content}
                  </p>
                </section>
              ))}
            </div>

            <div className="rounded-2xl border border-violet-100 bg-violet-50/70 p-6">
              <h2 className="mb-3 flex items-center gap-2 text-lg font-bold text-violet-900">
                <BookOpen size={20} />
                Conclusion
              </h2>
              <p className="text-sm leading-7 text-violet-900/80">
                {article.conclusion}
              </p>
            </div>

            <div className="mt-8 border-t border-slate-100 pt-6">
              <Link
                href="/"
                className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-violet-700"
              >
                <ArrowLeft size={16} />
                Back to Dashboard
              </Link>
            </div>
          </div>
        </article>
      </div>
    </main>
  );
}

export default function ArticleDetailsPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-slate-50">
          <p className="text-sm font-medium text-slate-500">
            Loading article...
          </p>
        </div>
      }
    >
      <ArticleContent />
    </Suspense>
  );
}
