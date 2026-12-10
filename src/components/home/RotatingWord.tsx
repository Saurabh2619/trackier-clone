"use client";

import { useEffect, useState } from "react";

/** Same words, colours and 3s rhythm as the hero headline on trackier.com. */
const words = [
  { text: "Brands", color: "#FF507E" },
  { text: "Ad Networks", color: "#356AFF" },
  { text: "Ad Agencies", color: "#27DB94" },
];

export function RotatingWord() {
  const [i, setI] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let swap: ReturnType<typeof setTimeout>;
    const id = setInterval(() => {
      setVisible(false);
      swap = setTimeout(() => {
        setI((v) => (v + 1) % words.length);
        setVisible(true);
      }, 500);
    }, 3000);
    return () => {
      clearInterval(id);
      clearTimeout(swap);
    };
  }, []);

  const w = words[i];
  return (
    <span
      className="inline-block transition-all duration-500 ease-out"
      style={{ color: w.color, opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(-20px)" }}
    >
      {w.text}
    </span>
  );
}
