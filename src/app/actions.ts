"use server";

export type LeadState = {
  ok: boolean;
  message?: string;
  errors?: Partial<Record<string, string>>;
  values?: Record<string, string>;
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const FREE_MAIL = /@(gmail|yahoo|hotmail|outlook|aol|icloud|proton(mail)?)\./i;

/**
 * Handles every lead form on the site (contact, demo, trial, quote, newsletter, career).
 * There is no CRM in this recreation: the lead is validated and logged on the server.
 * Swap the console.info for an email or CRM call to make it live.
 */
export async function submitLead(_prev: LeadState, formData: FormData): Promise<LeadState> {
  const values: Record<string, string> = {};
  for (const [k, v] of formData.entries()) {
    if (typeof v === "string") values[k] = values[k] ? `${values[k]}, ${v.trim()}` : v.trim();
  }
  const kind = values.kind ?? "contact";
  const errors: Record<string, string> = {};
  const required = (field: string, label: string) => {
    if (!values[field]) errors[field] = `${label} is required.`;
  };

  if (kind === "contact" || kind === "career") {
    if (!values.name || values.name.length < 2) errors.name = "Please enter your name.";
  } else if (kind !== "newsletter") {
    required("firstName", "First name");
    required("lastName", "Last name");
    required("company", "Company name");
  }
  if ((kind === "demo" || kind === "trial") && !values.website) errors.website = "Company website is required.";
  if (kind === "career" && !values.role) errors.role = "Please choose the role you're applying for.";
  if (values.linkedin && !/^https?:\/\/(www\.)?linkedin\.com\/.+/i.test(values.linkedin)) {
    errors.linkedin = "Please enter a full LinkedIn profile link.";
  }

  if (!values.email || !EMAIL.test(values.email)) errors.email = "Please enter a valid email address.";
  else if (["demo", "trial", "quote"].includes(kind) && FREE_MAIL.test(values.email)) {
    errors.email = "Please use your work email.";
  }

  if (values.phone && !/^[+\d][\d\s()-]{6,}$/.test(values.phone)) errors.phone = "Please enter a valid phone number.";
  if ((kind === "demo" || kind === "trial") && !values.consent) errors.consent = "Please accept the privacy policy to continue.";

  if (Object.keys(errors).length) {
    return { ok: false, errors, values, message: "Please fix the highlighted fields." };
  }

  console.info(`[lead:${kind}]`, { ...values, receivedAt: new Date().toISOString() });

  const first = values.firstName || (values.name ?? "").split(" ")[0];
  const messages: Record<string, string> = {
    demo: `Thanks ${first}! A product expert will reach out within one business day to schedule your demo.`,
    trial: `Welcome aboard, ${first}! Check ${values.email} for your trial login details.`,
    quote: "We’ve got your details and will prepare a bespoke pricing proposal based on your goals. Expect a tailored plan that meets your scale and needs.",
    newsletter: `You're subscribed! Look out for our next issue at ${values.email}.`,
    career: `Thanks ${first}! Your application for ${values.role} has reached our hiring team. We'll be in touch within a week.`,
    contact: `Thanks ${first}! We’ve received your message and will get back to you shortly.`,
  };
  return { ok: true, message: messages[kind] ?? messages.contact };
}
