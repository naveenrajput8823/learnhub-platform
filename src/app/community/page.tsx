
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Search,
  MessageCircle,
  ThumbsUp,
  Plus,
  Users,
  TrendingUp,
  Clock,
  X,
} from "lucide-react";

const initialDiscussions = [
  {
    id: 1,
    title: "How should I start learning Java Backend Development?",
    category: "Programming",
    author: "Rahul Sharma",
    initials: "RS",
    time: "2 hours ago",
    replies: 12,
    likes: 24,
    description:
      "I have completed Core Java and OOP concepts. What should I learn next for backend development?",
  },
  {
    id: 2,
    title: "Best practices for building REST APIs with Spring Boot",
    category: "Backend",
    author: "Priya Verma",
    initials: "PV",
    time: "5 hours ago",
    replies: 8,
    likes: 18,
    description:
      "I am building my first Spring Boot project. Please share some useful REST API development practices.",
  },
  {
    id: 3,
    title: "React useEffect vs useMemo - when to use them?",
    category: "Frontend",
    author: "Amit Kumar",
    initials: "AK",
    time: "1 day ago",
    replies: 15,
    likes: 32,
    description:
      "Can someone explain the practical difference between useEffect and useMemo with examples?",
  },
  {
    id: 4,
    title: "How to prepare for Java Developer interviews?",
    category: "Career",
    author: "Neha Singh",
    initials: "NS",
    time: "1 day ago",
    replies: 21,
    likes: 41,
    description:
      "I am preparing for Java developer interviews. Which topics should I prioritize?",
  },
];

const categories = [
  "All",
  "Programming",
  "Backend",
  "Frontend",
  "Career",
];

