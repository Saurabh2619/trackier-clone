"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/**
 * Thin top loading bar for page changes (no library).
 * Starts when an internal link is clicked, finishes when the pathname changes.
 * It only appears if the page takes longer than SHOW_AFTER ms, so instant (prefetched) pages don't flicker.
 */
const SHOW_AFTER = 120;

export function NavProgress() {
  const pathname = usePathname();
  const bar = useRef<HTMLDivElement>(null);
  const state = useRef({ active: false, visible: false, value: 0, timers: [] as number[] });
  const finishRef = useRef<() => void>(() => {});

  useEffect(() => {
    const s = state.current;
    const el = bar.current;
    if (!el) return;

    const clear = () => {
      s.timers.forEach((t) => (window.clearTimeout(t), window.clearInterval(t)));
      s.timers = [];
    };
    const paint = (value: number, opacity: number, animate = true) => {
      el.style.transition = animate ? "transform 200ms ease-out, opacity 300ms ease" : "none";
      el.style.transform = `scaleX(${value / 100})`;
      el.style.opacity = String(opacity);
    };

    const start = () => {
      if (s.active) return;
      clear();
      s.active = true;
      s.timers.push(
        window.setTimeout(() => {
          s.visible = true;
          s.value = 8;
          paint(0, 1, false);
          requestAnimationFrame(() => paint(s.value, 1));
          // Creep towards 90% while waiting, slowing down as it gets closer.
          s.timers.push(
            window.setInterval(() => {
              s.value += (90 - s.value) * 0.12;
              paint(s.value, 1);
            }, 250),
          );
        }, SHOW_AFTER),
      );
      // Safety net: never leave the bar hanging (e.g. a link that doesn't change the path).
      s.timers.push(window.setTimeout(() => finish(), 10000));
    };

    const finish = () => {
      if (!s.active) return;
      clear();
      s.active = false;
      if (!s.visible) return;
      s.visible = false;
      paint(100, 1);
      s.timers.push(window.setTimeout(() => paint(100, 0), 200));
      s.timers.push(window.setTimeout(() => paint(0, 0, false), 520));
    };

    const onClick = (e: MouseEvent) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a");
      if (!a || !a.href || a.target === "_blank" || a.hasAttribute("download")) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin) return;
      if (url.pathname === location.pathname) return; // same page or #hash jump
      start();
    };

    document.addEventListener("click", onClick);
    finishRef.current = finish;
    return () => {
      document.removeEventListener("click", onClick);
      clear();
    };
  }, []);

  useEffect(() => {
    finishRef.current();
  }, [pathname]);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-x-0 top-0 z-[200] h-[3px]">
      <div
        ref={bar}
        className="h-full w-full origin-left bg-gradient-to-r from-mint via-[#2fc7c0] to-brand-500 opacity-0 shadow-[0_0_10px_rgb(39_219_148/0.7)]"
        style={{ transform: "scaleX(0)" }}
      />
    </div>
  );
}
