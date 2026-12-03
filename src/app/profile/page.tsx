
"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Briefcase,
  GraduationCap,
  Camera,
  ArrowLeft,
  Save,
  BookOpen,
  Clock3,
  Award,
  Code2,
  ExternalLink,
  ImagePlus,
  Trash2,
} from "lucide-react";

import Sidebar from "@/components/layout/Sidebar";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

// Subscribe React to image changes stored in localStorage.
const subscribeToImageStorage = (callback: () => void) => {
  window.addEventListener("storage", callback);
  window.addEventListener("learnhub-storage", callback);

  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("learnhub-storage", callback);
  };
};

const getProfileImageSnapshot = () => {
  try {
    return localStorage.getItem("learnhub-profile-image");
  } catch {
    return null;
  }
};

const getCoverImageSnapshot = () => {
  try {
    return localStorage.getItem("learnhub-cover-image");
  } catch {
    return null;
  }
};

const getServerImageSnapshot = () => null;


export default function ProfilePage() {
  const [name, setName] = useState("Naveen Rajput");
  const [email, setEmail] = useState("naveen@example.com");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("India");
  const [role, setRole] = useState("Java Full Stack Developer");
  const [bio, setBio] = useState(
    "Passionate developer interested in Java, Spring Boot, Microservices, and modern web technologies."
  );
  const [saved, setSaved] = useState(false);

  // Images are read directly from localStorage through useSyncExternalStore.
  const profileImage = useSyncExternalStore(
    subscribeToImageStorage,
    getProfileImageSnapshot,
    getServerImageSnapshot
  );
  const coverImage = useSyncExternalStore(
    subscribeToImageStorage,
    getCoverImageSnapshot,
    getServerImageSnapshot
  );
  const [imageError, setImageError] = useState("");

  const profileInputRef = useRef<HTMLInputElement>(null);
  const coverInputRef = useRef<HTMLInputElement>(null);

  const updateStoredImage = (key: string, value: string | null) => {
    try {
      if (value) {
        localStorage.setItem(key, value);
      } else {
        localStorage.removeItem(key);
      }

      window.dispatchEvent(new Event("learnhub-storage"));
      setImageError("");
    } catch (error) {
      console.error("Unable to update profile image:", error);
      setImageError(
        "Browser storage is full or unavailable. Please use a smaller image or remove an old image."
      );
    }
  };

  const handleImageUpload = (
    event: React.ChangeEvent<HTMLInputElement>,
    storageKey: string
  ) => {
    const file = event.target.files?.[0];

    if (!file) return;

    setImageError("");

    if (!file.type.startsWith("image/")) {
      setImageError("Please select a valid image file.");
      event.target.value = "";
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setImageError("Image size must be less than 2 MB.");
      event.target.value = "";
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      if (typeof reader.result === "string") {
        updateStoredImage(storageKey, reader.result);
      }
    };

    reader.onerror = () => {
      setImageError("Unable to read this image. Please try again.");
    };

    reader.readAsDataURL(file);
    event.target.value = "";
  };

  const skills = [
    "Java",
    "Spring Boot",
    "React.js",
    "Next.js",
    "MySQL",
    "Microservices",
    "Docker",
    "Apache Kafka",
  ];

  const stats = [
    {
      label: "Enrolled Courses",
      value: "3",
      icon: BookOpen,
      style: "bg-blue-50 text-blue-600",
    },
    {
      label: "Learning Hours",
      value: "44",
      icon: Clock3,
      style: "bg-violet-50 text-violet-600",
    },
    {
      label: "Certificates",
      value: "1",
      icon: Award,
      style: "bg-emerald-50 text-emerald-600",
    },
  ];

  const handleSave = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaved(true);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 md:flex">
      <Sidebar />

      <main className="min-w-0 flex-1 pb-24 md:pb-0">
        <Navbar />

        <div className="mx-auto w-full max-w-[1400px] space-y-7 px-4 py-6 sm:px-6 lg:px-8 lg:py-9">

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <Link
                href="/"
                className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-indigo-600"
              >
                <ArrowLeft size={16} />
                Back to Dashboard
              </Link>

              <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                My Profile
              </h1>

              <p className="mt-2 text-sm text-slate-500">
                Manage your personal information and professional profile.
              </p>
            </div>
          </div>

          <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

            <div className="group relative h-36 overflow-hidden bg-gradient-to-r from-indigo-700 via-blue-700 to-violet-600 sm:h-44">
              {coverImage && (
                <img
                  src={coverImage}
                  alt="Profile cover"
                  className="h-full w-full object-cover"
                />
              )}

              <div className="absolute right-3 top-3 flex flex-wrap gap-2">
                <input
                  ref={coverInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) =>
                    handleImageUpload(e, "learnhub-cover-image")
                  }
                />

                <button
                  type="button"
                  onClick={() => coverInputRef.current?.click()}
                  className="inline-flex items-center gap-2 rounded-lg bg-white/90 px-3 py-2 text-xs font-semibold text-slate-800 shadow transition hover:bg-white"
                >
                  <ImagePlus size={15} />
                  {coverImage ? "Change Banner" : "Add Banner"}
                </button>

                {coverImage && (
                  <button
                    type="button"
                    onClick={() => updateStoredImage("learnhub-cover-image", null)}
                    className="inline-flex items-center gap-2 rounded-lg bg-white/90 px-3 py-2 text-xs font-semibold text-red-600 shadow transition hover:bg-white"
                  >
                    <Trash2 size={15} />
                    Remove
                  </button>
                )}
              </div>
            </div>

            <div className="px-5 pb-6 sm:px-8">
              <div className="-mt-12 flex flex-col gap-4 sm:-mt-14 sm:flex-row sm:items-end sm:justify-between">

                <div className="flex items-end gap-4">

                  <div className="relative h-24 w-24 shrink-0 sm:h-28 sm:w-28">
                    <div className="flex h-full w-full items-center justify-center overflow-hidden rounded-2xl border-4 border-white bg-indigo-100 text-3xl font-bold text-indigo-700 shadow-md">
                      {profileImage ? (
                        <img
                          src={profileImage}
                          alt="Profile picture"
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        name
                          .split(" ")
                          .map((part) => part[0])
                          .join("")
                          .slice(0, 2)
                          .toUpperCase()
                      )}
                    </div>

                    <input
                      ref={profileInputRef}
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) =>
                        handleImageUpload(e, "learnhub-profile-image")
                      }
                    />

                    <button
                      type="button"
                      onClick={() => profileInputRef.current?.click()}
                      title="Change profile picture"
                      className="absolute -bottom-2 -right-2 flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-indigo-600 text-white shadow transition hover:bg-indigo-700"
                    >
                      <Camera size={16} />
                    </button>
                  </div>

                  <div className="min-w-0 pb-1">
                    <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">
                      {name}
                    </h2>
                    <p className="mt-1 text-sm text-slate-500">
                      {role}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => profileInputRef.current?.click()}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-600"
                  >
                    <Camera size={17} />
                    Change Photo
                  </button>

                  {profileImage && (
                    <button
                      type="button"
                      onClick={() => updateStoredImage("learnhub-profile-image", null)}
                      className="inline-flex items-center justify-center gap-2 rounded-xl border border-red-100 px-4 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-50"
                    >
                      <Trash2 size={16} />
                      Remove
                    </button>
                  )}
                </div>
              </div>

              {imageError && (
                <p className="mt-4 text-sm font-medium text-red-600">
                  {imageError}
                </p>
              )}
            </div>
          </section>

          <section className="grid gap-4 sm:grid-cols-3">
            {stats.map((stat) => {
              const Icon = stat.icon;

              return (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-slate-500">
                        {stat.label}
                      </p>
                      <h3 className="mt-2 text-3xl font-bold text-slate-900">
                        {stat.value}
                      </h3>
                    </div>

                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-xl ${stat.style}`}
                    >
                      <Icon size={23} />
                    </div>
                  </div>
                </div>
              );
            })}
          </section>

          <div className="grid gap-6 xl:grid-cols-3">

            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7 xl:col-span-2">
              <div className="mb-6">
                <h2 className="text-lg font-bold text-slate-900">
                  Personal Information
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Update your personal and professional details.
                </p>
              </div>

              <form onSubmit={handleSave} className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                      Full Name
                    </label>
                    <div className="relative">
                      <User
                        className="absolute left-3 top-3.5 text-slate-400"
                        size={18}
                      />
                      <input
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          setSaved(false);
                        }}
                        required
                        className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                        placeholder="Enter your name"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                      Email Address
                    </label>
                    <div className="relative">
                      <Mail
                        className="absolute left-3 top-3.5 text-slate-400"
                        size={18}
                      />
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          setSaved(false);
                        }}
                        required
                        className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                        placeholder="Enter your email"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                      Phone Number
                    </label>
                    <div className="relative">
                      <Phone
                        className="absolute left-3 top-3.5 text-slate-400"
                        size={18}
                      />
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          setSaved(false);
                        }}
                        className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                        placeholder="Enter phone number"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                      Location
                    </label>
                    <div className="relative">
                      <MapPin
                        className="absolute left-3 top-3.5 text-slate-400"
                        size={18}
                      />
                      <input
                        value={location}
                        onChange={(e) => {
                          setLocation(e.target.value);
                          setSaved(false);
                        }}
                        className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                        placeholder="Enter your location"
                      />
                    </div>
                  </div>

                  <div className="sm:col-span-2">
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                      Professional Role
                    </label>
                    <div className="relative">
                      <Briefcase
                        className="absolute left-3 top-3.5 text-slate-400"
                        size={18}
                      />
                      <input
                        value={role}
                        onChange={(e) => {
                          setRole(e.target.value);
                          setSaved(false);
                        }}
                        className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                        placeholder="Your professional role"
                      />
                    </div>
                  </div>

                  <div className="sm:col-span-2">
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                      About Me
                    </label>
                    <textarea
                      value={bio}
                      onChange={(e) => {
                        setBio(e.target.value);
                        setSaved(false);
                      }}
                      rows={4}
                      className="w-full resize-none rounded-xl border border-slate-200 px-4 py-3 text-sm leading-6 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                      placeholder="Write something about yourself..."
                    />
                  </div>
                </div>

                {saved && (
                  <p className="text-sm font-medium text-emerald-600">
                    Profile changes saved in this session.
                  </p>
                )}

                <div className="flex justify-end border-t border-slate-100 pt-5">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
                  >
                    <Save size={17} />
                    Save Profile
                  </button>
                </div>
              </form>
            </section>

            <div className="space-y-6">

              <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className="mb-5 flex items-center gap-2">
                  <GraduationCap
                    size={21}
                    className="text-indigo-600"
                  />
                  <h2 className="font-bold text-slate-900">
                    Technical Skills
                  </h2>
                </div>

                <div className="flex flex-wrap gap-2">
                  {skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-indigo-100 bg-indigo-50 px-3 py-2 text-xs font-semibold text-indigo-700"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </section>

              <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <h2 className="mb-4 font-bold text-slate-900">
                  Professional Links
                </h2>

                <div className="space-y-3">
                  <a
                    href="https://www.linkedin.com/in/naveen-tanwar-422325251/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 rounded-xl border border-slate-100 p-3 text-sm font-medium text-slate-600 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-600"
                  >
                    <ExternalLink size={19} />
                    LinkedIn Profile
                  </a>

                  <a
                    href="https://github.com/naveenrajput8823"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 rounded-xl border border-slate-100 p-3 text-sm font-medium text-slate-600 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-600"
                  >
                    <Code2 size={19} />
                    GitHub Profile
                  </a>
                </div>
              </section>
            </div>
          </div>
        </div>

        <Footer />
      </main>
    </div>
  );
}
