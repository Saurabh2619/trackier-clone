"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";
import { pmsSlides } from "@/data/site";

/** Blue full-width carousel of solution illustrations. */
export function SlideCarousel() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const s = pmsSlides[i];
  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setI((v) => (v + 1) % pmsSlides.length), 7000);
    return () => clearInterval(id);
  }, [paused]);
  const go = (d: number) => setI((v) => (v + d + pmsSlides.length) % pmsSlides.length);

  return (
    <section className="bg-brand-500 py-14 text-white" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} aria-roledescription="carousel">
      <div className="mx-auto flex max-w-6xl items-center gap-4 px-4">
        <button type="button" onClick={() => go(-1)} aria-label="Previous slide" className="grid size-10 shrink-0 place-items-center rounded-full hover:bg-white/15">
          <ChevronLeft className="size-7" />
        </button>
        <div key={i} className="animate-fade-up flex flex-1 flex-col items-center text-center" aria-live="polite">
          <div className="rounded-md bg-white/5 p-4 ring-1 ring-white/40">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={s.img} alt="" className="h-56 w-auto sm:h-72" />
          </div>
          <h3 className="mt-6 text-xl font-medium">{s.title}</h3>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-white/90">{s.text}</p>
        </div>
        <button type="button" onClick={() => go(1)} aria-label="Next slide" className="grid size-10 shrink-0 place-items-center rounded-full hover:bg-white/15">
          <ChevronRight className="size-7" />
        </button>
      </div>
      <div className="mt-6 flex justify-center gap-2">
        {pmsSlides.map((x, k) => (
          <button key={x.title} type="button" onClick={() => setI(k)} aria-label={`Show slide ${k + 1}`} aria-current={k === i} className={`h-2 rounded-full transition-all ${k === i ? "w-6 bg-white" : "w-2 bg-white/50"}`} />
        ))}
      </div>
    </section>
  );
}
