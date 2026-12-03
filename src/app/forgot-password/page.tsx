
"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowLeft, BookOpen, Mail } from "lucide-react";

const forgotPasswordSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address"),
});

type ForgotPasswordFormValues = z.infer<typeof forgotPasswordSchema>;

export default function ForgotPasswordPage() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordFormValues>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: "",
    },
  });

  const onSubmit = async (data: ForgotPasswordFormValues) => {
    console.log("Password reset requested for:", data.email);

    setIsSubmitted(true);
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-10">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-7 shadow-lg sm:p-9">
        <div className="text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-2xl font-bold text-blue-600"
          >
            <BookOpen size={28} />
            LearnHub<span className="text-slate-900">.</span>
          </Link>

          <div className="mx-auto mt-8 flex h-16 w-16 items-center justify-center rounded-full bg-blue-50 text-blue-600">
            <Mail size={30} />
          </div>

          <h1 className="mt-6 text-2xl font-bold text-slate-900">
            Forgot Password?
          </h1>

          <p className="mt-2 text-sm leading-6 text-slate-500">
            Enter your registered email address and we will help you reset
            your password.
          </p>
        </div>

        {isSubmitted ? (
          <div
            className="mt-7 rounded-xl border border-green-200 bg-green-50 p-4 text-center"
            role="status"
          >
            <p className="font-semibold text-green-700">
              Request submitted!
            </p>
            <p className="mt-2 text-sm text-green-600">
              This is a frontend demo. Password reset emails are not sent yet.
            </p>

            <button
              type="button"
              onClick={() => setIsSubmitted(false)}
              className="mt-4 text-sm font-semibold text-blue-600 hover:text-blue-700"
            >
              Try another email
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-5">
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Email Address
              </label>

              <div className="flex items-center gap-3 rounded-xl border border-slate-200 px-4 focus-within:border-blue-500">
                <Mail size={19} className="text-slate-400" />

                <input
                  type="email"
                  placeholder="you@example.com"
                  autoComplete="email"
                  {...register("email")}
                  className="w-full py-3 text-sm outline-none"
                />
              </div>

              {errors.email && (
                <p className="mt-1 text-xs text-red-500">
                  {errors.email.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full rounded-xl bg-blue-600 px-4 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:opacity-60"
            >
              {isSubmitting ? "Submitting..." : "Send Reset Link"}
            </button>
          </form>
        )}

        <Link
          href="/login"
          className="mt-7 flex items-center justify-center gap-2 text-sm font-semibold text-slate-600 transition hover:text-blue-600"
        >
          <ArrowLeft size={17} />
          Back to Login
        </Link>

        <p className="mt-8 text-center text-xs text-slate-400">
          © 2026 LearnHub. All rights reserved.
        </p>
      </div>
    </main>
  );
}
