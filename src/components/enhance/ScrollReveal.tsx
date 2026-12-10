"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Fades content in as it scrolls into view, site-wide, without wrapping every section by hand.
 *
 * - Targets the content inside each top-level <section> of <main> (backgrounds stay put, content rises in).
 * - Cards in a grid or list get a small stagger.
 * - Only content below the fold is hidden, and only after JavaScript runs, so nothing flashes,
 *   search engines and no-JS visitors see everything, and "reduce motion" users get no animation.
 */
const STAGGER_MS = 80;

export function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          io.unobserve(el);
          el.classList.add("is-visible");
          // Drop the transform once done so nothing (sticky, fixed children) is affected later.
          const tidy = () => {
            el.classList.remove("reveal", "is-visible");
            el.style.removeProperty("--reveal-delay");
          };
          window.setTimeout(tidy, 800 + (parseInt(el.style.getPropertyValue("--reveal-delay")) || 0));
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );

    const below = (el: Element) => el.getBoundingClientRect().top > window.innerHeight * 0.92;
    const mark = (el: HTMLElement, delay = 0) => {
      if (el.dataset.revealed || !below(el)) return;
      el.dataset.revealed = "1";
      if (delay) el.style.setProperty("--reveal-delay", `${delay}ms`);
      el.classList.add("reveal");
      io.observe(el);
    };

    // Let the new page paint first.
    const raf = requestAnimationFrame(() => {
      const main = document.getElementById("main");
      if (!main) return;
      const sections = [...main.querySelectorAll("section")].filter((s) => !s.parentElement?.closest("section"));
      for (const section of sections) {
        const lists = [...section.querySelectorAll<HTMLElement>("ul.grid, div.grid, ol.grid")]
          .filter((g) => g.children.length >= 3 && g.children.length <= 12)
          // Outer grids only: a card's own inner grid moves with the card.
          .filter((g, _, all) => !all.some((o) => o !== g && o.contains(g)));
        if (lists.length) {
          // Reveal headings/text normally, then stagger the cards.
          for (const child of section.children) {
            if (!lists.some((g) => child.contains(g))) mark(child as HTMLElement);
          }
          for (const g of lists) {
            for (const child of g.parentElement?.children ?? []) {
              if (child !== g && !lists.some((x) => child.contains(x))) mark(child as HTMLElement);
            }
            [...g.children].forEach((card, i) => mark(card as HTMLElement, (i % 4) * STAGGER_MS));
          }
        } else {
          for (const child of section.children) mark(child as HTMLElement);
        }
      }
    });

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, [pathname]);

  return null;
}
