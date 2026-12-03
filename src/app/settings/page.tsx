
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  User,
  Bell,
  Lock,
  ShieldCheck,
  Save,
  Eye,
  EyeOff,
  Settings as SettingsIcon,
} from "lucide-react";

export default function SettingsPage() {
  const [profile, setProfile] = useState({
    name: "Naveen Rajput",
    email: "naveen@example.com",
    phone: "",
  });

  const [password, setPassword] = useState({
    current: "",
    new: "",
    confirm: "",
  });

  const [showPassword, setShowPassword] = useState(false);

  const [notifications, setNotifications] = useState({
    courseUpdates: true,
    communityActivity: true,
    emailNotifications: false,
    learningReminders: true,
  });

  const [privacy, setPrivacy] = useState({
    publicProfile: true,
    showLearningActivity: false,
  });

  const [message, setMessage] = useState("");

  const handleProfileChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setProfile({
      ...profile,
      [event.target.name]: event.target.value,
    });
  };

  const handleSave = () => {
    setMessage("Settings updated successfully!");
  };

  const handlePasswordChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setPassword({
      ...password,
      [event.target.name]: event.target.value,
    });
  };

  const handlePasswordSave = () => {
    if (!password.current || !password.new || !password.confirm) {
      setMessage("Please fill in all password fields.");
      return;
    }

    if (password.new !== password.confirm) {
      setMessage("New password and confirm password do not match.");
      return;
    }

    if (password.new.length < 8) {
      setMessage("New password must be at least 8 characters.");
      return;
    }

    setPassword({ current: "", new: "", confirm: "" });
    setMessage("Password form validated successfully!");
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8">
          <Link
            href="/"
            className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-blue-600"
          >
            <ArrowLeft size={17} />
            Back to Dashboard
          </Link>

          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-blue-100 p-3 text-blue-600">
              <SettingsIcon size={25} />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slate-900">
                Settings
              </h1>
              <p className="text-sm text-slate-500">
                Manage your account and preferences
              </p>
            </div>
          </div>
        </div>

        {message && (
          <div className="mb-6 flex items-center justify-between rounded-xl border border-blue-200 bg-blue-50 px-4 py-3 text-sm text-blue-700">
            {message}
            <button
              type="button"
              onClick={() => setMessage("")}
              className="font-semibold"
              aria-label="Dismiss message"
            >
              ✕
            </button>
          </div>
        )}

        <div className="space-y-6">
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-6 flex items-center gap-3">
              <User className="text-blue-600" size={22} />
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Profile Information
                </h2>
                <p className="text-sm text-slate-500">
                  Update your personal details
                </p>
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={profile.name}
                  onChange={handleProfileChange}
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={profile.email}
                  onChange={handleProfileChange}
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Phone Number
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={profile.phone}
                  onChange={handleProfileChange}
                  placeholder="Enter phone number"
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>
            </div>

            <div className="mt-6">
              <button
                type="button"
                onClick={handleSave}
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
              >
                <Save size={17} />
                Save Profile
              </button>
            </div>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-6 flex items-center gap-3">
              <Lock className="text-blue-600" size={22} />
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Change Password
                </h2>
                <p className="text-sm text-slate-500">
                  Keep your account secure
                </p>
              </div>
            </div>

            <div className="space-y-4">
              {[
                { label: "Current Password", name: "current" },
                { label: "New Password", name: "new" },
                { label: "Confirm New Password", name: "confirm" },
              ].map((field) => (
                <div key={field.name}>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    {field.label}
                  </label>

                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      name={field.name}
                      value={password[field.name as keyof typeof password]}
                      onChange={handlePasswordChange}
                      placeholder={`Enter ${field.label.toLowerCase()}`}
                      className="w-full rounded-xl border border-slate-200 px-4 py-3 pr-12 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />

                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                      aria-label={showPassword ? "Hide password" : "Show password"}
                    >
                      {showPassword ? (
                        <EyeOff size={18} />
                      ) : (
                        <Eye size={18} />
                      )}
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={handlePasswordSave}
              className="mt-6 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              Update Password
            </button>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-6 flex items-center gap-3">
              <Bell className="text-blue-600" size={22} />
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Notification Preferences
                </h2>
                <p className="text-sm text-slate-500">
                  Choose which updates you want to receive
                </p>
              </div>
            </div>

            <div className="space-y-5">
              {[
                {
                  key: "courseUpdates",
                  title: "Course Updates",
                  description: "Get updates about your enrolled courses",
                },
                {
                  key: "communityActivity",
                  title: "Community Activity",
                  description: "Get notified about replies and discussions",
                },
                {
                  key: "emailNotifications",
                  title: "Email Notifications",
                  description: "Receive important updates through email",
                },
                {
                  key: "learningReminders",
                  title: "Learning Reminders",
                  description: "Receive reminders to continue learning",
                },
              ].map((item) => (
                <label
                  key={item.key}
                  className="flex cursor-pointer items-center justify-between gap-4"
                >
                  <div>
                    <p className="text-sm font-semibold text-slate-800">
                      {item.title}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      {item.description}
                    </p>
                  </div>

                  <input
                    type="checkbox"
                    checked={
                      notifications[
                        item.key as keyof typeof notifications
                      ]
                    }
                    onChange={(event) =>
                      setNotifications({
                        ...notifications,
                        [item.key]: event.target.checked,
                      })
                    }
                    className="h-5 w-5 accent-blue-600"
                  />
                </label>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-6 flex items-center gap-3">
              <ShieldCheck className="text-blue-600" size={22} />
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Privacy Settings
                </h2>
                <p className="text-sm text-slate-500">
                  Control your profile visibility
                </p>
              </div>
            </div>

            <div className="space-y-5">
              <label className="flex cursor-pointer items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-slate-800">
                    Public Profile
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    Allow other learners to view your profile
                  </p>
                </div>

                <input
                  type="checkbox"
                  checked={privacy.publicProfile}
                  onChange={(event) =>
                    setPrivacy({
                      ...privacy,
                      publicProfile: event.target.checked,
                    })
                  }
                  className="h-5 w-5 accent-blue-600"
                />
              </label>

              <label className="flex cursor-pointer items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-slate-800">
                    Show Learning Activity
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    Allow others to see your learning progress
                  </p>
                </div>

                <input
                  type="checkbox"
                  checked={privacy.showLearningActivity}
                  onChange={(event) =>
                    setPrivacy({
                      ...privacy,
                      showLearningActivity: event.target.checked,
                    })
                  }
                  className="h-5 w-5 accent-blue-600"
                />
              </label>
            </div>
          </section>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={handleSave}
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-7 py-3 font-semibold text-white shadow-sm transition hover:bg-blue-700"
            >
              <Save size={18} />
              Save All Changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
