/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { PmsTabs } from "@/components/pms/PmsTabs";
import { SlideCarousel } from "@/components/pms/SlideCarousel";
import { G2Badges, LogoStrip, Testimonials } from "@/components/sections";
import { ButtonLink, Container } from "@/components/ui";
import { pmsCards } from "@/data/site";

export const metadata: Metadata = {
  title: "Performance Marketing Software",
  description: "From ideas to outcomes, performance marketing that scales: real-time analysis, multi-touch attribution and automated optimization.",
};

export default function PerformanceMarketingPage() {
  return (
    <>
      <section className="bg-linear-to-r from-white via-[#eafcf5] to-[#d3f8ea]">
        <Container className="grid items-center gap-10 py-14 lg:grid-cols-2 lg:py-16">
          <div className="animate-fade-up">
            <span className="inline-block rounded-[3px] bg-white px-2 py-1 text-sm font-medium text-ink ring-1 ring-mint">Performance Marketing Software</span>
            <h1 className="mt-5 text-4xl font-bold leading-[1.15] text-heading sm:text-[52px]">
              <span className="text-[#12b76a]">From Ideas to Outcomes,</span>
              <br /> Performance Marketing That Scales
            </h1>
            <p className="mt-5 text-base leading-relaxed text-ink sm:text-justify">
              Empower your partner, affiliate, and <span className="text-[#e5355d]">influencer campaigns</span> with a unified
              Performance Marketing Software solution across performance marketing platforms that delivers real-time traffic
              analysis, goal setting, multi-touch attribution, and automated optimization, while seamlessly aligning with
              marketing automation platforms and programmatic advertising solutions. Designed for scale, precision, and agility
              across digital channels, everything you need to turn strategy into ROI.
            </p>
            <p className="mt-4 text-base leading-relaxed text-ink sm:text-justify">
              Many leading brands rely on <span className="text-[#e5355d]">Trackier</span> to unify their performance marketing
              efforts, gain real-time insights, and monitor results through performance dashboards across all channels.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <ButtonLink href="/request-demo" className="rounded-[3px]! bg-black! text-base!">
                Request Demo
              </ButtonLink>
              <ButtonLink href="/free-trial" className="rounded-[3px]! bg-brand-500! text-base! hover:bg-brand-600!">
                Free Trial
              </ButtonLink>
            </div>
          </div>
          <img
            src="/assets/pms/hero.svg"
            alt="Performance marketing: from ideas to effective marketing strategies"
            className="mx-auto h-auto w-full max-w-[520px]"
          />
        </Container>
      </section>

      <LogoStrip />

      <section className="py-12">
        <Container>
          <h2 className="text-center text-2xl font-bold text-heading sm:text-[28px]">
            Faster Time-to-Launch | Full-Funnel Visibility | Built-In Automation
          </h2>
          <p className="mx-auto mt-4 max-w-4xl text-center text-lg text-ink">
            Accelerate growth with a performance marketing platform to save hours through smart workflows and rule-based
            optimization!
          </p>
          <PmsTabs />
        </Container>
      </section>

      <Testimonials eyebrow="SUCCESS STORIES" title="See How Leading Brands Drive Growth" />

      <section className="py-16">
        <Container>
          <h2 className="text-center text-3xl font-bold text-heading sm:text-[32px]">All-in-One Performance Marketing Platform</h2>
          <ul className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {pmsCards.map((c) => (
              <li key={c.title} className="flex flex-col items-center text-center">
                <img src={c.img} alt={c.title} className="size-20 object-contain" loading="lazy" />
                <h3 className="mt-5 text-xl font-semibold text-heading">{c.title}</h3>
                <p className="mt-2 max-w-xs text-base text-ink/80">{c.text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <SlideCarousel />

      <section className="py-16">
        <Container>
          <h2 className="text-center text-2xl font-bold text-heading sm:text-[28px]">
            Work With Tools You Know and Trust for Smarter Performance Marketing Automation
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-base text-ink-soft">
            What if you could measure all of your marketing spends &amp; revenue with one tool? Oh wait, You can – with reliable
            tracking software for performance marketing.
          </p>
          <img src="/assets/pms/integrations.avif" alt="Trackier integrations: Branch, Adjust, AppsFlyer, Shopify, Salesforce and more" className="mx-auto mt-10 h-auto w-full max-w-[1000px]" loading="lazy" />
        </Container>
      </section>

      <section className="px-3 pb-16 sm:px-[60px]">
        <div className="relative mx-auto min-h-[330px] max-w-[1320px] overflow-hidden rounded-xl bg-mint-50 px-6 py-10 sm:px-[50px]">
          <img src="/assets/home/curious-cta.webp" alt="" className="absolute bottom-0 right-0 hidden h-full w-auto lg:block" />
          <div className="relative max-w-xl">
            <h2 className="text-3xl leading-tight text-ink sm:text-[38px]">
              Tap Every User Attribution in
              <br />
              <strong className="font-bold">Real Time with Trackier</strong>
            </h2>
            <div className="mt-5">
              <G2Badges size="sm" />
            </div>
            <ButtonLink href="/request-demo" variant="mint" className="mt-6 rounded-[3px]! text-base!">
              Request Your Demo Now <ArrowRight className="size-4" aria-hidden />
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
