/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import { BookOpen, FileText, Library, Newspaper } from "lucide-react";
import { boilerplate, newsEvents, pressItems } from "@/data/company";
import { Container, SmartLink } from "@/components/ui";
import { CtaBanner } from "@/components/sections";

export const metadata: Metadata = {
  title: "Newsroom",
  description: "The latest news, events and media coverage from Trackier.",
};

function EventCard({ e, big }: { e: (typeof newsEvents)[number]; big?: boolean }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-xl bg-[#f4f4f4]">
      <img src={e.img} alt="" loading="lazy" className="aspect-video w-full object-cover" />
      <div className="mt-auto p-5">
        <h3 className={`font-bold text-black ${big ? "text-xl" : "text-base"}`}>{e.title}</h3>
        <p className="mt-1 text-sm text-ink/55">{e.date}</p>
      </div>
    </article>
  );
}

const explore = [
  { label: "Blogs", href: "/blogs", Icon: BookOpen },
  { label: "Case Studies", Icon: FileText },
  { label: "Glossary", Icon: Library },
  { label: "Reports & Guides", Icon: Newspaper },
];

export default function NewsroomPage() {
  const [a, b, c, d, ...rest] = newsEvents;
  return (
    <>
      {/* Hero */}
      <section className="bg-[#f4f4f4] py-14">
        <Container className="grid items-center gap-8 lg:grid-cols-2">
          <div>
            <h1 className="text-5xl font-bold text-black sm:text-6xl">Newsroom</h1>
            <p className="mt-5 max-w-lg text-lg text-ink-soft">
              Discover the latest news and updates from <span className="text-[#e5355d]">Trackier</span>. Browse our event
              reports, and media coverage to learn about how we shape the industry.
            </p>
          </div>
          <img src="/assets/news/banner.svg" alt="" className="mx-auto w-full max-w-md" />
        </Container>
      </section>

      {/* Updates and events */}
      <section className="py-16">
        <Container>
          <h2 className="text-center text-3xl font-bold text-ink sm:text-[34px]">Updates and Events</h2>
          <div className="mt-10 grid gap-7 md:grid-cols-2">
            {[a, b, c, d].map((e) => (
              <EventCard key={e.title} e={e} big />
            ))}
          </div>
          <div className="mt-7 grid gap-7 md:grid-cols-3">
            {rest.map((e) => (
              <EventCard key={e.title} e={e} />
            ))}
          </div>
        </Container>
      </section>

      {/* In the news */}
      <section className="bg-[#f4f4f4] py-16">
        <Container>
          <h2 className="text-center text-3xl font-bold text-ink sm:text-[34px]">In the News</h2>
          <ul className="mt-10 grid gap-x-12 gap-y-8 md:grid-cols-2">
            {pressItems.map((p) => (
              <li key={p.title} className="flex items-center gap-5">
                <div className="grid h-20 w-36 shrink-0 place-items-center overflow-hidden rounded bg-white p-2">
                  {p.logo ? (
                    <img src={p.logo} alt={p.outlet} loading="lazy" className="max-h-full max-w-full object-contain" />
                  ) : (
                    <span className="text-sm font-semibold text-ink/60">{p.outlet}</span>
                  )}
                </div>
                <div>
                  <p className="text-xs font-semibold tracking-wide text-ink/55 uppercase">{p.kind}</p>
                  <h3 className="mt-1 font-bold text-ink">{p.title}</h3>
                  <p className="mt-2 text-sm text-ink/55">{p.date}</p>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Boilerplate */}
      <section className="py-16">
        <Container className="max-w-[1000px]!">
          <h2 className="text-3xl font-bold text-ink">Boilerplate</h2>
          <p className="mt-4 text-lg leading-relaxed text-ink-soft">{boilerplate}</p>
        </Container>
      </section>

      {/* More to explore */}
      <section className="pb-4">
        <Container>
          <h2 className="text-center text-3xl font-bold text-ink">More to Explore</h2>
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {explore.map(({ label, href, Icon }) => (
              <li key={label}>
                <SmartLink
                  href={href}
                  className="flex items-center gap-3 rounded-lg border border-ink/15 px-5 py-5 text-lg font-semibold text-ink transition hover:border-brand-500 hover:text-brand-600"
                >
                  <Icon className="size-6" aria-hidden />
                  {label}
                </SmartLink>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <CtaBanner light="Tap Every User" bold="Attribution in Real Time" cta="Request Demo" />
    </>
  );
}
