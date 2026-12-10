import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { SocialIcon } from "@/components/Footer";
import { ContactForm } from "@/components/LeadForm";
import { Container, SmartLink } from "@/components/ui";
import { contact } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "We will get back to you. Reach the Trackier team by phone, email or the contact form.",
};

const offices = [
  { title: "Registered Address, New Delhi, India", text: "B1/H3 Ground Floor Mathura Road Mohan Co-Operative Ind. Area Badarpur, New Delhi, Delhi - 110044" },
  { title: "Branch Address, Noida, India", text: "9th Floor, Add India Tower, Sector 125, Noida, Uttar Pradesh 201303" },
  { title: "USA Address", text: "8 THE GREEN STE 6848, DOVER, DELAWARE 19901, USA" },
];

export default function ContactPage() {
  return (
    <>
      <section className="bg-[#fff8e5]">
        <Container className="grid items-start gap-12 py-16 lg:grid-cols-2 lg:py-20">
          <div className="animate-fade-up">
            <span className="inline-block rounded-[3px] bg-white px-2 py-1 text-sm font-semibold text-ink ring-1 ring-mint">Contact Us</span>
            <h1 className="mt-5 text-4xl font-bold text-ink sm:text-[44px]">We will get back to you.</h1>
            <p className="mt-4 max-w-xl text-lg text-ink">
              We, at <span className="text-[#e5355d]">Trackier</span>, are eager to discuss your business needs and answer any
              questions you may have.
            </p>
            <p className="mt-6 text-lg text-ink">Enter your details and we’ll get back to you shortly.</p>
            <ul className="mt-6 space-y-3 text-xl font-semibold text-ink">
              <li>
                <span className="flex cursor-default items-center gap-3 text-ink/40">
                  <Phone className="size-5 fill-current" aria-hidden /> 08062180910
                </span>
              </li>
              <li>
                <span className="flex cursor-default items-center gap-3 text-ink/40">
                  <Mail className="size-5" aria-hidden /> Support@trackier.com
                </span>
              </li>
            </ul>
          </div>
          <div className="lg:pl-10">
            <ContactForm />
          </div>
        </Container>
      </section>

      <section className="py-12">
        <Container className="flex flex-col items-center">
          <h2 className="text-3xl font-bold text-ink">Join the Conversation</h2>
          <ul className="mt-5 flex gap-2">
            {contact.socials.map((s) => (
              <li key={s.label}>
                <SmartLink aria-label={s.label} className="grid size-10 place-items-center rounded-full bg-ink/20">
                  <SocialIcon name={s.label} className="size-5 text-white" />
                </SmartLink>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="px-3 pb-16 sm:px-[60px]">
        <div className="mx-auto max-w-[1320px] space-y-10 rounded-xl bg-ink px-8 py-12 sm:px-14">
          {offices.map((o) => (
            <div key={o.title} className="flex gap-4">
              <MapPin className="mt-1 size-8 shrink-0 fill-[#ff4d7d] text-ink" aria-hidden />
              <div>
                <h3 className="text-xl font-semibold text-white">{o.title}</h3>
                <p className="mt-1 max-w-md text-sm text-white/80">{o.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
