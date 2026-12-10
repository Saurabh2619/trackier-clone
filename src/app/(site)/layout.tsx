import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { BackToTop } from "@/components/enhance/BackToTop";
import { CommandPalette } from "@/components/enhance/CommandPalette";
import { ScrollReveal } from "@/components/enhance/ScrollReveal";
import { searchIndex } from "@/data/search";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:shadow"
      >
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1} className="flex-1 outline-none">
        {children}
      </main>
      <Footer />
      <BackToTop />
      <CommandPalette items={searchIndex} />
      <ScrollReveal />
    </>
  );
}
