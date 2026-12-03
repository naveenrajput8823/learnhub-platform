
"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowLeft,
  HelpCircle,
  MessageCircle,
  Mail,
  BookOpen,
  ChevronDown,
  Send,
  CircleHelp,
} from "lucide-react";

const faqs = [
  {
    question: "How can I enroll in a course?",
    answer:
      "Open the Course Library, select your preferred course, and click the Enroll Now button. Currently, enrollment is demonstrated using frontend state.",
  },
  {
    question: "How can I track my learning progress?",
    answer:
      "Visit the My Learning page to view your enrolled courses and their displayed progress.",
  },
  {
    question: "Can I update my profile information?",
    answer:
      "Yes. Open your Profile page to view and update the available profile details and images.",
  },
  {
    question: "I forgot my password. What should I do?",
    answer:
      "Visit the Forgot Password page and enter your registered email address. Password recovery is currently a frontend demonstration.",
  },
  {
    question: "Are courses and articles available for free?",
    answer:
      "Course prices and learning content shown in this version are sample data. Actual access and pricing will depend on the platform's future setup.",
  },
];

export default function HelpPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!name.trim() || !email.trim() || !message.trim()) {
      return;
    }

    setSubmitted(true);
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-slate-600 transition hover:text-violet-600"
        >
          <ArrowLeft size={17} />
          Back to Dashboard
        </Link>

        <div className="overflow-hidden rounded-3xl bg-gradient-to-br from-violet-700 via-purple-600 to-indigo-600 p-8 text-white shadow-lg sm:p-12">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/20 bg-white/15">
            <HelpCircle size={30} />
          </div>

          <p className="mt-6 text-xs font-bold uppercase tracking-widest text-violet-200">
            LearnHub Support Center
          </p>

          <h1 className="mt-3 text-3xl font-extrabold sm:text-4xl">
            How Can We Help You?
          </h1>

          <p className="mt-3 max-w-2xl text-sm leading-7 text-violet-100 sm:text-base">
            Find answers to common questions or send us a message. We are here
            to help you with your learning experience.
          </p>
        </div>

        {/* Support Options */}
        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
              <BookOpen size={23} />
            </div>

            <h2 className="mt-4 font-bold text-slate-900">Learning Support</h2>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              Explore your courses, learning progress, and technical articles.
            </p>

            <Link
              href="/course-library"
              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-violet-600 hover:text-violet-800"
            >
              Explore Courses →
            </Link>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <MessageCircle size={23} />
            </div>

            <h2 className="mt-4 font-bold text-slate-900">Community Support</h2>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              Connect with learners and explore technical discussions.
            </p>

            <Link
              href="/community"
              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-800"
            >
              Visit Community →
            </Link>
          </div>
        </div>

        <section className="mt-10 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="mb-6 flex items-center gap-3">
            <CircleHelp className="text-violet-600" size={24} />
            <h2 className="text-xl font-bold text-slate-900">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="divide-y divide-slate-100">
            {faqs.map((faq, index) => (
              <div key={index} className="py-4">
                <button
                  type="button"
                  onClick={() =>
                    setOpenFaq(openFaq === index ? null : index)
                  }
                  className="flex w-full items-center justify-between gap-4 text-left"
                >
                  <span className="text-sm font-semibold text-slate-800">
                    {faq.question}
                  </span>

                  <ChevronDown
                    size={18}
                    className={`shrink-0 text-slate-400 transition-transform ${
                      openFaq === index ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {openFaq === index && (
                  <p className="mt-3 pr-8 text-sm leading-7 text-slate-500">
                    {faq.answer}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>

        <section className="mt-10 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="mb-7">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
              <Mail size={23} />
            </div>

            <h2 className="mt-4 text-xl font-bold text-slate-900">
              Contact Support
            </h2>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              Describe your question or issue below.
            </p>
          </div>

          {submitted ? (
            <div className="rounded-2xl border border-emerald-100 bg-emerald-50 p-6">
              <h3 className="font-bold text-emerald-800">
                Message submitted successfully!
              </h3>
              <p className="mt-2 text-sm text-emerald-700">
                This is a frontend demonstration. Your message has not been
                sent to a support team.
              </p>

              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-4 text-sm font-semibold text-emerald-800 underline"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="support-name"
                    className="mb-2 block text-sm font-semibold text-slate-700"
                  >
                    Your Name
                  </label>

                  <input
                    id="support-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-violet-500 focus:ring-4 focus:ring-violet-100"
                  />
                </div>

                <div>
                  <label
                    htmlFor="support-email"
                    className="mb-2 block text-sm font-semibold text-slate-700"
                  >
                    Email Address
                  </label>

                  <input
                    id="support-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-violet-500 focus:ring-4 focus:ring-violet-100"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="support-message"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  How can we help?
                </label>

                <textarea
                  id="support-message"
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Describe your question or issue..."
                  className="w-full resize-none rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-violet-500 focus:ring-4 focus:ring-violet-100"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-violet-700"
              >
                Submit Message
                <Send size={16} />
              </button>
            </form>
          )}
        </section>

        <p className="mt-8 text-center text-xs text-slate-400">
          LearnHub Support Center · Your learning journey matters.
        </p>
      </div>
    </main>
  );
}