export default function CommunityPage() {
  const [discussions, setDiscussions] = useState(initialDiscussions);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("Programming");

  const filteredDiscussions = useMemo(() => {
    return discussions.filter((discussion) => {
      const matchesSearch =
        discussion.title.toLowerCase().includes(search.toLowerCase()) ||
        discussion.description.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        selectedCategory === "All" ||
        discussion.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [discussions, search, selectedCategory]);

  const handleCreateDiscussion = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!title.trim() || !description.trim()) return;

    const newDiscussion = {
      id: Date.now(),
      title: title.trim(),
      category,
      author: "You",
      initials: "YO",
      time: "Just now",
      replies: 0,
      likes: 0,
      description: description.trim(),
    };

    setDiscussions((previous) => [newDiscussion, ...previous]);
    setTitle("");
    setDescription("");
    setCategory("Programming");
    setShowForm(false);
    setSelectedCategory("All");
    setSearch("");
  };

  const handleLike = (discussionId: number) => {
    setDiscussions((previous) =>
      previous.map((discussion) =>
        discussion.id === discussionId
          ? { ...discussion, likes: discussion.likes + 1 }
          : discussion
      )
    );
  };

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <Link
          href="/"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-blue-600"
        >
          <ArrowLeft size={17} />
          Back to Dashboard
        </Link>

        {/* Hero Section */}
        <section className="mb-8 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 p-8 text-white sm:p-10">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-blue-100">
                Learn Together
              </p>

              <h1 className="mt-3 text-3xl font-bold sm:text-4xl">
                LearnHub Community
              </h1>

              <p className="mt-3 max-w-xl text-sm leading-6 text-blue-100">
                Connect with learners, ask questions, share knowledge and
                grow together.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setShowForm(true)}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-blue-600 transition hover:bg-blue-50"
            >
              <Plus size={18} />
              Start Discussion
            </button>
          </div>
        </section>

        {/* Statistics */}
        <div className="mb-8 grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <Users size={23} className="text-blue-600" />
            <p className="mt-3 text-2xl font-bold text-slate-900">
              1,250+
            </p>
            <p className="text-sm text-slate-500">Community Members</p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <MessageCircle size={23} className="text-green-600" />
            <p className="mt-3 text-2xl font-bold text-slate-900">
              {discussions.length}
            </p>
            <p className="text-sm text-slate-500">Discussions</p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <TrendingUp size={23} className="text-purple-600" />
            <p className="mt-3 text-2xl font-bold text-slate-900">
              Active
            </p>
            <p className="text-sm text-slate-500">Learning Community</p>
          </div>
        </div>

        {/* Discussions */}
        <section>
          <div className="mb-6">
            <h2 className="text-xl font-bold text-slate-900">
              Latest Discussions
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Explore questions and conversations from learners.
            </p>
          </div>

          {/* Search */}
          <div className="mb-5 flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3">
            <Search size={19} className="text-slate-400" />
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search discussions..."
              className="w-full text-sm text-slate-700 outline-none"
            />
          </div>

          {/* Category Filters */}
          <div className="mb-6 flex flex-wrap gap-2">
            {categories.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setSelectedCategory(item)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  selectedCategory === item
                    ? "bg-blue-600 text-white"
                    : "border border-slate-200 bg-white text-slate-600 hover:text-blue-600"
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          {/* Discussion Cards */}
          <div className="space-y-4">
            {filteredDiscussions.map((discussion) => (
              <article
                key={discussion.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md sm:p-6"
              >
                <div className="flex flex-col gap-4 sm:flex-row">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-600">
                    {discussion.initials}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="mb-3 flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-600">
                        {discussion.category}
                      </span>

                      <span className="flex items-center gap-1 text-xs text-slate-400">
                        <Clock size={13} />
                        {discussion.time}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-slate-900">
                      {discussion.title}
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-slate-500">
                      {discussion.description}
                    </p>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-4">
                      <span className="text-sm font-medium text-slate-600">
                        By {discussion.author}
                      </span>

                      <div className="flex items-center gap-4">
                        <span className="flex items-center gap-1.5 text-sm text-slate-500">
                          <MessageCircle size={17} />
                          {discussion.replies} Replies
                        </span>

                        <button
                          type="button"
                          onClick={() => handleLike(discussion.id)}
                          aria-label={`Like ${discussion.title}`}
                          className="flex items-center gap-1.5 text-sm text-slate-500 transition hover:text-blue-600"
                        >
                          <ThumbsUp size={17} />
                          {discussion.likes}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {filteredDiscussions.length === 0 && (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-5 py-16 text-center">
              <MessageCircle
                size={35}
                className="mx-auto text-slate-400"
              />
              <h3 className="mt-4 font-semibold text-slate-800">
                No discussions found
              </h3>
              <p className="mt-2 text-sm text-slate-500">
                Try another search or category.
              </p>
            </div>
          )}
        </section>

        {/* Create Discussion Modal */}
        {showForm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4">
            <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">
              <div className="mb-5 flex items-center justify-between">
                <h2 className="text-xl font-bold text-slate-900">
                  Start a Discussion
                </h2>

                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  aria-label="Close form"
                  className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
                >
                  <X size={20} />
                </button>
              </div>

              <form onSubmit={handleCreateDiscussion} className="space-y-4">
                <div>
                  <label
                    htmlFor="discussion-title"
                    className="mb-2 block text-sm font-medium text-slate-700"
                  >
                    Discussion Title
                  </label>

                  <input
                    id="discussion-title"
                    type="text"
                    required
                    maxLength={120}
                    value={title}
                    onChange={(event) => setTitle(event.target.value)}
                    placeholder="What would you like to discuss?"
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label
                    htmlFor="discussion-category"
                    className="mb-2 block text-sm font-medium text-slate-700"
                  >
                    Category
                  </label>

                  <select
                    id="discussion-category"
                    value={category}
                    onChange={(event) => setCategory(event.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500"
                  >
                    {categories
                      .filter((item) => item !== "All")
                      .map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="discussion-description"
                    className="mb-2 block text-sm font-medium text-slate-700"
                  >
                    Description
                  </label>

                  <textarea
                    id="discussion-description"
                    required
                    rows={4}
                    maxLength={1000}
                    value={description}
                    onChange={(event) => setDescription(event.target.value)}
                    placeholder="Write your question or discussion details..."
                    className="w-full resize-none rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                  />
                </div>

                <div className="flex justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowForm(false)}
                    className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
                  >
                    Publish Discussion
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
