"use client";

import { BarChart3, Megaphone, Minus, Plus, Settings, ShieldCheck, WalletCards, type LucideIcon } from "lucide-react";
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
    <>
      <FeatureAccordion />
      <div className="mt-8 hidden lg:block">
        <div
          role="tablist"
          aria-label="Platform capabilities"
          onKeyDown={onKeyDown}
          className="-m-1 flex gap-2.5 overflow-x-auto p-1 pb-3"
        >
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
                  on
                    ? "text-ink shadow-lg shadow-brand-900/10 ring-brand-500"
                    : "text-ink/90 ring-ink/15 hover:ring-ink/40"
                }`}
              >
                <span
                  className={`grid size-[50px] shrink-0 place-items-center rounded-[5px] ${on ? "bg-brand-500 text-white" : "bg-[#e6ebfb] text-heading"}`}
                >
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
    </>
  );
}

/** Phones and tablets: the same content as an accordion, as trackier.com does below the desktop breakpoint. */
function FeatureAccordion() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className="mt-6 space-y-3 lg:hidden">
      {featureTabs.map((t, i) => {
        const on = open === i;
        return (
          <div key={t.id} className={`rounded-[4px] transition-colors ${on ? "bg-[#eef3fd]" : "bg-[#f1f5fe]"}`}>
            <h3>
              <button
                type="button"
                id={`acc-${t.id}`}
                aria-expanded={on}
                aria-controls={`acc-panel-${t.id}`}
                onClick={() => setOpen(on ? null : i)}
                className="flex w-full items-center justify-between gap-4 px-3.5 py-3.5 text-left text-[17px] font-semibold text-ink"
              >
                {t.label}
                {on ? (
                  <Minus className="size-5 shrink-0 text-brand-500" aria-hidden />
                ) : (
                  <Plus className="size-5 shrink-0 text-brand-500" aria-hidden />
                )}
              </button>
            </h3>
            <div
              id={`acc-panel-${t.id}`}
              role="region"
              aria-labelledby={`acc-${t.id}`}
              className={`grid transition-[grid-template-rows] duration-300 ease-out ${on ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
            >
              <div className="overflow-hidden" inert={!on}>
                <div className="px-3.5 pb-5">
                  <p className="text-[15px] leading-[1.6] text-ink">{t.text}</p>
                  <ul className="mt-4 space-y-3.5">
                    {t.items.map((item) => (
                      <li key={item.title} className="flex gap-3">
                        <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-[5px] bg-[#ff507e] text-white">
                          <Icon name={t.id} small />
                        </span>
                        <div>
                          <p className="text-[15px] font-semibold text-ink">{item.title}</p>
                          <p className="mt-0.5 text-sm leading-relaxed text-ink-soft">{item.text}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function Icon({ name, small }: { name: string; small?: boolean }) {
  const I = icons[name];
  return <I className={small ? "size-4" : "size-5"} aria-hidden />;
}
