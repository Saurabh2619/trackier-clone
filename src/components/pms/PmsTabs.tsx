"use client";

import { useState } from "react";
import { pmsBlocks } from "@/data/site";

/** Vertical tab list on the left, dashboard screenshot on the right (trackier.com PMS page). */
export function PmsTabs() {
  const [active, setActive] = useState(0);
  const tab = pmsBlocks[active];
  return (
    <div className="mt-12 grid items-start gap-10 lg:grid-cols-2">
      <div role="tablist" aria-orientation="vertical" aria-label="Performance marketing capabilities" className="space-y-3">
        {pmsBlocks.map((b, i) => {
          const on = i === active;
          return (
            <div key={b.title}>
              <button
                role="tab"
                type="button"
                aria-selected={on}
                aria-controls="pms-panel"
                onClick={() => setActive(i)}
                className={`flex w-full flex-col items-start gap-1.5 rounded-md px-5 py-4 text-left text-lg font-semibold transition ${
                  on ? "bg-brand-500 text-white shadow-lg shadow-brand-500/30" : "bg-[#f2f2f2] text-ink hover:bg-[#e8e8e8]"
                }`}
              >
                <b.icon className="size-4" aria-hidden />
                {b.title}
              </button>
              {on && <p className="animate-fade-up px-5 pt-3 text-base leading-relaxed text-ink/80">{b.text}</p>}
            </div>
          );
        })}
      </div>
      <div id="pms-panel" role="tabpanel" key={active} className="animate-fade-up overflow-hidden rounded-md bg-ink p-2 pb-3 shadow-xl lg:sticky lg:top-28">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={tab.img} alt={`${tab.title} dashboard`} className="h-auto w-full rounded-sm bg-white" />
      </div>
    </div>
  );
}
