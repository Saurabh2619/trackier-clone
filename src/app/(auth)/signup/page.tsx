import type { Metadata } from "next";
import Link from "next/link";
import { AuthForm } from "@/components/auth/AuthForm";

export const metadata: Metadata = { title: "Sign up" };

export default function SignupPage() {
  return (
    <>
      <h1 className="text-3xl font-bold text-ink">Create your account</h1>
      <p className="mt-2 mb-8 text-ink-soft">
        Sign up with your email and a password. There&apos;s no password reset, so keep them somewhere safe.
      </p>
      <div className="rounded-xl bg-white p-7 shadow-sm ring-1 ring-ink/5">
        <AuthForm mode="signup" />
      </div>
      <p className="mt-6 text-center text-sm text-ink-soft">
        <Link href="/" className="hover:text-ink hover:underline">
          ← Back to website
        </Link>
      </p>
    </>
  );
}
