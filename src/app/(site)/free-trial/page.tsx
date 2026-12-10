import type { Metadata } from "next";
import { FormHero } from "@/components/FormHero";
import { DemoForm } from "@/components/LeadForm";
import { AccoladesPanel, FaqList, LogoStrip } from "@/components/sections";
import { trialFaqs } from "@/data/site";

export const metadata: Metadata = {
  title: "30 Days Free Trial",
  description: "Make data-driven decisions with powerful affiliate marketing software. Start your 30-day Trackier free trial.",
};

export default function FreeTrialPage() {
  return (
    <>
      <FormHero
        eyebrow="30 Days Free Trial"
        title={
          <>
            Make Data-Driven Decisions with Powerful <span className="text-[#e5355d]">Affiliate Marketing</span> Software
          </>
        }
        text="Get ready to turn insights into impact with real-time affiliate tracking."
        bullets={[
          "Seamlessly track and analyze performance across all affiliate campaigns.",
          "Access a unified view of data for smarter decision-making.",
          "Enhance profitability with real-time insights and data-driven strategies.",
        ]}
        form={<DemoForm kind="trial" />}
      />
      <LogoStrip />
      <AccoladesPanel />
      <FaqList faqs={trialFaqs} />
    </>
  );
}
