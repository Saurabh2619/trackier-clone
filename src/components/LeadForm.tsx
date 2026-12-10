"use client";

import { CheckCircle2, Loader2 } from "lucide-react";
import Link from "next/link";
import { useActionState, useState, type InputHTMLAttributes } from "react";
import { submitLead, type LeadState } from "@/app/actions";

export type LeadKind = "demo" | "contact" | "trial" | "quote" | "newsletter" | "career";

const inputCls =
  "w-full rounded-[3px] border border-ink/15 bg-white px-3 py-2.5 text-sm text-ink placeholder:text-ink/45 focus:border-mint focus:outline-none focus:ring-1 focus:ring-mint aria-[invalid=true]:border-red-400";

const initial: LeadState = { ok: false };

function useLead() {
  const [state, action, pending] = useActionState(submitLead, initial);
  const e = state.errors ?? {};
  const v = state.values ?? {};
  const field = (name: string, extra: InputHTMLAttributes<HTMLInputElement> = {}) => ({
    id: name,
    name,
    defaultValue: v[name],
    "aria-invalid": e[name] ? true : undefined,
    "aria-describedby": e[name] ? `${name}-error` : undefined,
    className: inputCls,
    ...extra,
  });
  return { state, action, pending, e, v, field };
}

function Err({ name, e }: { name: string; e: Record<string, string | undefined> }) {
  return e[name] ? (
    <p id={`${name}-error`} className="mt-1 text-xs text-red-600">
      {e[name]}
    </p>
  ) : null;
}

function Success({ title, message }: { title: string; message?: string }) {
  return (
    <div role="status" className="flex flex-col items-center gap-3 py-10 text-center">
      <CheckCircle2 className="size-14 text-mint" aria-hidden />
      <h3 className="text-2xl font-bold text-ink">{title}</h3>
      <p className="max-w-sm text-ink-soft">{message}</p>
      <Link href="/" className="text-sm font-semibold text-brand-600 hover:underline">
        Back to home
      </Link>
    </div>
  );
}

function Submit({ pending, label = "SUBMIT" }: { pending: boolean; label?: string }) {
  return (
    <button
      type="submit"
      disabled={pending}
      className="flex w-full items-center justify-center gap-2 rounded-[3px] bg-black px-6 py-3 text-sm font-semibold tracking-wide text-white transition hover:bg-ink disabled:opacity-70"
    >
      {pending && <Loader2 className="size-4 animate-spin" aria-hidden />}
      {pending ? "Please wait..." : label}
    </button>
  );
}

const card = "rounded-xl bg-white p-6 shadow-[0_0_20px_rgb(0_0_0/0.06)] ring-1 ring-ink/10 sm:p-8";
const sr = "sr-only";

/* --------------------------------- Contact -------------------------------- */

export function ContactForm() {
  const { state, action, pending, e, field } = useLead();
  if (state.ok) return <div className={card}><Success title="Thank you!" message={state.message} /></div>;
  return (
    <form action={action} noValidate className={`${card} space-y-4`}>
      <input type="hidden" name="kind" value="contact" />
      <div>
        <label htmlFor="name" className={sr}>Your name</label>
        <input {...field("name", { placeholder: "Enter Your Name*", autoComplete: "name" })} />
        <Err name="name" e={e} />
      </div>
      <div>
        <label htmlFor="email" className={sr}>Work email</label>
        <input {...field("email", { placeholder: "Enter Work Email*", type: "email", autoComplete: "email" })} />
        <Err name="email" e={e} />
      </div>
      <div>
        <label htmlFor="message" className={sr}>Message</label>
        <textarea id="message" name="message" rows={3} placeholder="Message (Optional)" defaultValue={state.values?.message} className={inputCls} />
      </div>
      <Submit pending={pending} />
    </form>
  );
}

/* ------------------------------ Demo / Trial ------------------------------ */

