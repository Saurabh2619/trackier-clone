// Signed cookie tokens: base64url(JSON payload) + "." + base64url(HMAC-SHA256).
// The signature stops anyone from editing a cookie by hand; the secret lives on the server only.
import { createHmac, timingSafeEqual } from "node:crypto";

export const ACCOUNT_COOKIE = "tk_account";
export const SESSION_COOKIE = "tk_session";

export type Account = { u: string; salt: string; hash: string };
export type Session = { u: string; exp: number };

const DEV_SECRET = "trackier-clone-dev-secret-change-me";

function secret() {
  return process.env.AUTH_SECRET || DEV_SECRET;
}

function sign(data: string) {
  return createHmac("sha256", secret()).update(data).digest("base64url");
}

export function encode(payload: object) {
  const data = Buffer.from(JSON.stringify(payload)).toString("base64url");
  return `${data}.${sign(data)}`;
}

export function decode<T>(token: string | undefined): T | null {
  if (!token) return null;
  const [data, sig] = token.split(".");
  if (!data || !sig) return null;
  const expected = Buffer.from(sign(data));
  const given = Buffer.from(sig);
  if (expected.length !== given.length || !timingSafeEqual(expected, given)) return null;
  try {
    return JSON.parse(Buffer.from(data, "base64url").toString()) as T;
  } catch {
    return null;
  }
}

export function readSession(token: string | undefined): Session | null {
  const s = decode<Session>(token);
  return s && typeof s.u === "string" && s.exp > Date.now() ? s : null;
}
