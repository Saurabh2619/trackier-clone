import { ButtonLink, Container } from "@/components/ui";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="main" className="flex-1">
        <section className="bg-hero">
          <Container className="flex flex-col items-center gap-6 py-32 text-center">
            <p className="text-7xl font-extrabold text-brand-600">404</p>
            <h1 className="text-3xl font-bold text-ink">
              This page took a wrong redirect
            </h1>
            <p className="max-w-md text-ink-soft">
              The page you&apos;re looking for doesn&apos;t exist or has moved.
            </p>
            <div className="flex gap-3">
              <ButtonLink href="/">Go home</ButtonLink>
              <ButtonLink href="/contact-us" variant="secondary">
                Contact us
              </ButtonLink>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
