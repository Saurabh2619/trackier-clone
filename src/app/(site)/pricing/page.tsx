/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import {
  ChartColumnIncreasing,
  CircleDollarSign,
  Clock,
  FileText,
  Hourglass,
  Megaphone,
  PlayCircle,
  Repeat2,
  Settings2,
  Shield,
  Tag,
  Wrench,
} from "lucide-react";
import { QuoteForm } from "@/components/LeadForm";
import { FaqList } from "@/components/sections";
import { ButtonLink, Container } from "@/components/ui";
import { pricingFaqs, pricingFeatures } from "@/data/site";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Your goals. Your growth. Your prices. Get a personalized Trackier price estimate or start a 30-day free trial.",
};

const icons = [CircleDollarSign, Hourglass, Megaphone, Wrench, PlayCircle, Clock, Shield, ChartColumnIncreasing, FileText, Repeat2, Settings2, Tag];

export default function PricingPage() {
  return (
    <>
      <section className="bg-navy pb-12 pt-10">
        <Container>
          <h1 className="text-center text-4xl font-bold text-white sm:text-5xl">
            Your Goals. Your Growth. <span className="text-mint">Your Prices.</span>
          </h1>
          <p className="mt-3 text-center text-lg text-white/90">Get Your Personalized Price Estimate</p>
          <div className="mt-8 grid items-center gap-8 rounded-xl bg-white p-6 sm:p-10 lg:grid-cols-[1fr_1.1fr]">
            <img src="/assets/common/pricing-form.avif" alt="Trackier pricing form illustration" className="mx-auto hidden h-auto w-full max-w-[520px] lg:block" />
            <QuoteForm />
          </div>
        </Container>
      </section>

      <section className="pt-10">
        <Container>
          <div className="flex flex-col items-center gap-4 rounded-xl bg-brand-50 px-6 py-12 text-center">
            <h2 className="text-3xl text-ink sm:text-[32px]">Track the First 10,000 Conversions for Free</h2>
            <ButtonLink href="/free-trial" variant="mint" className="rounded-[3px]! text-base! text-white!">
              30 Days Free Trial
            </ButtonLink>
          </div>
        </Container>
      </section>

      <section className="py-16">
        <Container>
          <h2 className="text-center text-3xl font-semibold leading-tight text-ink sm:text-[32px]">
            Turn Clicks Into Conversions
            <br />
            <span className="text-[#e5355d]">With These Powerful Features</span>
          </h2>
          <ul className="mt-12 grid gap-8 md:grid-cols-2">
            {pricingFeatures.map((f, i) => {
              const Icon = icons[i];
              return (
                <li key={f.title} className="rounded-xl bg-[#f6fbfa] p-8 ring-1 ring-ink/5">
                  <div className="flex items-center gap-4">
                    <span className="grid size-12 shrink-0 place-items-center rounded-lg bg-[#d6f7ea] text-[#12a66b]">
                      <Icon className="size-6" aria-hidden />
                    </span>
                    <h3 className="max-w-[16rem] text-xl font-semibold leading-snug text-ink">{f.title}</h3>
                  </div>
                  <p className="mt-5 text-base leading-relaxed text-ink/85">{f.text}</p>
                </li>
              );
            })}
          </ul>
        </Container>
      </section>

      <FaqList faqs={pricingFaqs} />

      <section className="pb-16">
        <Container>
          <div className="relative min-h-[300px] overflow-hidden rounded-xl bg-[#fff8e5] px-6 py-10 sm:px-12">
            <div className="relative z-10 max-w-xl">
              <h2 className="text-3xl font-bold text-ink sm:text-[36px]">Still Comparing? We’ll Help You Decide</h2>
              <p className="mt-4 text-lg text-ink">
                Receive personalized guidance from our experts. See why Trackier is the leading performance marketing tool by
                scheduling a demo.
              </p>
              <ButtonLink href="/request-demo" className="mt-6 rounded-[3px]! text-base!">
                Book a Demo
              </ButtonLink>
            </div>
            <img src="/assets/common/still-comparing.avif" alt="" className="absolute bottom-0 right-0 hidden h-full w-auto md:block" loading="lazy" />
          </div>
        </Container>
      </section>
    </>
  );
}
