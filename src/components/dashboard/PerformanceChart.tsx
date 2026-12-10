"use client";

import { useState } from "react";
import { BarChart3, Table2 } from "lucide-react";
import { dailyReport } from "@/data/dashboard";
import { fmtCompact, fmtInt, fmtMoney } from "./format";

const metrics = [
  { key: "click", label: "Clicks", fmt: fmtInt },
  { key: "impression", label: "Impressions", fmt: fmtInt },
  { key: "payout", label: "Payout", fmt: fmtMoney },
] as const;

type MetricKey = (typeof metrics)[number]["key"];

/** Round the axis top up to a "nice" number (1, 2, 2.5, 5 × 10^n). */
function niceMax(v: number) {
  const pow = 10 ** Math.floor(Math.log10(v));
  const step = [1, 2, 2.5, 5, 10].find((s) => s * pow >= v) ?? 10;
  return step * pow;
}

export function PerformanceChart() {
  const [metricKey, setMetricKey] = useState<MetricKey>("click");
  const [asTable, setAsTable] = useState(false);
  const [hover, setHover] = useState<number | null>(null);
  const metric = metrics.find((m) => m.key === metricKey)!;

  const values = dailyReport.map((d) => d[metricKey]);
  const max = niceMax(Math.max(...values));
  const ticks = [1, 0.75, 0.5, 0.25, 0].map((t) => t * max);
  const axisFmt = metricKey === "payout" ? (n: number) => `$${fmtCompact(n)}` : fmtCompact;

  return (
    <section className="rounded-xl bg-white p-5 shadow-sm ring-1 ring-ink/5">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-ink">Performance Report</h2>
          <p className="text-sm text-ink/50">Last 14 days · {metric.label}</p>
        </div>
        <div className="flex items-center gap-2">
          <div role="tablist" aria-label="Metric" className="flex rounded-md bg-[#eef2fa] p-1">
            {metrics.map((m) => (
              <button
                key={m.key}
                role="tab"
                aria-selected={m.key === metricKey}
                onClick={() => setMetricKey(m.key)}
                className={`rounded px-3 py-1.5 text-sm font-semibold transition ${
                  m.key === metricKey ? "bg-white text-ink shadow-sm" : "text-ink/55 hover:text-ink"
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setAsTable((t) => !t)}
            aria-label={asTable ? "Show chart" : "Show as table"}
            title={asTable ? "Show chart" : "Show as table"}
            className="grid size-9 place-items-center rounded-md text-ink/60 ring-1 ring-ink/10 hover:text-ink"
          >
            {asTable ? <BarChart3 className="size-4.5" /> : <Table2 className="size-4.5" />}
          </button>
        </div>
      </div>

      {asTable ? (
        <div className="max-h-72 overflow-auto">
          <table className="w-full text-sm">
            <thead className="sticky top-0 bg-white text-left text-ink/50">
              <tr>
                <th className="py-2 font-semibold">Day</th>
                <th className="py-2 text-right font-semibold">{metric.label}</th>
              </tr>
            </thead>
            <tbody>
              {dailyReport.map((d) => (
                <tr key={d.day} className="border-t border-ink/5">
                  <td className="py-2 text-ink-soft">{d.day}</td>
                  <td className="py-2 text-right font-semibold text-ink tabular-nums">{metric.fmt(d[metricKey])}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="flex gap-3">
          {/* Y axis */}
          <div className="flex h-60 flex-col justify-between pb-6 text-right text-xs text-ink/45 tabular-nums">
            {ticks.map((t) => (
              <span key={t} className="-translate-y-1/2 first:translate-y-0 last:translate-y-0">
                {axisFmt(t)}
              </span>
            ))}
          </div>
          <div className="relative flex-1">
            {/* Grid */}
            <div className="pointer-events-none absolute inset-x-0 top-0 bottom-6 flex flex-col justify-between">
              {ticks.map((t) => (
                <div key={t} className={`border-t ${t === 0 ? "border-ink/20" : "border-dashed border-ink/8"}`} />
              ))}
            </div>
            {/* Bars */}
            <div className="relative flex h-60 items-end gap-0.5 pb-6" onMouseLeave={() => setHover(null)}>
              {dailyReport.map((d, i) => {
                const v = d[metricKey];
                const active = hover === i;
                return (
                  <button
                    key={d.day}
                    type="button"
                    aria-label={`${d.day}: ${metric.fmt(v)} ${metric.label.toLowerCase()}`}
                    onMouseEnter={() => setHover(i)}
                    onFocus={() => setHover(i)}
                    onBlur={() => setHover(null)}
                    className="group relative flex h-full flex-1 items-end justify-center outline-none"
                  >
                    <span
                      className={`w-full max-w-7 rounded-t-[4px] transition-colors ${
                        active ? "bg-brand-700" : "bg-brand-500"
                      } group-focus-visible:ring-2 group-focus-visible:ring-brand-300`}
                      style={{ height: `${(v / max) * 100}%` }}
                    />
                    <span
                      className={`absolute -bottom-6 text-[11px] whitespace-nowrap text-ink/45 ${
                        i % 2 === 1 ? "max-sm:hidden" : ""
                      }`}
                    >
                      {d.day}
                    </span>
                    {active && (
                      <span
                        className="pointer-events-none absolute z-10 -translate-y-2 rounded-md bg-ink px-2.5 py-1.5 text-left text-xs whitespace-nowrap text-white shadow-lg"
                        style={{ bottom: `${(v / max) * 100}%` }}
                      >
                        <span className="block text-white/60">{d.day}</span>
                        <span className="font-semibold tabular-nums">
                          {metric.fmt(v)} {metric.label.toLowerCase()}
                        </span>
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
