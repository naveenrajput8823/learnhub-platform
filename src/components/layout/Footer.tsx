
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white px-6 py-5">
      <div className="flex flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
        <p className="text-sm text-slate-500">
          © 2026 LearnHub. All rights reserved.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-5 text-sm text-slate-500">
          <Link
            href="/privacy"
            className="transition hover:text-violet-600"
          >
            Privacy Policy
          </Link>

          <Link
            href="/terms"
            className="transition hover:text-violet-600"
          >
            Terms & Conditions
          </Link>

          <Link
            href="/help"
            className="transition hover:text-violet-600"
          >
            Help & Support
          </Link>
        </div>
      </div>
    </footer>
  );
}
