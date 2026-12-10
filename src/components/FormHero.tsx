import type { ReactNode } from "react";
import { CheckList, G2Badges } from "./sections";
import { ButtonLink, Container } from "./ui";

/** Cream two-column hero with a form on the right, used by Request Demo and Free Trial. */
export function FormHero({
  eyebrow,
  title,
  text,
  bullets,
  after,
  form,
}: {
  eyebrow: string;
  title: ReactNode;
  text: string;
  bullets: string[];
  after?: ReactNode;
  form: ReactNode;
}) {
  return (
    <section className="bg-[#fff8e5]">
      <Container className="grid items-start gap-12 py-14 lg:grid-cols-2 lg:py-16">
        <div className="animate-fade-up">
          <span className="inline-block rounded-[3px] bg-white px-2 py-1 text-sm font-semibold text-ink ring-1 ring-mint">{eyebrow}</span>
          <h1 className="mt-5 text-3xl font-bold leading-tight text-ink sm:text-[40px]">{title}</h1>
          <p className="mt-4 max-w-xl text-lg text-ink">{text}</p>
          <CheckList items={bullets} className="mt-4" />
          {after}
          <ButtonLink href="/performance-marketing-software" variant="secondary" className="mt-5 rounded-[3px]! px-2.5! py-1.5! text-base!">
            Explore the Platform
          </ButtonLink>
          <div className="mt-7">
            <G2Badges size="sm" withRating />
          </div>
        </div>
        <div className="lg:pl-10">{form}</div>
      </Container>
    </section>
  );
}
