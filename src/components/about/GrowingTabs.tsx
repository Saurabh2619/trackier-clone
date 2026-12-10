"use client";

import { useState } from "react";
import { growingTabs } from "@/data/site";

export function GrowingTabs() {
  const [active, setActive] = useState(0);
  const tab = growingTabs[active];
  return (
    <div className="mt-8">
      <div role="tablist" aria-label="Growing better together" className="flex flex-wrap justify-center gap-3">
        {growingTabs.map((t, i) => (
          <button
            key={t.title}
            role="tab"
            type="button"
            aria-selected={i === active}
            aria-controls="growing-panel"
            onClick={() => setActive(i)}
            className={`rounded-md px-5 py-2.5 text-base font-medium transition ${
              i === active ? "bg-[#4d4c6d] text-white" : "bg-[#f3f7ff] text-ink hover:bg-[#e3ebff]"
            }`}
          >
            {t.title}
          </button>
        ))}
      </div>
      <div id="growing-panel" role="tabpanel" key={active} className="animate-fade-up mt-6 rounded-md bg-[#f3f7ff] px-8 py-10 sm:px-12">
        <h3 className="text-xl text-ink">{tab.title}</h3>
        <p className="mt-5 text-lg leading-relaxed text-ink/80 sm:text-[22px]">{tab.text}</p>
      </div>
    </div>
  );
}
