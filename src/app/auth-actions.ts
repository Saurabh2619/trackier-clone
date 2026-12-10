"use server";

import { randomBytes, scrypt as scryptCb, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import {
  ACCOUNT_COOKIE,
  SESSION_COOKIE,
  decode,
  encode,
  type Account,
} from "@/lib/token";

const scrypt = promisify(scryptCb) as (pw: string, salt: string, len: number) => Promise<Buffer>;

export type AuthState = {
  error?: string;
  fields?: { email?: string };
};

const YEAR = 60 * 60 * 24 * 365;
const SESSION_DAYS = 7;

const cookieOptions = {
  httpOnly: true,
  sameSite: "lax" as const,
  secure: process.env.NODE_ENV === "production",
  path: "/",
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MAX_ACCOUNTS = 10;

/**
 * Built-in demo login for reviewers: username "admin-test".
 * Only its scrypt salt + hash live in the code, never the password itself.
 * This is a demo shortcut; a real product would keep accounts in a database.
 */
const DEMO_USER = "admin-test";
const DEMO_SALT = "5cffb148e16092824fa680571b14805d";
const DEMO_HASH = "8c2aed33c6ea3acd6558abc1f015783ac9efea4b0f917597efc2d8711baacd66";

/** All accounts saved in this browser. Older single-account cookies (and User ID accounts) are skipped. */
function readAccounts(token: string | undefined): Account[] {
  const data = decode<{ accounts?: Account[] }>(token);
  return (data?.accounts ?? []).filter((a) => EMAIL_RE.test(a.u));
}

/** Rules shown on the signup form: at least 6 characters, one capital, one special character. */
function passwordProblem(pw: string) {
  if (pw.length < 6) return "Password must be at least 6 characters.";
  if (!/[A-Z]/.test(pw)) return "Password needs at least 1 capital letter.";
  if (!/[^A-Za-z0-9]/.test(pw)) return "Password needs at least 1 special character (e.g. @ # $ !).";
  return null;
}

async function startSession(email: string) {
  const store = await cookies();
  store.set(SESSION_COOKIE, encode({ u: email, exp: Date.now() + SESSION_DAYS * 864e5 }), {
    ...cookieOptions,
    maxAge: SESSION_DAYS * 86400,
  });
}

export async function signup(_prev: AuthState, formData: FormData): Promise<AuthState> {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");
  const confirm = String(formData.get("confirm") ?? "");
  const fields = { email };

  if (email.length > 254 || !EMAIL_RE.test(email)) {
    return { error: "Please enter a valid email address.", fields };
  }
  const problem = passwordProblem(password);
  if (problem) return { error: problem, fields };
  if (password !== confirm) return { error: "Passwords don't match.", fields };

  const store = await cookies();
  const accounts = readAccounts(store.get(ACCOUNT_COOKIE)?.value);
  if (accounts.some((a) => a.u === email)) {
    return { error: "This email is already signed up in this browser. Please log in.", fields };
  }

  const salt = randomBytes(16).toString("hex");
  const hash = (await scrypt(password, salt, 32)).toString("hex");
  // Newest first; keep the cookie well under the browser's 4 KB limit.
  const next = [{ u: email, salt, hash }, ...accounts].slice(0, MAX_ACCOUNTS);
  store.set(ACCOUNT_COOKIE, encode({ accounts: next }), { ...cookieOptions, maxAge: YEAR });
  await startSession(email);
  redirect("/dashboard");
}

export async function login(_prev: AuthState, formData: FormData): Promise<AuthState> {
  // The field accepts an email, or the demo username.
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");
  const fields = { email };

  let account: Account | undefined;
  if (email === DEMO_USER) {
    account = { u: DEMO_USER, salt: DEMO_SALT, hash: DEMO_HASH };
  } else if (!EMAIL_RE.test(email)) {
    return { error: "Please enter a valid email address.", fields };
  } else {
    const store = await cookies();
    account = readAccounts(store.get(ACCOUNT_COOKIE)?.value).find((a) => a.u === email);
  }
  if (!account) {
    return { error: "No account with this email in this browser. Please sign up first.", fields };
  }

  const given = await scrypt(password, account.salt, 32);
  if (!timingSafeEqual(given, Buffer.from(account.hash, "hex"))) {
    return { error: "Wrong email or password.", fields };
  }

  await startSession(account.u);
  redirect("/dashboard");
}

export async function logout() {
  (await cookies()).delete(SESSION_COOKIE);
  redirect("/login");
}
