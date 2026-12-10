import type { Metadata } from "next";
import { FormHero } from "@/components/FormHero";
import { DemoForm } from "@/components/LeadForm";
import { LogoStrip, Testimonials } from "@/components/sections";

export const metadata: Metadata = {
  title: "Request a Demo",
  description: "Embrace new opportunities and scale easily with the best performance marketing software. Book a Trackier demo.",
};

export default function RequestDemoPage() {
  return (
    <>
      <FormHero
        eyebrow="Book A Demo"
        title="Embrace new opportunities and scale easily with the Best Performance Marketing Software."
        text="Streamline partnership operations, leverage data-driven insights, and allocate resources strategically to maximize ROI."
        bullets={[
          "Expert onboarding and world-class support for your growth.",
          "Measure ROI and optimize your business strategy with Advanced Analytics.",
          "Start now for free.",
        ]}
        after={
          <p className="mt-5 text-base text-ink">
            Take the first step toward smarter <span className="text-[#e5355d]">affiliate management</span>—
            <br />
            <strong>Request your demo now!</strong>
          </p>
        }
        form={<DemoForm kind="demo" />}
      />
      <LogoStrip />
      <Testimonials />
    </>
  );
}
