"use client";

import { BarChart3, Megaphone, Settings, ShieldCheck, WalletCards, type LucideIcon } from "lucide-react";
import { useState, type KeyboardEvent } from "react";
import { featureTabs } from "@/data/site";

const icons: Record<string, LucideIcon> = {
  campaigns: Megaphone,
  analytics: BarChart3,
  payouts: WalletCards,
  automation: Settings,
  fraud: ShieldCheck,
};

export function FeatureTabs() {
  const [active, setActive] = useState(0);
  const tab = featureTabs[active];

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const next = (active + (e.key === "ArrowRight" ? 1 : -1) + featureTabs.length) % featureTabs.length;
    setActive(next);
    document.getElementById(`tab-${featureTabs[next].id}`)?.focus();
  };

  return (
    <div className="mt-8">
      <div role="tablist" aria-label="Platform capabilities" onKeyDown={onKeyDown} className="-m-1 flex gap-2.5 overflow-x-auto p-1 pb-3">
        {featureTabs.map((t, i) => {
          const Icon = icons[t.id];
          const on = i === active;
          return (
            <button
              key={t.id}
              id={`tab-${t.id}`}
              role="tab"
              type="button"
              aria-selected={on}
              aria-controls={`panel-${t.id}`}
              tabIndex={on ? 0 : -1}
              onClick={() => setActive(i)}
              className={`flex min-w-[13rem] flex-1 items-center gap-5 rounded-[3px] bg-white px-7 py-6 text-left text-xl leading-6 ring-1 transition ${
                on ? "text-ink shadow-lg shadow-brand-900/10 ring-brand-500" : "text-ink/90 ring-ink/15 hover:ring-ink/40"
              }`}
            >
              <span className={`grid size-[50px] shrink-0 place-items-center rounded-[5px] ${on ? "bg-brand-500 text-white" : "bg-[#e6ebfb] text-heading"}`}>
                <Icon className="size-6" aria-hidden />
              </span>
              {t.label}
            </button>
          );
        })}
      </div>

      <div
        key={tab.id}
        id={`panel-${tab.id}`}
        role="tabpanel"
        aria-labelledby={`tab-${tab.id}`}
        className="animate-fade-up mt-10 grid items-center gap-10 lg:grid-cols-2"
      >
        <div>
          <p className="text-lg leading-[1.5] text-ink sm:text-xl sm:text-justify">{tab.text}</p>
          <ul className="mt-8 space-y-6">
            {tab.items.map((item) => (
              <li key={item.title} className="flex gap-5">
                <span className="mt-1 grid size-[50px] shrink-0 place-items-center rounded-[5px] bg-[#e6ebfb] text-heading">
                  <Icon name={tab.id} />
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-ink">{item.title}</h3>
                  <p className="mt-1 text-base leading-relaxed text-ink-soft">{item.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={tab.img} alt={tab.label} className="mx-auto h-auto w-full max-w-[560px]" />
      </div>
    </div>
  );
}

function Icon({ name }: { name: string }) {
  const I = icons[name];
  return <I className="size-5" aria-hidden />;
}
