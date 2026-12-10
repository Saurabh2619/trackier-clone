/* eslint-disable @next/next/no-img-element */
import { contact } from "@/data/site";
import { Logo } from "./Logo";
import { Container, SmartLink } from "./ui";

const columns = [
  {
    title: "Platform",
    links: [
      { label: "Automated Invoicing", href: "/platform/automated-invoicing" },
      { label: "Marketing Automation", href: "/platform/marketing-automation" },
      { label: "Fraud Prevention", href: "/platform/fraud-prevention" },
      { label: "Marketing Analytics", href: "/platform/marketing-analytics" },
      { label: "Campaign Management", href: "/platform/campaign-management" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { label: "Saas", href: "/solutions/saas" },
      { label: "Travel", href: "/solutions/travel" },
      { label: "Banking", href: "/solutions/banking" },
      { label: "E-Commerce", href: "/solutions/ecommerce" },
      { label: "Fintech", href: "/solutions/fintech" },
      { label: "Media and Networks", href: "/solutions/media-and-networks" },
    ],
  },
  {
    title: "Why Trackier",
    links: [
      { label: "Who We Are", href: "/about-us" },
      { label: "Careers", href: "/career" },
      { label: "Newsroom", href: "/newsroom" },
      { label: "Contact Us", href: "/contact-us" },
      { label: "Compare Us" },
      { label: "Awards and Recognition" },
      { label: "Security and Compliance" },
      { label: "Social Impact" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Blog", href: "/blogs" },
      { label: "Glossary" },
      { label: "Case Studies" },
      { label: "Knowledge Base" },
      { label: "Publisher API Doc" },
      { label: "Network API Doc" },
      { label: "Industry Reports" },
      { label: "Whitepaper" },
    ],
  },
  {
    title: "Quick Links",
    links: [
      { label: "Referral Program" },
      { label: "Affiliate Link Checker" },
      { label: "Performance Marketing Software", href: "/performance-marketing-software" },
      { label: "Trackier Academy" },
      { label: "Affiliate Marketing Platform" },
      { label: "Influencer Tracking Software" },
      { label: "E-Commerce Affiliate Tracking" },
      { label: "Trackier Threads" },
    ],
  },
];

const socialOrder = ["LinkedIn", "Facebook", "Instagram", "YouTube", "X"];

const compliance = [
  ["/assets/badges/ccpa-compliance.webp", "CCPA Compliance"],
  ["/assets/badges/ccpa-ready.avif", "CCPA Ready"],
  ["/assets/badges/ias.avif", "IAS certified"],
  ["/assets/badges/iso.webp", "ISO"],
  ["/assets/badges/gdpr.avif", "GDPR"],
];

/** Simple monochrome social glyphs (24x24 paths). */
const socialPaths: Record<string, string> = {
  LinkedIn: "M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.7h.1c.5-1 1.8-2 3.7-2 4 0 4.7 2.6 4.7 6V21h-4v-5.6c0-1.3 0-3-1.9-3s-2.1 1.4-2.1 2.9V21H9z",
  Facebook: "M14 8h3V4h-3c-2.8 0-4 1.7-4 4.3V10H7v4h3v8h4v-8h3l1-4h-4V8.6c0-.4.3-.6.6-.6z",
  Instagram: "M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 8a3 3 0 1 1 0-6 3 3 0 0 1 0 6zm5.2-9.4a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4zM16 2H8a6 6 0 0 0-6 6v8a6 6 0 0 0 6 6h8a6 6 0 0 0 6-6V8a6 6 0 0 0-6-6zm4 14a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V8a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4z",
  YouTube: "M22 8.2a3 3 0 0 0-2.1-2.1C18 5.6 12 5.6 12 5.6s-6 0-7.9.5A3 3 0 0 0 2 8.2 31 31 0 0 0 1.6 12a31 31 0 0 0 .4 3.8 3 3 0 0 0 2.1 2.1c1.9.5 7.9.5 7.9.5s6 0 7.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .4-3.8 31 31 0 0 0-.4-3.8zM10 15V9l5.2 3z",
  X: "M17.8 3h3.1l-6.8 7.7L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.3-8.3L2 3h6.4l4.4 5.8zm-1.1 16.2h1.7L7.4 4.7H5.6z",
};

export function SocialIcon({ name, className = "size-4" }: { name: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d={socialPaths[name] ?? ""} />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="bg-white text-ink">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 border-b border-ink/15 py-10 sm:flex-row sm:items-center">
          <Logo className="h-[26px]" />
          <ul className="flex gap-2.5">
            {socialOrder.map((name) => contact.socials.find((x) => x.label === name)!).map((s) => (
              <li key={s.label}>
                <SmartLink
                  aria-label={s.label}
                  className="grid size-7 place-items-center rounded-[3px] bg-ink/15"
                >
                  <SocialIcon name={s.label} className="size-4 text-white" />
                </SmartLink>
              </li>
            ))}
          </ul>
        </div>

        <div className="grid gap-10 py-10 sm:grid-cols-2 sm:px-5 lg:grid-cols-5">
          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <p className="mb-5 text-xl font-bold text-navy-btn">{col.title}</p>
              <ul className="space-y-2">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <SmartLink href={"href" in l ? l.href : undefined} className="text-[17px] text-ink transition hover:text-brand-600">
                      {l.label}
                    </SmartLink>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="flex flex-col items-start justify-between gap-5 border-t border-ink/15 py-7 text-base text-ink/85 lg:flex-row lg:items-center sm:px-5">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <p>©2025 CloudStuff Technology Pvt Ltd.</p>
            <span className="flex items-center divide-x divide-ink/30 text-sm">
              <SmartLink className="pr-2 hover:text-brand-600">Billing Policy</SmartLink>
              <SmartLink className="px-2 hover:text-brand-600">Terms of Service</SmartLink>
              <SmartLink className="pl-2 hover:text-brand-600">Privacy Policy</SmartLink>
            </span>
          </div>
          <ul className="flex flex-wrap items-center gap-5">
            {compliance.map(([src, alt]) => (
              <li key={src}>
                <img src={src} alt={alt} className="h-8 w-auto opacity-70" loading="lazy" />
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </footer>
  );
}
