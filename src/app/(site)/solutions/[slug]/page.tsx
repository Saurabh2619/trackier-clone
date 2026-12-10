import type { Metadata } from "next";
import { ArrowRight, CheckCircle2, TriangleAlert } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBanner, LogoStrip, Testimonials } from "@/components/sections";
import { ButtonLink, Container, PageHero, SectionHeading } from "@/components/ui";
import { features, industries } from "@/data/site";

export function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: PageProps<"/solutions/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const ind = industries.find((i) => i.slug === slug);
  return ind ? { title: `${ind.name} Partner Marketing`, description: ind.intro } : {};
}

export default async function IndustryPage({ params }: PageProps<"/solutions/[slug]">) {
  const { slug } = await params;
  const ind = industries.find((i) => i.slug === slug);
  if (!ind) notFound();

  return (
    <>
      <PageHero eyebrow={`Trackier for ${ind.name}`} title={ind.headline} text={ind.intro}>
        <div className="animate-fade-up flex flex-wrap justify-center gap-3">
          <ButtonLink href="/request-demo">
            Book a Demo <ArrowRight className="size-4" aria-hidden />
          </ButtonLink>
          <ButtonLink href="/free-trial" variant="secondary">
            Start Free Trial
          </ButtonLink>
        </div>
      </PageHero>

      <LogoStrip />

      <section className="py-24">
        <Container className="grid gap-10 lg:grid-cols-2">
          <div className="rounded-3xl bg-red-50/60 p-8 ring-1 ring-red-100 sm:p-10">
            <h2 className="text-2xl font-bold text-ink">The challenge</h2>
            <ul className="mt-6 space-y-4">
              {ind.challenges.map((c) => (
                <li key={c} className="flex gap-3 text-ink-soft">
                  <TriangleAlert className="mt-0.5 size-5 shrink-0 text-red-500" aria-hidden /> {c}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl bg-emerald-50/60 p-8 ring-1 ring-emerald-100 sm:p-10">
            <h2 className="text-2xl font-bold text-ink">How Trackier solves it</h2>
            <ul className="mt-6 space-y-5">
              {ind.benefits.map((b) => (
                <li key={b.title} className="flex gap-3">
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-emerald-600" aria-hidden />
                  <div>
                    <p className="font-semibold text-ink">{b.title}</p>
                    <p className="text-ink-soft">{b.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section className="bg-[#f6f8ff] py-24">
        <Container>
          <SectionHeading eyebrow="The toolkit" title={`Everything ${ind.name} teams need`} />
          <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {features.map((f) => (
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
      <CtaBanner light={`Ready to grow your ${ind.name.toLowerCase()}`} bold="partner program?" />
    </>
  );
}
