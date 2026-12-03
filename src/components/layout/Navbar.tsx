
"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useSyncExternalStore } from "react";

import {
  Bell,
  Search,
  LogIn,
  ChevronDown,
  User,
  Settings,
  LogOut,
  X,
} from "lucide-react";

import { clearAccessToken } from "@/lib/auth";

function subscribeToAuth(callback: () => void) {
  window.addEventListener("learnhub-auth-change", callback);

  return () => {
    window.removeEventListener("learnhub-auth-change", callback);
  };
}

function getAuthSnapshot() {
  return document.cookie
    .split("; ")
    .some((cookie) => cookie.startsWith("learnhub_access_token="));
}

function getServerSnapshot() {
  return false;
}

export default function Navbar() {
  const router = useRouter();

  const isLoggedIn = useSyncExternalStore(
    subscribeToAuth,
    getAuthSnapshot,
    getServerSnapshot
  );

  const [search, setSearch] = useState("");
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  const handleLogout = () => {
    clearAccessToken();

    window.dispatchEvent(
      new Event("learnhub-auth-change")
    );

    setShowProfile(false);

    router.push("/");
    router.refresh();
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-xl">
      <div className="flex min-h-[76px] items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">

        <div className="min-w-0">
          <h1 className="truncate text-lg font-bold tracking-tight text-slate-900 sm:text-xl">
            Learning Dashboard
          </h1>

          <p className="mt-0.5 hidden text-xs text-slate-500 sm:block">
            Welcome back! Continue your learning journey.
          </p>
        </div>

        <div className="flex items-center gap-2 sm:gap-4">

          <div className="relative hidden w-48 lg:block xl:w-64">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search anything..."
              className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-9 text-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-50"
            />

            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
              >
                <X size={15} />
              </button>
            )}
          </div>

          {isLoggedIn ? (
            <>
              <div className="relative">
                <button
                  type="button"
                  onClick={() => {
                    setShowNotifications(!showNotifications);
                    setShowProfile(false);
                  }}
                  aria-label="Notifications"
                  aria-expanded={showNotifications}
                  className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition hover:bg-slate-50"
                >
                  <Bell size={19} />
                  <span className="absolute right-2 top-2 h-2 w-2 rounded-full border-2 border-white bg-red-500" />
                </button>

                {showNotifications && (
                  <div className="absolute right-0 top-14 z-50 w-72 rounded-2xl border border-slate-200 bg-white p-4 shadow-xl">
                    <h3 className="font-semibold text-slate-900">
                      Notifications
                    </h3>

                    <p className="mt-3 text-sm text-slate-500">
                      You are all caught up!
                    </p>
                  </div>
                )}
              </div>

              <div className="relative">
                <button
                  type="button"
                  onClick={() => {
                    setShowProfile(!showProfile);
                    setShowNotifications(false);
                  }}
                  aria-expanded={showProfile}
                  className="flex items-center gap-2 rounded-xl p-1.5 transition hover:bg-slate-50"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-700">
                    N
                  </div>

                  <span className="hidden text-sm font-semibold text-slate-700 sm:block">
                    Naveen
                  </span>

                  <ChevronDown
                    size={16}
                    className="hidden text-slate-400 sm:block"
                  />
                </button>

                {showProfile && (
                  <div className="absolute right-0 top-14 z-50 w-52 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl">
                    <Link
                      href="/profile"
                      onClick={() => setShowProfile(false)}
                      className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-slate-600 hover:bg-slate-50"
                    >
                      <User size={17} />
                      My Profile
                    </Link>

                    <Link
                      href="/settings"
                      onClick={() => setShowProfile(false)}
                      className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-slate-600 hover:bg-slate-50"
                    >
                      <Settings size={17} />
                      Settings
                    </Link>

                    <div className="my-1 border-t border-slate-100" />

                    <button
                      type="button"
                      onClick={handleLogout}
                      className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-red-600 hover:bg-red-50"
                    >
                      <LogOut size={17} />
                      Logout
                    </button>
                  </div>
                )}
              </div>
            </>
          ) : (
            <Link
              href="/login"
              className="flex h-10 items-center gap-2 rounded-xl bg-indigo-600 px-4 text-sm font-semibold text-white shadow-sm shadow-indigo-200 transition hover:bg-indigo-700"
            >
              <LogIn size={17} />
              Login
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
