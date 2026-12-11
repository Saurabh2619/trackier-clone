import { Suspense } from "react";
import {
  BadgeCheck,
  Eye,
  Landmark,
  MousePointerClick,
  UserPlus,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { hourly, statTiles } from "@/data/dashboard";
import { Greeting } from "@/components/dashboard/UserName";
import { PageTitle } from "@/components/dashboard/PageTitle";
import { PerformanceChart } from "@/components/dashboard/PerformanceChart";
import { TopAffiliates, TopCampaigns } from "@/components/dashboard/TopTables";
import { cr, fmtInt, fmtMoney, fmtMoney2, fmtPct } from "@/components/dashboard/format";

const icons: Record<string, LucideIcon> = { Eye, MousePointerClick, Wallet, UserPlus, BadgeCheck, Landmark };
const tones: Record<string, string> = {
  brand: "bg-brand-600 text-white",
  mint: "bg-mint text-ink",
  amber: "bg-amber-400 text-ink",
  violet: "bg-violet-500 text-white",
  rose: "bg-rose-500 text-white",
  sky: "bg-sky-500 text-white",
};

export default function DashboardPage() {
  return (
    <>
      <PageTitle title="Dashboard" accent="Overview" />

      {/* Welcome banner */}
      <section className="relative mb-6 overflow-hidden rounded-xl bg-linear-to-r from-brand-700 to-brand-500 px-6 py-6 text-white sm:px-8">
        <p className="text-2xl font-bold">
          Hello{" "}
          <Suspense fallback="there">
            <Greeting />
          </Suspense>
          ,
        </p>
        <p className="mt-1 max-w-xl text-white/80">
          Your programs drove {fmtInt(statTiles[1].today)} clicks and {fmtMoney(statTiles[2].today)} in payouts
          today. Here&apos;s how everything is tracking.
        </p>
        <div aria-hidden className="absolute -top-10 -right-10 size-48 rounded-full bg-white/10" />
        <div aria-hidden className="absolute -right-4 -bottom-16 size-36 rounded-full bg-mint/30" />
      </section>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)]">
        {/* Stat tiles */}
        <section aria-label="Key numbers" className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {statTiles.map((s) => {
            const Icon = icons[s.icon];
            const fmt = "money" in s ? fmtMoney : fmtInt;
            return (
              <div key={s.key} className="rounded-xl bg-white p-4 shadow-sm ring-1 ring-ink/5">
                <div className="mb-3 flex items-center gap-3">
                  <span className={`grid size-10 place-items-center rounded-lg ${tones[s.tone]}`}>
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <h2 className="font-semibold text-ink">{s.label}</h2>
                </div>
                <dl className="grid grid-cols-3 gap-2 text-xs">
                  {(
                    [
                      ["Today", s.today],
                      ["Yesterday", s.yesterday],
                      ["MTD", s.mtd],
                    ] as const
                  ).map(([label, v], i) => (
                    <div key={label} className={i === 2 ? "text-right" : i === 1 ? "text-center" : ""}>
                      <dt className="text-ink/45">{label}</dt>
                      <dd className={`mt-0.5 font-bold tabular-nums ${i === 0 ? "text-base text-ink" : "text-sm text-ink-soft"}`}>
                        {fmt(v)}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            );
          })}
        </section>

        <PerformanceChart />
      </div>

      {/* Hourly */}
      <section className="mt-6 rounded-xl bg-white p-5 shadow-sm ring-1 ring-ink/5">
        <h2 className="mb-3 text-lg font-bold text-ink">Hourly Data</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-brand-50/60 text-ink/60">
              <tr>
                <th className="px-3 py-2.5 text-left font-semibold">Hour</th>
                <th className="px-3 py-2.5 text-right font-semibold">Clicks</th>
                <th className="px-3 py-2.5 text-right font-semibold">Conversions</th>
                <th className="px-3 py-2.5 text-right font-semibold">CR%</th>
                <th className="px-3 py-2.5 text-right font-semibold">ECPC</th>
                <th className="px-3 py-2.5 text-right font-semibold">Payout</th>
                <th className="px-3 py-2.5 text-right font-semibold">Earning</th>
              </tr>
            </thead>
            <tbody>
              {hourly.map((h) => (
                <tr key={h.hour} className="border-t border-ink/5 tabular-nums">
                  <td className="px-3 py-2.5 whitespace-nowrap text-ink-soft">{h.hour}</td>
                  <td className="px-3 py-2.5 text-right">{fmtInt(h.clicks)}</td>
                  <td className="px-3 py-2.5 text-right">{fmtInt(h.conversions)}</td>
                  <td className="px-3 py-2.5 text-right">{fmtPct(cr(h.conversions, h.clicks))}</td>
                  <td className="px-3 py-2.5 text-right">{fmtMoney2(h.revenue / h.clicks)}</td>
                  <td className="px-3 py-2.5 text-right">{fmtMoney2(h.payout)}</td>
                  <td className="px-3 py-2.5 text-right font-semibold text-ink">{fmtMoney2(h.revenue - h.payout)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-2">
        <TopCampaigns />
        <TopAffiliates />
      </div>
    </>
  );
}
