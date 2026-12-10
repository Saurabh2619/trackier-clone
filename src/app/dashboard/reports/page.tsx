import type { Metadata } from "next";
import { monthlyReport } from "@/data/dashboard";
import { PageTitle } from "@/components/dashboard/PageTitle";
import { SummaryTiles } from "@/components/dashboard/SummaryTiles";
import { PerformanceChart } from "@/components/dashboard/PerformanceChart";
import { cr, fmtInt, fmtMoney, fmtPct } from "@/components/dashboard/format";

export const metadata: Metadata = { title: "Reports" };

export default function ReportsPage() {
  const total = monthlyReport.reduce(
    (t, m) => ({
      clicks: t.clicks + m.clicks,
      conversions: t.conversions + m.conversions,
      payout: t.payout + m.payout,
      revenue: t.revenue + m.revenue,
    }),
    { clicks: 0, conversions: 0, payout: 0, revenue: 0 },
  );
  const [prev, curr] = monthlyReport.slice(-3, -1);
  const growth = ((curr.revenue - prev.revenue) / prev.revenue) * 100;

  return (
    <>
      <PageTitle title="Reports" text="Monthly performance across all campaigns and affiliates." />
      <SummaryTiles
        items={[
          { label: "Revenue (6 months)", value: fmtMoney(total.revenue) },
          { label: "Payout (6 months)", value: fmtMoney(total.payout) },
          { label: "Conversion rate", value: fmtPct(cr(total.conversions, total.clicks)) },
          { label: "Revenue growth", value: `+${growth.toFixed(1)}%`, note: "Nov vs Oct 2026" },
        ]}
      />

      <PerformanceChart />

      <section className="mt-6 rounded-xl bg-white p-5 shadow-sm ring-1 ring-ink/5">
        <h2 className="mb-3 text-lg font-bold text-ink">Monthly summary</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm tabular-nums">
            <thead className="bg-brand-50/60 text-ink/60">
              <tr>
                <th className="px-3 py-2.5 text-left font-semibold">Month</th>
                <th className="px-3 py-2.5 text-right font-semibold">Clicks</th>
                <th className="px-3 py-2.5 text-right font-semibold">Conversions</th>
                <th className="px-3 py-2.5 text-right font-semibold">CR%</th>
                <th className="px-3 py-2.5 text-right font-semibold">Payout</th>
                <th className="px-3 py-2.5 text-right font-semibold">Revenue</th>
                <th className="px-3 py-2.5 text-right font-semibold">Earning</th>
              </tr>
            </thead>
            <tbody>
              {monthlyReport.map((m) => (
                <tr key={m.month} className="border-t border-ink/5">
                  <td className="px-3 py-2.5 whitespace-nowrap text-ink-soft">{m.month}</td>
                  <td className="px-3 py-2.5 text-right">{fmtInt(m.clicks)}</td>
                  <td className="px-3 py-2.5 text-right">{fmtInt(m.conversions)}</td>
                  <td className="px-3 py-2.5 text-right">{fmtPct(cr(m.conversions, m.clicks))}</td>
                  <td className="px-3 py-2.5 text-right">{fmtMoney(m.payout)}</td>
                  <td className="px-3 py-2.5 text-right">{fmtMoney(m.revenue)}</td>
                  <td className="px-3 py-2.5 text-right font-semibold text-ink">{fmtMoney(m.revenue - m.payout)}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="border-t-2 border-ink/15 font-bold text-ink">
                <td className="px-3 py-2.5">Total</td>
                <td className="px-3 py-2.5 text-right">{fmtInt(total.clicks)}</td>
                <td className="px-3 py-2.5 text-right">{fmtInt(total.conversions)}</td>
                <td className="px-3 py-2.5 text-right">{fmtPct(cr(total.conversions, total.clicks))}</td>
                <td className="px-3 py-2.5 text-right">{fmtMoney(total.payout)}</td>
                <td className="px-3 py-2.5 text-right">{fmtMoney(total.revenue)}</td>
                <td className="px-3 py-2.5 text-right">{fmtMoney(total.revenue - total.payout)}</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </section>
    </>
  );
}
