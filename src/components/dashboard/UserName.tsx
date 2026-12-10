import { io } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { SESSION_COOKIE, readSession } from "@/lib/token";

/** Reads the signed session cookie. The proxy already guards /dashboard; this double-checks at render time. */
export async function getUsername() {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  // The expiry check reads the current time; io() keeps it out of prerenders/prefetches.
  await io();
  const session = readSession(token);
  if (!session) redirect("/login");
  return session.u;
}

/** "alisha.bakshi@gmail.com" → "alisha.bakshi" for greetings; the demo username stays as is. */
const nameOf = (email: string) => email.split("@")[0];

export async function UserChip() {
  const email = await getUsername();
  const name = nameOf(email);
  return (
    <>
      <span className="grid size-9 shrink-0 place-items-center rounded-full bg-brand-100 font-bold text-brand-700 uppercase">
        {name[0]}
      </span>
      <span className="min-w-0">
        <span className="block truncate text-sm font-semibold text-ink">{name}</span>
        <span className="block truncate text-xs text-ink/50" title={email}>
          {email.includes("@") ? email : "Demo account"}
        </span>
      </span>
    </>
  );
}

export async function Greeting() {
  return <>{nameOf(await getUsername())}</>;
}
