
import Sidebar from "@/components/layout/Sidebar";
import Navbar from "@/components/layout/Navbar";

import ActivityStats from "@/components/dashboard/ActivityStats";
import PromotionalBanner from "@/components/dashboard/PromotionalBanner";
import LearningSection from "@/components/dashboard/LearningSection";
import InFocus from "@/components/dashboard/InFocus";
import ChatWidget from "@/components/dashboard/ChatWidget";
import LatestBlogs from "@/components/blogs/LatestBlogs";
import Footer from "@/components/layout/Footer";

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 md:flex">

      <Sidebar />

      <main className="min-w-0 flex-1 pb-24 md:pb-0">

        <Navbar />

        <section className="mx-auto w-full max-w-[1600px] space-y-8 px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-9">

          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-[2px] text-indigo-600">
                Overview
              </p>

              <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Hello, Learner! 👋
              </h2>

              <p className="mt-2 text-sm leading-6 text-slate-500">
                Continue your learning journey and achieve your goals.
              </p>
            </div>
          </div>

          <PromotionalBanner />

          <ActivityStats />

          <LearningSection />

          <InFocus />

          <LatestBlogs />

        </section>

        <ChatWidget />

        <Footer />

      </main>
    </div>
  );
}
