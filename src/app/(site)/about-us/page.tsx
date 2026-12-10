/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import { Cable, CircleUserRound, Lightbulb, RefreshCcwDot, ShieldCheck } from "lucide-react";
import { GrowingTabs } from "@/components/about/GrowingTabs";
import { Container } from "@/components/ui";
import { CountUp } from "@/components/enhance/CountUp";
import { aboutNumbers, leaders, milestones, whyChoose } from "@/data/site";

export const metadata: Metadata = {
  title: "Who We Are",
  description: "Trackier is shaping the future of partner marketing. Meet the team, our story and our milestones since 2016.",
};

const whyIcons = [CircleUserRound, RefreshCcwDot, ShieldCheck, Cable, Lightbulb];
const yearColors = ["bg-[#ffa3c0]", "bg-[#9cebcb]", "bg-[#a6b4fb]"];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-navy">
        <Container className="flex flex-col items-center py-20 text-center sm:py-24">
          <h1 className="animate-fade-up text-4xl font-bold leading-tight text-white sm:text-[56px]">
            Shaping the Future of
            <br />
            <span className="text-[#ffd02b]">Partner Marketing</span>
          </h1>
          <p className="animate-fade-up mt-6 max-w-5xl text-lg leading-relaxed text-white/90">
            <span className="text-[#ff4d7d]">Trackier</span> empowers marketers worldwide with advanced technology and a
            customer-first approach. We help businesses build impactful campaigns, create exceptional user experiences, and
            ensure data privacy. Our smart solutions are designed to optimize marketing strategies, enhance efficiency, and
            foster long-term customer relationships based on trust.
          </p>
        </Container>
      </section>

      {/* Our story + leaders */}
      <section className="py-16">
        <Container className="max-w-[1260px]!">
          <div className="text-center">
            <h2 className="text-3xl font-medium text-ink sm:text-[34px]">Our Story</h2>
            <p className="mt-2 text-lg font-medium text-ink">Bridging the Gap Between Marketers and Customers</p>
            <p className="mx-auto mt-4 max-w-5xl text-base leading-relaxed text-ink/85 sm:text-lg">
              Trackier was founded to solve a critical challenge—enabling marketers to accurately measure success and build
              meaningful customer connections. We believe data is not an obstacle but a powerful tool that helps teams become
              smarter and more effective.
            </p>
          </div>
          <ul className="mt-10 space-y-6">
            {leaders.map((l) => (
              <li key={l.name} className="relative flex min-h-[160px] items-center overflow-hidden rounded-md bg-[#4d4c6d] px-6 py-6 sm:px-12">
                <div className="relative z-10 max-w-[62%]">
                  <h3 className="text-lg font-semibold text-[#ffd02b] sm:text-xl">
                    {l.name}, {l.role}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-white/90 sm:text-base">{l.quote}</p>
                </div>
                <img src={l.photo} alt={`${l.name}, ${l.role}`} className="absolute bottom-0 right-4 h-[150px] w-auto sm:right-20 sm:h-[160px]" loading="lazy" />
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Numbers */}
      <section className="pb-12">
        <Container className="max-w-[1260px]!">
          <h2 className="text-center text-3xl font-medium text-ink sm:text-[34px]">Trackier By the Numbers</h2>
          <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {aboutNumbers.map((n) => (
              <li key={n.label} className="rounded-md bg-[#f2f2f2] px-8 py-9">
                <p className="text-3xl font-medium text-[#f2446e]"><CountUp value={n.value} /></p>
                <p className="text-3xl text-ink">{n.label}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Growing better together */}
      <section className="py-12">
        <Container className="max-w-[1260px]!">
          <h2 className="text-center text-3xl font-medium text-ink sm:text-[34px]">Growing Better Together</h2>
          <p className="mt-2 text-center text-base text-ink">We believe in continuous improvement—for our customers, employees, and communities.</p>
          <GrowingTabs />
        </Container>
      </section>

      {/* Innovation */}
      <section className="py-12">
        <Container className="max-w-[1260px]! text-center">
          <h2 className="text-3xl font-medium text-ink sm:text-[34px]">Our Commitment to Innovation</h2>
          <p className="mx-auto mt-4 max-w-5xl text-lg leading-relaxed text-ink/85 sm:text-[22px]">
            Trackier is built on the foundation of constant evolution. We anticipate industry shifts and proactively develop
            solutions that keep our customers ahead of the curve.
          </p>
          <p className="mx-auto mt-4 max-w-5xl text-lg leading-relaxed text-ink/85 sm:text-[22px]">
            We invest in research and development to refine our technology, ensuring it meets the evolving needs of marketers.
            Our platform is built with adaptability in mind, enabling businesses to customize and scale effortlessly. Our
            commitment to security, compliance, and performance ensures that our clients can rely on Trackier for consistent
            results.
          </p>
        </Container>
      </section>

      {/* Milestones: alternating timeline */}
      <section className="bg-[#f3f7ff] py-16">
        <Container className="max-w-[1260px]!">
          <h2 className="text-center text-3xl font-medium text-ink sm:text-[34px]">Our Journey: Key Milestones</h2>
          <p className="mx-auto mt-3 max-w-xl text-center text-base text-ink">
            From our first customer to becoming a global marketing technology leader, here’s how we’ve evolved over the years.
          </p>
          <ol className="mt-12 space-y-10">
            {milestones.map((m, i) => {
              const flip = i % 2 === 1;
              return (
                <li key={m.year} className={`flex items-center gap-0 lg:w-[78%] ${flip ? "lg:ml-auto lg:flex-row-reverse" : ""}`}>
                  <div className={`grid flex-1 overflow-hidden rounded-md bg-white shadow-sm sm:grid-cols-[1fr_200px] ${flip ? "sm:grid-cols-[200px_1fr]" : ""}`}>
                    <div className={`p-6 ${flip ? "sm:order-2" : ""}`}>
                      <h3 className="text-sm font-semibold text-ink">{m.title}</h3>
                      <p className="mt-3 text-sm leading-relaxed text-ink/80">{m.text}</p>
                    </div>
                    <div className={`grid min-h-[110px] place-items-center text-4xl font-semibold text-ink ${yearColors[i % 3]}`}>{m.year}</div>
                  </div>
                  <span className="hidden w-14 border-t-2 border-dashed border-ink/40 lg:block" aria-hidden />
                  <span className="hidden size-[86px] shrink-0 place-items-center rounded-full bg-[#9cebcb] lg:grid">
                    <img src={`/assets/about/${m.icon}.svg`} alt="" className="size-11" loading="lazy" />
                  </span>
                </li>
              );
            })}
          </ol>
        </Container>
      </section>

      {/* Why choose + Join us */}
      <section className="py-16">
        <Container className="max-w-[1260px]!">
          <h2 className="text-center text-3xl font-medium text-ink sm:text-[34px]">Why Choose Trackier?</h2>
          <ul className="mt-10 flex flex-wrap justify-center gap-6">
            {whyChoose.map((w, i) => {
              const Icon = whyIcons[i];
              return (
                <li key={w} className="w-full rounded-md bg-white p-6 ring-1 ring-ink/10 sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]">
                  <Icon className="size-8 text-heading" aria-hidden />
                  <p className="mt-4 text-lg text-ink">{w}</p>
                </li>
              );
            })}
          </ul>

          <div className="relative mt-14 overflow-hidden rounded-md bg-[#fde4ec] px-6 py-10 sm:px-12">
            <div className="relative z-10 max-w-2xl">
              <h3 className="text-3xl font-semibold text-ink sm:text-4xl">Join Us</h3>
              <p className="mt-4 text-lg leading-relaxed text-ink">
                Be a part of a company that values innovation, customer success, and ethical marketing. Whether you’re looking
                to grow your career, collaborate with industry leaders, or leverage cutting-edge technology, Trackier is the
                place for you.
              </p>
            </div>
            <img src="/assets/about/join-us.png" alt="" className="absolute bottom-0 right-4 hidden h-full w-auto md:block" loading="lazy" />
          </div>
        </Container>
      </section>
    </>
  );
}
