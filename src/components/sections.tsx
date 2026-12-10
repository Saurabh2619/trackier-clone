/* eslint-disable @next/next/no-img-element -- static assets copied from trackier.com, served as-is */
import { ArrowRight, Check, Plus } from "lucide-react";
import { CountUp } from "./enhance/CountUp";
import { clientLogos, g2Badges, ratings, testimonials, type Faq } from "@/data/site";
import { TestimonialSlider } from "./TestimonialSlider";
import { ButtonLink, Container } from "./ui";

/* ----------------------------- Logo marquee ----------------------------- */

export function LogoStrip({ className = "" }: { className?: string }) {
  const row = [...clientLogos, ...clientLogos];
  return (
    <section aria-label="Our customers" className={`overflow-hidden bg-white py-12 ${className}`}>
      <ul className="animate-marquee flex w-max items-center gap-20 hover:[animation-play-state:paused]" style={{ animationDuration: "70s" }}>
        {row.map((l, i) => (
          <li key={i} aria-hidden={i >= clientLogos.length} className="flex h-16 w-40 shrink-0 items-center justify-center">
            <img src={l.src} alt={i < clientLogos.length ? l.name : ""} loading="lazy" className="max-h-14 max-w-40 object-contain" />
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ------------------------------ G2 badges ------------------------------- */

export function G2Badges({ size = "md", withRating = false }: { size?: "sm" | "md"; withRating?: boolean }) {
  const h = size === "sm" ? "h-[86px]" : "h-[100px]";
  return (
    <div className="flex flex-wrap items-center gap-3">
      {withRating && <img src="/assets/badges/g2-rating.webp" alt="G2 rating 4.7 out of 5" className="h-[78px] w-auto" />}
      {g2Badges.map((b) => (
        <img key={b.name} src={b.src} alt={`G2 ${b.name} Winter 2024`} className={`${h} w-auto`} loading="lazy" />
      ))}
    </div>
  );
}

/* ------------------------------- Accolades ------------------------------- */

const awards = [
  ["/assets/badges/award-experts-choice.avif", "Expert's Choice 2019 Award"],
  ["/assets/badges/award-great-ux.avif", "Great User Experience 2019 Award"],
  ["/assets/badges/award-supreme-software.avif", "Supreme Software 2019 Award"],
  ["/assets/badges/award-happiest-users.avif", "Happiest Users"],
];

/** Dark rounded panel: ratings, awards, scrolling testimonials and the hedgehog grass strip. */
export function AccoladesPanel() {
  const left = testimonials.filter((_, i) => i % 2 === 0);
  const right = testimonials.filter((_, i) => i % 2 === 1);
  return (
    <section className="px-3 sm:px-[60px]">
      <div className="relative mx-auto max-w-[1320px] overflow-hidden rounded-xl bg-ink">
        <div className="grid gap-12 px-6 pb-44 pt-14 sm:px-[85px] lg:grid-cols-[0.85fr_1.15fr] lg:pt-20">
          <div>
            <h2 className="text-5xl font-bold leading-none text-[#e5f2ff] sm:text-6xl">
              Accolades &amp;
              <br /> Appreciations
            </h2>
            <ul className="mt-6 inline-grid grid-cols-3 rounded-md px-3 py-2.5 ring-1 ring-brand-500">
              {ratings.map((r, i) => (
                <li key={r.site} className={`px-5 text-center leading-tight ${i ? "border-l border-brand-500" : ""}`}>
                  <p className="text-lg font-bold text-white">
                    <CountUp value={r.score} />/{r.outOf}
                  </p>
                  <p className="text-base font-semibold text-[#ffc400]">{r.site}</p>
                </li>
              ))}
            </ul>
            <ul className="mt-5 flex flex-wrap items-center gap-5">
              {awards.map(([src, alt]) => (
                <li key={src}>
                  <img src={src} alt={alt} className="h-[68px] w-auto" loading="lazy" />
                </li>
              ))}
            </ul>
          </div>

          <div className="relative grid h-[30rem] grid-cols-1 gap-5 overflow-hidden mask-[linear-gradient(transparent,#000_10%,#000_90%,transparent)] sm:grid-cols-2">
            {[left, right].map((items, c) => (
              <ul
                key={c}
                className={`animate-marquee-y space-y-5 hover:[animation-play-state:paused] ${c ? "hidden [animation-direction:reverse] sm:block" : ""}`}
                style={{ animationDuration: "60s" }}
              >
                {[...items, ...items].map((t, i) => (
                  <li key={i} aria-hidden={i >= items.length} className="rounded-xl bg-white/[0.06] p-6 ring-1 ring-white/10">
                    <p className="text-base leading-relaxed text-white/90">{t.quote}</p>
                    <p className="mt-4 text-sm font-semibold text-[#ffc400]">{t.name}</p>
                    <p className="text-sm text-white/60">{t.title}</p>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
        <img src="/assets/home/hedgehog-grass.svg" alt="" className="absolute inset-x-0 bottom-0 w-full" />
      </div>
    </section>
  );
}

/* ---------------------------- Testimonials ---------------------------- */

export function Testimonials({ eyebrow = "Testimonials", title = "What Our Clients Have to Say" }: { eyebrow?: string; title?: string }) {
  return (
    <section className="bg-[#f2f2f2] py-16">
      <Container>
        <div className="mb-8 flex flex-col items-center gap-4 text-center">
          <span className="rounded-[3px] bg-white px-3 py-1.5 text-sm font-semibold text-ink ring-1 ring-ink/10">{eyebrow}</span>
          <h2 className="text-3xl font-bold text-ink sm:text-[32px]">{title}</h2>
        </div>
        <TestimonialSlider items={testimonials} />
      </Container>
    </section>
  );
}

/* --------------------------------- FAQ --------------------------------- */

export function FaqList({ faqs, title = "Frequently Asked, Clearly Answered" }: { faqs: Faq[]; title?: string }) {
  return (
    <section className="py-16">
      <Container className="max-w-[1050px]!">
        <h2 className="text-center text-3xl font-bold text-heading sm:text-[36px]">{title}</h2>
        <div className="mt-10 space-y-4">
          {faqs.map((f) => (
            <details key={f.q} className="group rounded-[3px] bg-brand-50 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex cursor-pointer items-center justify-between gap-4 px-6 py-4 text-lg font-medium text-ink sm:px-10 sm:text-xl">
                {f.q}
                <Plus className="size-5 shrink-0 text-brand-500 transition group-open:rotate-45" strokeWidth={2.5} aria-hidden />
              </summary>
              <p className="px-6 pb-6 text-base leading-relaxed text-ink-soft sm:px-10 sm:text-lg">{f.a}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}

/* ------------------------------ CTA banner ------------------------------ */

/** Mint "Curious to see how Trackier performs?" banner with G2 badges. */
export function CtaBanner({
  light = "Curious to See",
  bold = "How Trackier Performs?",
  cta = "Book a Demo",
}: {
  light?: string;
  bold?: string;
  cta?: string;
}) {
  return (
    <section className="px-3 py-16 sm:px-[60px]">
      <div className="relative mx-auto min-h-[350px] max-w-[1320px] overflow-hidden rounded-xl bg-mint-50 px-6 py-10 sm:px-[50px]">
        <img src="/assets/home/curious-cta.webp" alt="" className="pointer-events-none absolute bottom-0 right-0 hidden h-full max-h-[350px] w-auto lg:block" />
        <div className="relative max-w-xl">
          <h2 className="text-4xl leading-[1.05] text-ink sm:text-[42px]">
            {light}
            <br />
            <strong className="font-bold">{bold}</strong>
          </h2>
          <div className="mt-5">
            <G2Badges />
          </div>
          <ButtonLink href="/request-demo" variant="mint" className="mt-6 rounded-[3px]!">
            {cta} <ArrowRight className="size-5" aria-hidden />
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ Check list ------------------------------ */

export function CheckList({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <ul className={`space-y-2 ${className}`}>
      {items.map((i) => (
        <li key={i} className="flex items-start gap-2.5 text-[15px] text-ink">
          <span className="mt-0.5 grid size-4 shrink-0 place-items-center rounded-[3px] bg-mint text-white">
            <Check className="size-3" strokeWidth={3.5} aria-hidden />
          </span>
          {i}
        </li>
      ))}
    </ul>
  );
}
