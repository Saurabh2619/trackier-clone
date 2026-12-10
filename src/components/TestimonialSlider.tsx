"use client";

import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { useEffect, useState } from "react";
import type { Testimonial } from "@/data/site";

/** One testimonial card at a time, auto-advancing, like the slider on trackier.com product pages. */
export function TestimonialSlider({ items }: { items: Testimonial[] }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const t = items[i];

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setI((v) => (v + 1) % items.length), 6000);
    return () => clearInterval(id);
  }, [paused, items.length]);

  const go = (d: number) => setI((v) => (v + d + items.length) % items.length);

  return (
    <div className="relative mx-auto max-w-4xl" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <figure key={i} className="animate-fade-up flex gap-6 rounded-md bg-white px-6 py-7 ring-1 ring-ink/10 sm:px-12" aria-live="polite">
        <span className="grid size-16 shrink-0 place-items-center overflow-hidden rounded-lg bg-heading">
          {t.avatar ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={`/assets/people/${t.avatar}.svg`} alt="" className="size-16" />
          ) : (
            <span className="text-lg font-bold text-white">{t.name.split(" ").map((p) => p[0]).join("")}</span>
          )}
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <figcaption>
              <p className="font-bold text-ink">{t.name}</p>
              <p className="text-sm text-ink-soft">{t.title}</p>
            </figcaption>
            <span className="flex gap-0.5" aria-label="5 out of 5 stars">
              {Array.from({ length: 5 }).map((_, k) => (
                <Star key={k} className="size-4 fill-[#ffc400] text-[#ffc400]" aria-hidden />
              ))}
            </span>
          </div>
          <blockquote className="mt-3 text-base leading-relaxed text-ink/85">&ldquo;{t.quote}&rdquo;</blockquote>
        </div>
      </figure>
      <div className="mt-5 flex items-center justify-center gap-3">
        <button type="button" onClick={() => go(-1)} aria-label="Previous testimonial" className="grid size-9 place-items-center rounded-full bg-white ring-1 ring-ink/15 hover:bg-ink hover:text-white">
          <ChevronLeft className="size-4" />
        </button>
        <span className="text-sm text-ink-soft">
          {i + 1} / {items.length}
        </span>
        <button type="button" onClick={() => go(1)} aria-label="Next testimonial" className="grid size-9 place-items-center rounded-full bg-white ring-1 ring-ink/15 hover:bg-ink hover:text-white">
          <ChevronRight className="size-4" />
        </button>
      </div>
    </div>
  );
}
