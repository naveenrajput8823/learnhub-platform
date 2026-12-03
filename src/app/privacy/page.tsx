
import Link from "next/link";
import { ArrowLeft, ShieldCheck, Lock, Database, UserCheck } from "lucide-react";

const sections = [
  {
    icon: Database,
    title: "Information We Collect",
    content:
      "LearnHub may collect information such as your name, email address, profile details, and learning activity when you use the platform.",
  },
  {
    icon: Lock,
    title: "How We Use Information",
    content:
      "Information may be used to manage your account, display learning progress, improve platform functionality, and provide a better learning experience.",
  },
  {
    icon: ShieldCheck,
    title: "Data Protection",
    content:
      "We aim to protect user information through appropriate security practices. No online platform can guarantee absolute security.",
  },
  {
    icon: UserCheck,
    title: "Your Privacy Choices",
    content:
      "You can review and update available profile information through your account settings. You may also contact the platform team with privacy-related questions.",
  },
];

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <Link href="/" className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-violet-600">
          <ArrowLeft size={17} />
          Back to Dashboard
        </Link>

        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-50 text-violet-600">
            <ShieldCheck size={30} />
          </div>

          <p className="mt-6 text-xs font-bold uppercase tracking-widest text-violet-600">
            LearnHub Legal
          </p>

          <h1 className="mt-2 text-3xl font-extrabold text-slate-900 sm:text-4xl">
            Privacy Policy
          </h1>

          <p className="mt-3 text-sm text-slate-500">
            Last updated: December 2, 2026
          </p>

          <p className="mt-8 leading-8 text-slate-600">
            This Privacy Policy explains how LearnHub handles information when
            users access and interact with the learning platform. By using
            LearnHub, you acknowledge this policy.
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

          <div className="mt-10 rounded-2xl bg-slate-50 p-5">
            <h2 className="font-bold text-slate-900">Contact Us</h2>
            <p className="mt-2 text-sm leading-7 text-slate-600">
              If you have questions about this Privacy Policy, please use the
              Help & Support page.
            </p>
            <Link href="/help" className="mt-3 inline-block text-sm font-semibold text-violet-600 hover:text-violet-800">
              Visit Help & Support →
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
