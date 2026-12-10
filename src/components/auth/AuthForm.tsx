"use client";

import Link from "next/link";
import { useActionState, useId, useState } from "react";
import { Check, Eye, EyeOff, Loader2, X } from "lucide-react";
import { login, signup, type AuthState } from "@/app/auth-actions";

const rules = [
  { label: "At least 6 characters", test: (p: string) => p.length >= 6 },
  { label: "1 capital letter", test: (p: string) => /[A-Z]/.test(p) },
  { label: "1 special character", test: (p: string) => /[^A-Za-z0-9]/.test(p) },
];

/** Public demo login for reviewers (shared openly, so it is fine in client code). The server stores only its hash. */
const DEMO = { user: "admin-test", password: "Admin123@#" };

const inputCls =
  "w-full rounded-md border border-ink/15 bg-white px-3.5 py-2.5 text-ink outline-none transition placeholder:text-ink/35 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20";

function PasswordInput({
  name,
  label,
  value,
  onChange,
  autoComplete,
  defaultValue,
}: {
  name: string;
  label: string;
  value?: string;
  onChange?: (v: string) => void;
  autoComplete: string;
  defaultValue?: string;
}) {
  const [show, setShow] = useState(false);
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-ink">
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          name={name}
          type={show ? "text" : "password"}
          required
          autoComplete={autoComplete}
          value={value}
          defaultValue={defaultValue}
          onChange={onChange ? (e) => onChange(e.target.value) : undefined}
          className={`${inputCls} pr-11`}
        />
        <button
          type="button"
          onClick={() => setShow((s) => !s)}
          aria-label={show ? `Hide ${label.toLowerCase()}` : `Show ${label.toLowerCase()}`}
          className="absolute inset-y-0 right-0 grid w-11 place-items-center text-ink/50 hover:text-ink"
        >
          {show ? <EyeOff className="size-4.5" /> : <Eye className="size-4.5" />}
        </button>
      </div>
    </div>
  );
}

export function AuthForm({ mode }: { mode: "login" | "signup" }) {
  const isSignup = mode === "signup";
  const [state, action, pending] = useActionState<AuthState, FormData>(isSignup ? signup : login, {});
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  // Bumped by "Use demo account" so the uncontrolled login fields re-mount with demo values.
  const [demo, setDemo] = useState(false);

  return (
    <form action={action} className="space-y-5">
      {!isSignup && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-mint/40 bg-mint-50 px-3.5 py-3 text-sm">
          <span className="text-ink-soft">
            Reviewing this project? Demo login: <b className="text-ink">{DEMO.user}</b>
          </span>
          <button
            type="button"
            onClick={() => setDemo(true)}
            className="rounded-[5px] bg-forest px-3 py-1.5 font-semibold text-white transition hover:bg-ink"
          >
            Use demo account
          </button>
        </div>
      )}

      <label className="block">
        <span className="mb-1.5 block text-sm font-semibold text-ink">
          {isSignup ? "Email" : "Email or Username"}
        </span>
        <input
          name="email"
          type={isSignup ? "email" : "text"}
          required
          maxLength={254}
          autoComplete={isSignup ? "email" : "username"}
          defaultValue={demo ? DEMO.user : state.fields?.email}
          key={`${demo}-${state.fields?.email}`}
          placeholder={isSignup ? "you@gmail.com" : "you@gmail.com or username"}
          className={inputCls}
        />
      </label>

      {isSignup ? (
        <>
          <PasswordInput
            name="password"
            label="Password"
            value={password}
            onChange={setPassword}
            autoComplete="new-password"
          />
          <ul className="grid gap-1.5 text-sm" aria-label="Password rules">
            {rules.map((r) => {
              const ok = r.test(password);
              return (
                <li key={r.label} className={`flex items-center gap-2 ${ok ? "text-forest" : "text-ink/55"}`}>
                  {ok ? <Check className="size-4" /> : <X className="size-4" />}
                  {r.label}
                </li>
              );
            })}
          </ul>
          <PasswordInput
            name="confirm"
            label="Confirm password"
            value={confirm}
            onChange={setConfirm}
            autoComplete="new-password"
          />
        </>
      ) : (
        <PasswordInput
          key={String(demo)}
          name="password"
          label="Password"
          autoComplete="current-password"
          defaultValue={demo ? DEMO.password : undefined}
        />
      )}

      {state.error && (
        <p role="alert" className="rounded-md bg-red-50 px-3.5 py-2.5 text-sm font-medium text-red-700">
          {state.error}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="flex w-full items-center justify-center gap-2 rounded-[5px] bg-navy-btn px-5 py-3 text-lg font-semibold text-white transition hover:bg-ink disabled:opacity-60"
      >
        {pending && <Loader2 className="size-5 animate-spin" />}
        {isSignup ? "Create account" : "Log in"}
      </button>

      <p className="text-center text-sm text-ink-soft">
        {isSignup ? "Already have an account? " : "New here? "}
        <Link href={isSignup ? "/login" : "/signup"} className="font-semibold text-brand-600 hover:underline">
          {isSignup ? "Log in" : "Create an account"}
        </Link>
      </p>
    </form>
  );
}
