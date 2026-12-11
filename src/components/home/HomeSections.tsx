/* eslint-disable @next/next/no-img-element -- static assets copied from trackier.com */
import { ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";
import { ButtonLink, Container } from "@/components/ui";
import { industries } from "@/data/site";
import { HeroVisual } from "./HeroVisual";
import { RotatingWord } from "./RotatingWord";

/* ------------------------------- Hero ------------------------------- */

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-navy">
      <img src="/assets/home/hero-leaves.svg" alt="" className="pointer-events-none absolute bottom-0 right-0 w-56 sm:w-80 lg:w-[36rem]" />
      <Container className="relative grid items-center gap-8 py-10 lg:min-h-[605px] lg:grid-cols-[1.15fr_1fr] lg:gap-10 lg:py-12">
        {/* Centred and compact on phones (like trackier.com), left-aligned from lg up. */}
        <div className="animate-fade-up flex flex-col items-center text-center lg:items-start lg:text-left">
          <span className="rounded-[5px] px-2.5 py-1.5 text-sm font-semibold text-white ring-1 ring-mint sm:py-2 sm:text-lg">
            Partner Marketing Platform
          </span>
          <h1 className="mt-5 text-[2rem] font-bold leading-[1.15] text-sky sm:text-5xl lg:mt-6 lg:text-6xl lg:leading-[1.1] xl:text-[70px]">
            One Platform-
            <br />
            Multiple Solutions for <RotatingWord />
          </h1>
          <p className="mt-5 max-w-[44rem] text-[15px] leading-[1.55] text-white sm:text-lg lg:mt-8 lg:text-justify lg:text-xl">
            Trackier&apos;s partner marketing platform streamlines your marketing efforts, offering detailed reports that
            provide a complete view of your campaign performance for smarter decision-making.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3 lg:justify-start lg:gap-5">
            <ButtonLink href="/request-demo" variant="slate" className="px-3.5! py-2! text-[15px]! sm:px-5! sm:py-2.5! sm:text-lg!">
              Book a Demo
            </ButtonLink>
            <ButtonLink
              href="/performance-marketing-software"
              variant="outlineLight"
              className="px-3.5! py-2! text-[15px]! ring-mint! hover:bg-mint! hover:text-navy! sm:px-5! sm:py-2.5! sm:text-lg!"
            >
              Explore the Platform
            </ButtonLink>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-xl lg:-mt-10 lg:max-w-none">
          <HeroVisual />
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
