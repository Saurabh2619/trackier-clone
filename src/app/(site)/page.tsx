import { FeatureTabs } from "@/components/FeatureTabs";
import { AiAssistant, Hero, Industries } from "@/components/home/HomeSections";
import { AccoladesPanel, CtaBanner, FaqList, LogoStrip } from "@/components/sections";
import { Container } from "@/components/ui";
import { homeFaqs } from "@/data/site";

export default function Home() {
  return (
    <>
      <Hero />
      <LogoStrip />
      <Industries />

      <section className="py-14">
        <Container>
          <h2 className="text-center text-3xl font-bold text-heading sm:text-[36px]">Elevate Partnerships, Amplify Performance</h2>
          <FeatureTabs />
        </Container>
      </section>

      <AiAssistant />
      <AccoladesPanel />
      <CtaBanner />
      <FaqList faqs={homeFaqs} />
    </>
  );
}
