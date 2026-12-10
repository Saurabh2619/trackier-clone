"use client";

import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";

/** Round button that appears after scrolling down a screen and a half. */
export function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 1.5);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      type="button"
      aria-label="Back to top"
      tabIndex={show ? 0 : -1}
      aria-hidden={!show}
      onClick={() => {
        window.scrollTo({ top: 0 });
        document.getElementById("main")?.focus({ preventScroll: true });
      }}
      className={`fixed right-5 bottom-5 z-40 grid size-12 place-items-center rounded-full bg-navy-btn text-white shadow-lg shadow-ink/25 ring-2 ring-white transition duration-300 hover:-translate-y-0.5 hover:bg-brand-500 ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <ArrowUp className="size-5" aria-hidden />
    </button>
  );
}
