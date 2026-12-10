import type { Metadata } from "next";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBanner, Testimonials } from "@/components/sections";
import { ButtonLink, Container, PageHero, SectionHeading } from "@/components/ui";
import { features } from "@/data/site";

export function generateStaticParams() {
  return features.map((f) => ({ slug: f.slug }));
}

export async function generateMetadata({ params }: PageProps<"/platform/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const f = features.find((x) => x.slug === slug);
  return f ? { title: f.name, description: f.intro } : {};
}

export default async function FeaturePage({ params }: PageProps<"/platform/[slug]">) {
  const { slug } = await params;
  const feature = features.find((f) => f.slug === slug);
  if (!feature) notFound();
  const others = features.filter((f) => f.slug !== slug);

  return (
    <>
      <PageHero eyebrow={feature.name} title={feature.headline} text={feature.intro}>
        <div className="animate-fade-up flex flex-wrap justify-center gap-3">
          <ButtonLink href="/request-demo">
            See it in action <ArrowRight className="size-4" aria-hidden />
          </ButtonLink>
          <ButtonLink href="/free-trial" variant="secondary">
            Free Trial
          </ButtonLink>
        </div>
      </PageHero>

      <section className="py-24">
        <Container>
          <SectionHeading eyebrow="Capabilities" title={`What you get with ${feature.name}`} />
          <ul className="mt-14 grid gap-6 sm:grid-cols-2">
            {feature.points.map((p) => (
              <li key={p.title} className="flex gap-4 rounded-2xl bg-white p-7 ring-1 ring-ink/10">
                <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600 ring-1 ring-brand-100">
                  <CheckCircle2 className="size-6" aria-hidden />
                </span>
                <div>
                  <h3 className="text-lg font-bold text-ink">{p.title}</h3>
                  <p className="mt-1 leading-relaxed text-ink-soft">{p.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="bg-[#f6f8ff] py-24">
        <Container>
          <SectionHeading eyebrow="Essential suite" title="Works even better together" />
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {others.map((f) => (
              <li key={f.slug}>
                <Link href={`/platform/${f.slug}`} className="group flex h-full flex-col gap-3 rounded-2xl bg-white p-6 ring-1 ring-ink/10 transition hover:ring-brand-300">
                  <f.icon className="size-7 text-brand-600" aria-hidden />
                  <h3 className="font-bold text-ink group-hover:text-brand-700">{f.name}</h3>
                  <p className="text-sm text-ink-soft">{f.short}</p>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <Testimonials />
      <CtaBanner />
    </>
  );
}
