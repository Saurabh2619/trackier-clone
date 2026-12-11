/* eslint-disable @next/next/no-img-element -- static assets copied from trackier.com */
import { ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";
import { ButtonLink, Container } from "@/components/ui";
import { industries } from "@/data/site";
import { RotatingWord } from "./RotatingWord";

/* ------------------------------- Hero ------------------------------- */

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-navy">
      <img src="/assets/home/hero-leaves.svg" alt="" className="pointer-events-none absolute bottom-0 right-0 hidden w-[36rem] lg:block" />
      <Container className="relative grid items-center gap-10 py-12 lg:min-h-[605px] lg:grid-cols-[1.15fr_1fr]">
        <div className="animate-fade-up flex flex-col items-start">
          <span className="rounded-[5px] px-2.5 py-2 text-lg font-semibold text-white ring-1 ring-mint">Partner Marketing Platform</span>
          <h1 className="mt-6 text-[2.75rem] font-bold leading-[1.1] text-sky sm:text-6xl xl:text-[70px]">
            One Platform-
            <br />
            Multiple Solutions for <RotatingWord />
          </h1>
          <p className="mt-8 max-w-[44rem] text-lg leading-[1.5] text-white sm:text-justify sm:text-xl">
            Trackier&apos;s partner marketing platform streamlines your marketing efforts, offering detailed reports that
            provide a complete view of your campaign performance for smarter decision-making.
          </p>
          <div className="mt-6 flex flex-wrap gap-5">
            <ButtonLink href="/request-demo" variant="slate">
              Book a Demo
            </ButtonLink>
            <ButtonLink href="/performance-marketing-software" variant="outlineLight" className="ring-mint! hover:bg-mint! hover:text-navy!">
              Explore the Platform
            </ButtonLink>
          </div>
        </div>
        <div className="animate-fade-up relative [animation-delay:150ms] lg:-mt-10">
          {/* The fox is a separate cut-out so it can hop in and land on the dashboard. */}
          <img
            src="/assets/home/hero-dashboard.webp"
            alt="Dashboard Overview - Partner Marketing Platform"
            width={1657}
            height={1134}
            fetchPriority="high"
            className="h-auto w-full"
          />
          <div className="hero-fox-idle pointer-events-none absolute left-0 top-0 z-10 w-[31.38%]">
            <img src="/assets/home/hero-fox.webp" alt="" width={520} height={441} className="hero-fox h-auto w-full" />
          </div>
        </div>
      </Container>
    </section>
  );
}

/* ---------------------------- Industries ---------------------------- */

export function Industries() {
  return (
    <section className="relative overflow-hidden bg-mint-50">
      <Container className="relative z-10 pt-10">
        <h2 className="mx-auto max-w-4xl text-center text-3xl font-bold leading-tight text-heading sm:text-[36px]">
          Endless Opportunities to Scale, Manage &amp; Optimize Your Performance Marketing
        </h2>
        <ul className="mt-8 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((ind) => (
            <li key={ind.slug} className="flex flex-col items-start rounded-[20px] bg-mint-100 px-8 py-7">
              <span className="grid size-[50px] place-items-center rounded-[5px] bg-white text-forest">
                <ind.icon className="size-6" aria-hidden />
              </span>
              <h3 className="mt-5 text-xl font-semibold text-forest">{ind.name}</h3>
              <p className="mt-3 flex-1 text-lg leading-[1.5] text-ink sm:text-justify">{ind.card}</p>
              <Link
                href={`/solutions/${ind.slug}`}
                className="group mt-3 inline-flex items-center gap-2.5 rounded-[3px] py-1.5 pl-2.5 pr-1.5 text-lg font-semibold text-forest ring-[0.8px] ring-ink transition hover:bg-forest hover:text-white"
              >
                Learn More <ArrowRight className="size-5 transition group-hover:translate-x-0.5" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      </Container>
      <img src="/assets/home/jungle-fox.svg" alt="" className="relative -mt-2 block w-full" />
    </section>
  );
}

/* ---------------------------- AI section ---------------------------- */

export function AiAssistant() {
  return (
    <section className="relative overflow-hidden py-20">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 [background:radial-gradient(35rem_14rem_at_calc(50%-180px)_50%,rgb(255_134_225/0.12),transparent_70%),radial-gradient(30rem_14rem_at_calc(50%+220px)_55%,rgb(80_130_255/0.14),transparent_70%)]"
      />
      <Container className="relative flex flex-col items-center text-center">
        <Sparkles className="size-11 text-heading/70" strokeWidth={1.5} aria-hidden />
        <h2 className="mt-5 text-3xl text-heading sm:text-[42px] sm:leading-[48px]">
          Now Inside Your <strong className="font-bold">AI Assistant</strong>
        </h2>
        <p className="mt-3 max-w-[44rem] text-base text-ink">
          Connect Claude, ChatGPT or Gemini to your panel and get campaign insights the moment you need them. Just type a
          question about clicks, conversions, payouts or anything else, and receive an answer from your live data in seconds.
        </p>
      </Container>
    </section>
  );
}
