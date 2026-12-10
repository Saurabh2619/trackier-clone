/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import { ArrowRight, Briefcase, ChevronDown, Clock, MapPin } from "lucide-react";
import { careerValues, cultureText, jobs, perks } from "@/data/company";
import { Container } from "@/components/ui";
import { CareerForm } from "@/components/LeadForm";

export const metadata: Metadata = {
  title: "Careers",
  description: "Build a career with purpose at Trackier. See open roles in engineering, sales, customer success and marketing.",
};

const pinkBtn =
  "inline-flex items-center gap-2 rounded-[3px] bg-[#f2446e] px-5 py-2.5 text-base font-semibold text-white transition hover:bg-[#d93860]";

export default function CareerPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#fde7ef] pt-14 pb-24 lg:pb-28">
        <img src="/assets/careers/hero-fox.avif" alt="" className="absolute bottom-0 left-[6%] hidden w-[230px] lg:block" />
        <img src="/assets/careers/hero-people.avif" alt="" className="absolute right-[8%] bottom-0 hidden w-[270px] lg:block" />
        <Container className="relative text-center">
          <h1 className="mx-auto max-w-3xl text-4xl leading-tight font-bold text-ink sm:text-[56px] sm:leading-[1.1]">
            Build a Career
            <br />
            with Purpose at Trackier
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-ink">
            Join a team that values innovation, accountability, and continuous learning. At{" "}
            <span className="text-[#e5355d]">Trackier</span>, we work together to create solutions that matter.
          </p>
          <a href="#openings" className={`${pinkBtn} mt-7`}>
            Explore Opportunities
          </a>
        </Container>
      </section>

      {/* Values */}
      <section className="py-16">
        <Container>
          <h2 className="text-center text-3xl font-semibold text-ink sm:text-[34px]">Our Values Define Us</h2>
          <ul className="mt-14 grid gap-x-5 gap-y-16 sm:grid-cols-2 lg:grid-cols-4">
            {careerValues.map((v) => (
              <li key={v.name} className="relative flex flex-col rounded-[28px] bg-[#eef5fd] pt-16 text-center">
                <img
                  src={v.photo}
                  alt={v.name}
                  className="absolute top-0 left-1/2 size-24 -translate-x-1/2 -translate-y-1/2 rounded-full object-cover"
                />
                <div className="flex-1 px-6 pb-6">
                  <h3 className="text-2xl font-semibold text-[#1e63d6]">{v.name}</h3>
                  <p className="mt-1 text-sm text-ink">{v.role}</p>
                  <p className="mt-3 text-sm leading-relaxed text-ink">{v.text}</p>
                </div>
                <div aria-hidden className="h-10 rounded-[28px] bg-[#1e63d6]" />
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Why work here */}
      <section className="pb-16">
        <Container>
          <h2 className="text-center text-3xl font-semibold text-ink sm:text-[34px]">Why Work at Trackier?</h2>
          <p className="mt-3 text-center text-lg text-ink-soft">
            A brief but impactful introduction to what makes Trackier a great place to work.
          </p>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {perks.map((p) => (
              <li key={p.text} className="rounded-md border border-ink/15 p-6">
                <img src={p.icon} alt="" className="size-12 object-contain" loading="lazy" />
                <p className="mt-4 max-w-[16rem] text-lg font-semibold text-ink">{p.text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Openings */}
      <section id="openings" className="scroll-mt-24 bg-[#f6f7fb] py-16">
        <Container>
          <h2 className="text-center text-3xl font-semibold text-ink sm:text-[34px]">Open Positions</h2>
          <p className="mt-3 text-center text-lg text-ink-soft">Find your next role. Click a position to see what you&apos;ll do.</p>
          <ul className="mx-auto mt-10 max-w-4xl space-y-3">
            {jobs.map((j) => (
              <li key={j.id}>
                <details className="group rounded-lg bg-white ring-1 ring-ink/10 open:shadow-md">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 [&::-webkit-details-marker]:hidden">
                    <span>
                      <span className="block text-lg font-semibold text-ink">{j.title}</span>
                      <span className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-sm text-ink/60">
                        <span className="flex items-center gap-1"><Briefcase className="size-4" aria-hidden />{j.team}</span>
                        <span className="flex items-center gap-1"><MapPin className="size-4" aria-hidden />{j.location}</span>
                        <span className="flex items-center gap-1"><Clock className="size-4" aria-hidden />{j.type} · {j.experience}</span>
                      </span>
                    </span>
                    <ChevronDown className="size-5 shrink-0 text-ink/50 transition group-open:rotate-180" aria-hidden />
                  </summary>
                  <div className="border-t border-ink/10 px-5 pt-4 pb-5">
                    <p className="text-ink-soft">{j.summary}</p>
                    <ul className="mt-3 list-disc space-y-1 pl-5 text-ink-soft marker:text-[#f2446e]">
                      {j.points.map((pt) => (
                        <li key={pt}>{pt}</li>
                      ))}
                    </ul>
                    <a href="#apply" className={`${pinkBtn} mt-5 text-sm!`}>
                      Apply for this role <ArrowRight className="size-4" aria-hidden />
                    </a>
                  </div>
                </details>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Culture */}
      <section className="py-16">
        <Container>
          <h2 className="text-center text-3xl font-semibold text-ink sm:text-[34px]">Company Culture</h2>
          <p className="mt-2 text-center text-lg text-ink-soft">Learning, Growing, and Leading Together</p>
          <div className="mt-8 space-y-5 rounded-md bg-[#f6f7fb] px-6 py-10 text-lg leading-relaxed text-ink sm:px-14">
            {cultureText.map((t) => (
              <p key={t}>{t}</p>
            ))}
          </div>
        </Container>
      </section>

      {/* Journey banner */}
      <section className="pb-16">
        <Container>
          <h2 className="text-center text-3xl font-semibold text-ink sm:text-[34px]">Your Trackier Journey Starts Here</h2>
          <div className="relative mt-8 grid items-center gap-8 overflow-hidden rounded-md bg-navy px-8 py-12 sm:px-14 lg:grid-cols-2">
            <div>
              <p className="text-4xl leading-tight font-semibold text-white">
                Your Trackier
                <br />
                Journey <span className="text-[#f2446e]">Starts</span> Here
              </p>
              <p className="mt-5 text-lg text-white/85">Be part of something meaningful.</p>
              <p className="text-lg font-semibold text-white">
                Apply today and take the next step in your career with Trackier.
              </p>
              <a href="#apply" className={`${pinkBtn} mt-6`}>
                Apply Now <ArrowRight className="size-4" aria-hidden />
              </a>
            </div>
            <img src="/assets/careers/journey.svg" alt="" className="mx-auto w-full max-w-md" loading="lazy" />
          </div>
        </Container>
      </section>

      {/* Apply */}
      <section id="apply" className="scroll-mt-24 bg-[#fde7ef] py-16">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-center">
          <div>
            <h2 className="text-3xl font-bold text-ink sm:text-4xl">Apply to Trackier</h2>
            <p className="mt-4 text-lg text-ink-soft">
              Pick a role, tell us a little about yourself and our hiring team will reach out within a week.
            </p>
            <img src="/assets/careers/team.svg" alt="" className="mt-8 hidden w-full max-w-sm lg:block" loading="lazy" />
          </div>
          <CareerForm roles={jobs.map((j) => j.title)} />
        </Container>
      </section>
    </>
  );
}
