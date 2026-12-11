"use client";
/* eslint-disable @next/next/no-img-element -- static assets copied from trackier.com */

import { useEffect, useRef, useState } from "react";

/**
 * Dashboard + fox. The entrance (dashboard rises, fox hops in) waits until the
 * picture is actually on screen, so on phones, where it sits below the fold,
 * the animation is not over before anyone sees it.
 */
export function HeroVisual() {
  const ref = useRef<HTMLDivElement>(null);
  const [play, setPlay] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- one-off fallback for very old browsers
      setPlay(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setPlay(true);
          io.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} data-play={play || undefined} className="hero-visual relative">
      {/* The fox is a separate cut-out so it can hop in and land on the dashboard. */}
      <img
        src="/assets/home/hero-dashboard.webp"
        alt="Dashboard Overview - Partner Marketing Platform"
        width={1657}
        height={1134}
        fetchPriority="high"
        className="hero-dash h-auto w-full"
      />
      <div className="hero-fox-idle pointer-events-none absolute left-0 top-0 z-10 w-[31.38%]">
        <img src="/assets/home/hero-fox.webp" alt="" width={520} height={441} className="hero-fox h-auto w-full" />
      </div>
      <noscript>
        <style>{`.hero-dash,.hero-fox{opacity:1!important}`}</style>
      </noscript>
    </div>
  );
}
