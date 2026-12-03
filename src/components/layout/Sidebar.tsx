
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  LayoutDashboard,
  Library,
  Users,
  Settings,
  Layers3,
} from "lucide-react";

const navigation = [
  { label: "Dashboard", href: "/", icon: LayoutDashboard },
  { label: "My Learning", href: "/my-learning", icon: BookOpen },
  { label: "Course Library", href: "/course-library", icon: Library },
  { label: "Community", href: "/community", icon: Users },
  { label: "Settings", href: "/settings", icon: Settings },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed bottom-0 left-0 z-50 w-full border-t border-slate-200 bg-white px-2 py-2 md:sticky md:top-0 md:h-screen md:w-20 md:flex-shrink-0 md:border-r md:border-t-0 md:px-3 md:py-6">
      <Link
  href="/"
  aria-label="LearnHub Home"
  className="mb-10 hidden items-center gap-3 px-1 md:flex"
>
  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-600 shadow-md shadow-indigo-200">
    <Layers3 size={25} strokeWidth={2.2} className="text-white" />
  </div>

</Link>

      <nav className="flex items-center justify-around md:flex-col md:justify-start md:gap-4">
        {navigation.map((item) => {
          const Icon = item.icon;

          const isActive =
            item.href === "/"
              ? pathname === "/"
              : pathname === item.href ||
                pathname.startsWith(`${item.href}/`);

          return (
            <Link
              key={item.label}
              href={item.href}
              title={item.label}
              aria-label={item.label}
              aria-current={isActive ? "page" : undefined}
              className={`flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl transition ${
                isActive
                  ? "bg-blue-50 text-blue-600"
                  : "text-slate-500 hover:bg-slate-100 hover:text-blue-600"
              }`}
            >
              <Icon size={22} strokeWidth={2} />
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
