
import Link from "next/link";
import {
  ArrowLeft,
  FileText,
  BookOpen,
  UserCheck,
  ShieldCheck,
  AlertCircle,
} from "lucide-react";

const sections = [
  {
    icon: UserCheck,
    title: "Account Responsibilities",
    content:
      "Users are responsible for providing accurate account information and maintaining the confidentiality of their login credentials. You are responsible for activities performed through your account.",
  },
  {
    icon: BookOpen,
    title: "Learning Content",
    content:
      "Courses, articles, and learning resources on LearnHub are provided for educational purposes. Users should not copy, redistribute, or commercially use platform content without appropriate permission.",
  },
  {
    icon: ShieldCheck,
    title: "Acceptable Use",
    content:
      "Users must not misuse the platform, attempt unauthorized access, disrupt services, or engage in activities that negatively affect other users.",
  },
  {
    icon: AlertCircle,
    title: "Platform Availability",
    content:
      "We aim to provide a reliable learning experience, but uninterrupted availability cannot be guaranteed. Features and content may change as the platform develops.",
  },
];

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-slate-600 transition hover:text-violet-600"
        >
          <ArrowLeft size={17} />
          Back to Dashboard
        </Link>

        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-50 text-violet-600">
            <FileText size={30} />
          </div>

          <p className="mt-6 text-xs font-bold uppercase tracking-widest text-violet-600">
            LearnHub Legal
          </p>

          <h1 className="mt-2 text-3xl font-extrabold text-slate-900 sm:text-4xl">
            Terms & Conditions
          </h1>

          <p className="mt-3 text-sm text-slate-500">
            Last updated: December 2, 2026
          </p>

          <p className="mt-8 text-base leading-8 text-slate-600">
            Welcome to LearnHub. These Terms & Conditions describe the basic
            rules for accessing and using our learning platform. By using
            LearnHub, you agree to follow these terms.
          </p>

          <div className="mt-10 space-y-8">
            {sections.map((section) => {
              const Icon = section.icon;

              return (
                <section key={section.title} className="flex gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
                    <Icon size={21} />
                  </div>

                  <div>
                    <h2 className="text-lg font-bold text-slate-900">
                      {section.title}
                    </h2>

                    <p className="mt-2 text-sm leading-7 text-slate-600">
                      {section.content}
                    </p>
                  </div>
                </section>
              );
            })}
          </div>

          <div className="mt-10 rounded-2xl bg-violet-50/70 p-5">
            <h2 className="font-bold text-violet-900">
              Questions About These Terms?
            </h2>

            <p className="mt-2 text-sm leading-7 text-violet-900/75">
              If you have questions about using LearnHub, visit our Help &
              Support page.
            </p>

            <Link
              href="/help"
              className="mt-3 inline-block text-sm font-semibold text-violet-700 hover:text-violet-900"
            >
              Get Help →
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
