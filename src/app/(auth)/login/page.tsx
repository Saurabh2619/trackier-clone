import type { Metadata } from "next";
import Link from "next/link";
import { AuthForm } from "@/components/auth/AuthForm";

export const metadata: Metadata = { title: "Log in" };

export default function LoginPage() {
  return (
    <>
      <h1 className="text-3xl font-bold text-ink">Welcome back</h1>
      <p className="mt-2 mb-8 text-ink-soft">Log in with the email you signed up with, or use the demo account.</p>
      <div className="rounded-xl bg-white p-7 shadow-sm ring-1 ring-ink/5">
        <AuthForm mode="login" />
      </div>
      <p className="mt-6 text-center text-sm text-ink-soft">
        <Link href="/" className="hover:text-ink hover:underline">
          ← Back to website
        </Link>
      </p>
    </>
  );
}