export function DemoForm({ kind = "demo" }: { kind?: "demo" | "trial" }) {
  const { state, action, pending, e, v, field } = useLead();
  if (state.ok) return <div className={card}><Success title={kind === "trial" ? "Your trial is on its way" : "Demo request received"} message={state.message} /></div>;
  return (
    <form action={action} noValidate className={`${card} space-y-4`}>
      <input type="hidden" name="kind" value={kind} />
      {state.message && (
        <p role="alert" className="rounded-[3px] bg-red-50 px-3 py-2 text-sm text-red-700">
          {state.message}
        </p>
      )}
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="firstName" className={sr}>First name</label>
          <input {...field("firstName", { placeholder: "First Name*", autoComplete: "given-name" })} />
          <Err name="firstName" e={e} />
        </div>
        <div>
          <label htmlFor="lastName" className={sr}>Last name</label>
          <input {...field("lastName", { placeholder: "Last Name*", autoComplete: "family-name" })} />
          <Err name="lastName" e={e} />
        </div>
        <div>
          <label htmlFor="website" className={sr}>Company website</label>
          <input {...field("website", { placeholder: "Company Website*", autoComplete: "url" })} />
          <Err name="website" e={e} />
        </div>
        <div>
          <label htmlFor="email" className={sr}>Work email</label>
          <input {...field("email", { placeholder: "Work Email*", type: "email", autoComplete: "email" })} />
          <Err name="email" e={e} />
        </div>
      </div>
      <div>
        <label htmlFor="company" className={sr}>Company name</label>
        <input {...field("company", { placeholder: "Company Name*", autoComplete: "organization" })} />
        <Err name="company" e={e} />
      </div>
      <div className="flex">
        <span className="flex shrink-0 items-center whitespace-nowrap rounded-l-[3px] border border-r-0 border-ink/15 bg-[#f7f7f7] px-3 text-sm text-ink-soft">+91</span>
        <label htmlFor="phone" className={sr}>Phone</label>
        <input {...field("phone", { placeholder: "XXXX XXXX XX", type: "tel", autoComplete: "tel" })} className={`${inputCls} rounded-l-none`} />
      </div>
      <Err name="phone" e={e} />
      <div>
        <label htmlFor="source" className={sr}>Where did you hear about us?</label>
        <select id="source" name="source" defaultValue={v.source ?? ""} className={inputCls}>
          <option value="">Where did you hear About us?</option>
          {["Search Engine", "Social Media", "Email Campaign", "Referral", "Event or Webinar", "Other"].map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      </div>
      <fieldset className="flex flex-wrap gap-x-8 gap-y-2 border-b border-ink/10 pb-4 text-sm text-ink">
        <legend className={sr}>Trackier for</legend>
        {["Trackier For Brands", "Trackier For Ad Agencies / Network"].map((o, i) => (
          <label key={o} className="flex cursor-pointer items-center gap-2">
            <input type="radio" name="audience" value={o} defaultChecked={v.audience ? v.audience === o : i === 1} className="size-4 accent-mint" />
            {o}
          </label>
        ))}
      </fieldset>
      <div>
        <label className="flex items-start gap-2 text-xs text-ink-soft">
          <input type="checkbox" name="consent" value="yes" defaultChecked={v.consent ? true : !state.errors} className="mt-0.5 size-4 accent-mint" />
          <span>
            I agree to the{" "}
            <span className="text-ink/40">Privacy Policy</span>{" "}
            and user agreement and to receive email content from Trackier
          </span>
        </label>
        <Err name="consent" e={e} />
      </div>
      <Submit pending={pending} />
    </form>
  );
}

/* ---------------------------------- Quote --------------------------------- */

const goals = [
  "Improve Attribution Accuracy & Reporting",
  "Increase Conversions/ROAS",
  "Launch Or Scale An Affiliate Program",
  "Automate Campaign Tracking",
  "Expand Partner Base Or Traffic Sources",
  "Reduce CPA/CAC",
];

/** Two-step pricing quote, like trackier.com/pricing: qualify first, then contact details. */
export function QuoteForm() {
  const { state, action, pending, e, v, field } = useLead();
  const [step, setStep] = useState(1);
  const [program, setProgram] = useState(v.program ?? "");
  const [picked, setPicked] = useState<string[]>([]);
  const [stepError, setStepError] = useState("");

  if (state.ok) return <Success title="Request Received, Thanks!" message={state.message} />;

  const next = () => {
    if (!program || picked.length === 0) {
      setStepError("Please answer both required questions.");
      return;
    }
    setStepError("");
    setStep(2);
  };

  const labelCls = "mb-1.5 block text-sm font-semibold text-ink";
  return (
    <form action={action} noValidate className="space-y-4">
      <input type="hidden" name="kind" value="quote" />
      <input type="hidden" name="program" value={program} />
      {picked.map((g) => (
        <input key={g} type="hidden" name="goals" value={g} />
      ))}

      <div className={step === 1 ? "space-y-4" : "hidden"}>
        <div>
          <p className={labelCls}>Do you already run/manage a partner program?*</p>
          <div className="flex gap-2">
            {["Yes", "No"].map((o) => (
              <button
                key={o}
                type="button"
                aria-pressed={program === o}
                onClick={() => setProgram(o)}
                className={`rounded-[3px] px-4 py-1.5 text-sm ring-1 transition ${program === o ? "bg-mint text-white ring-mint" : "bg-white text-ink ring-ink/15 hover:ring-mint"}`}
              >
                {o}
              </button>
            ))}
          </div>
        </div>
        <fieldset>
          <legend className={labelCls}>What’s your primary goal with Trackier?*</legend>
          <div className="grid gap-2 sm:grid-cols-2">
            {goals.map((g) => (
              <label key={g} className="flex cursor-pointer items-center gap-2 rounded-[3px] px-3 py-2 text-xs ring-1 ring-ink/15 has-checked:bg-mint-50 has-checked:ring-mint">
                <input
                  type="checkbox"
                  className="accent-mint"
                  checked={picked.includes(g)}
                  onChange={(ev) => setPicked((p) => (ev.target.checked ? [...p, g] : p.filter((x) => x !== g)))}
                />
                {g}
              </label>
            ))}
          </div>
        </fieldset>
        <div>
          <label htmlFor="manage" className={labelCls}>How do you manage campaigns and partners?</label>
          <input id="manage" name="manage" placeholder="Enter your current solution" defaultValue={v.manage} className={inputCls} />
        </div>
        <div>
          <label htmlFor="source" className={labelCls}>How did you hear about Trackier?</label>
          <select id="source" name="source" defaultValue={v.source ?? ""} className={inputCls}>
            <option value="">Select one...</option>
            {["Search Engine", "Social Media", "Email Campaign", "Referral", "Event or Webinar", "Other"].map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </div>
        {stepError && <p role="alert" className="text-sm text-red-600">{stepError}</p>}
        <button type="button" onClick={next} className="rounded-[3px] bg-mint px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1fc583]">
          Get My Quote
        </button>
      </div>

      <div className={step === 2 ? "space-y-4" : "hidden"}>
        <div className="grid gap-4 sm:grid-cols-2">
          {[
            ["firstName", "First Name*", "given-name"],
            ["lastName", "Last Name*", "family-name"],
            ["company", "Company Name*", "organization"],
            ["phone", "Phone", "tel"],
            ["email", "Business Email*", "email"],
            ["role", "Role", "organization-title"],
          ].map(([n, label, ac]) => (
            <div key={n}>
              <label htmlFor={n} className={labelCls}>{label}</label>
              <input {...field(n, { autoComplete: ac, type: n === "email" ? "email" : n === "phone" ? "tel" : "text" })} />
              <Err name={n} e={e} />
            </div>
          ))}
        </div>
        <div className="flex gap-3">
          <button type="button" onClick={() => setStep(1)} className="rounded-[3px] px-5 py-2.5 text-sm font-semibold text-ink ring-1 ring-ink/20 hover:bg-ink/5">
            Back
          </button>
          <button type="submit" disabled={pending} className="flex items-center gap-2 rounded-[3px] bg-mint px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1fc583] disabled:opacity-70">
            {pending && <Loader2 className="size-4 animate-spin" aria-hidden />}
            {pending ? "Please wait..." : "Request Custom Quote"}
          </button>
        </div>
        <p className="text-xs text-ink-soft">
          One of our specialists will review your details, prepare a custom proposal tailored to the goals you selected, and reach out to you shortly.
        </p>
      </div>
    </form>
  );
}

/* ------------------------------- Newsletter ------------------------------- */

/** One-line email signup used on the blog pages. */
export function NewsletterForm() {
  const { state, action, pending, e, field } = useLead();
  if (state.ok) {
    return (
      <p role="status" className="flex items-center gap-2 text-base font-semibold text-forest">
        <CheckCircle2 className="size-5" aria-hidden /> {state.message}
      </p>
    );
  }
  return (
    <form action={action} noValidate className="w-full max-w-lg">
      <input type="hidden" name="kind" value="newsletter" />
      <div className="flex flex-col gap-2 sm:flex-row">
        <label htmlFor="email" className={sr}>Email address</label>
        <input {...field("email", { placeholder: "Enter your email", type: "email", autoComplete: "email" })} />
        <button
          type="submit"
          disabled={pending}
          className="flex shrink-0 items-center justify-center gap-2 rounded-[3px] bg-[#f2446e] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#d93860] disabled:opacity-70"
        >
          {pending && <Loader2 className="size-4 animate-spin" aria-hidden />}
          Subscribe
        </button>
      </div>
      <Err name="email" e={e} />
    </form>
  );
}

/* --------------------------------- Careers -------------------------------- */

export function CareerForm({ roles }: { roles: string[] }) {
  const { state, action, pending, e, v, field } = useLead();
  if (state.ok) return <div className={card}><Success title="Application sent" message={state.message} /></div>;
  return (
    <form action={action} noValidate className={`${card} space-y-4`}>
      <input type="hidden" name="kind" value="career" />
      {state.message && (
        <p role="alert" className="rounded-[3px] bg-red-50 px-3 py-2 text-sm text-red-700">
          {state.message}
        </p>
      )}
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={sr}>Full name</label>
          <input {...field("name", { placeholder: "Full Name*", autoComplete: "name" })} />
          <Err name="name" e={e} />
        </div>
        <div>
          <label htmlFor="email" className={sr}>Email</label>
          <input {...field("email", { placeholder: "Email*", type: "email", autoComplete: "email" })} />
          <Err name="email" e={e} />
        </div>
        <div>
          <label htmlFor="phone" className={sr}>Phone</label>
          <input {...field("phone", { placeholder: "Phone (optional)", type: "tel", autoComplete: "tel" })} />
          <Err name="phone" e={e} />
        </div>
        <div>
          <label htmlFor="linkedin" className={sr}>LinkedIn profile</label>
          <input {...field("linkedin", { placeholder: "LinkedIn profile URL (optional)", type: "url" })} />
          <Err name="linkedin" e={e} />
        </div>
      </div>
      <div>
        <label htmlFor="role" className={sr}>Role</label>
        <select
          id="role"
          name="role"
          defaultValue={v.role ?? ""}
          aria-invalid={e.role ? true : undefined}
          aria-describedby={e.role ? "role-error" : undefined}
          className={inputCls}
        >
          <option value="" disabled>
            Role you&apos;re applying for*
          </option>
          {roles.map((r) => (
            <option key={r}>{r}</option>
          ))}
        </select>
        <Err name="role" e={e} />
      </div>
      <div>
        <label htmlFor="message" className={sr}>Why Trackier?</label>
        <textarea
          id="message"
          name="message"
          rows={4}
          placeholder="Tell us a little about yourself (optional)"
          defaultValue={v.message}
          className={inputCls}
        />
      </div>
      <Submit pending={pending} label="SUBMIT APPLICATION" />
    </form>
  );
}
