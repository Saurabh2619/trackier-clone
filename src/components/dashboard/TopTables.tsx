"use client";

import Link from "next/link";
import { useState } from "react";
import { affiliates, campaigns, periodFactor, periodLabels, type Period } from "@/data/dashboard";
import { fmtInt, fmtMoney2 } from "./format";

const periods = Object.keys(periodLabels) as Period[];

function PeriodTabs({ value, onChange, label }: { value: Period; onChange: (p: Period) => void; label: string }) {
  return (
    <div role="tablist" aria-label={`${label} period`} className="flex gap-1 text-sm">
      {periods.map((p) => (
        <button
          key={p}
          role="tab"
          aria-selected={p === value}
          onClick={() => onChange(p)}
          className={`rounded px-2.5 py-1 font-semibold transition ${
            p === value ? "bg-brand-50 text-brand-700" : "text-ink/50 hover:text-ink"
          }`}
        >
          {periodLabels[p]}
        </button>
      ))}
    </div>
  );
}

function Card({
  title,
  href,
  period,
  setPeriod,
  children,
}: {
  title: string;
  href: string;
  period: Period;
  setPeriod: (p: Period) => void;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-xl bg-white p-5 shadow-sm ring-1 ring-ink/5">
      <div className="mb-3 flex items-center justify-between gap-2">
        <h2 className="text-lg font-bold text-ink">{title}</h2>
        <Link href={href} className="text-sm font-semibold text-brand-600 hover:underline">
          View all
        </Link>
      </div>
      <PeriodTabs value={period} onChange={setPeriod} label={title} />
      <div className="mt-3 overflow-x-auto">{children}</div>
    </section>
  );
}

const th = "px-3 py-2.5 font-semibold whitespace-nowrap";
const td = "px-3 py-2.5 whitespace-nowrap tabular-nums";

export function TopCampaigns() {
  const [period, setPeriod] = useState<Period>("today");
  const f = periodFactor[period];
  const rows = [...campaigns].sort((a, b) => b.revenue - a.revenue).slice(0, 4);
  return (
    <Card title="Top Campaigns" href="/dashboard/campaigns" period={period} setPeriod={setPeriod}>
      <table className="w-full text-sm">
        <thead className="bg-brand-50/60 text-left text-ink/60">
          <tr>
            <th className={th}>Campaign</th>
            <th className={th}>GEO</th>
            <th className={`${th} text-right`}>Clicks</th>
            <th className={`${th} text-right`}>Conv.</th>
            <th className={`${th} text-right`}>Payout</th>
            <th className={`${th} text-right`}>Earning</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((c) => (
            <tr key={c.id} className="border-t border-ink/5">
              <td className={`${td} font-semibold text-brand-700`}>{c.name}</td>
              <td className={td}>{c.geo}</td>
              <td className={`${td} text-right`}>{fmtInt(c.clicks * f)}</td>
              <td className={`${td} text-right`}>{fmtInt(c.conversions * f)}</td>
              <td className={`${td} text-right`}>{fmtMoney2(c.payout * f)}</td>
              <td className={`${td} text-right font-semibold text-ink`}>{fmtMoney2((c.revenue - c.payout) * f)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  );
}

export function TopAffiliates() {
  const [period, setPeriod] = useState<Period>("today");
  const f = periodFactor[period];
  const rows = affiliates
    .filter((a) => a.status === "Active")
    .sort((a, b) => b.payout - a.payout)
    .slice(0, 4);
  return (
    <Card title="Top Affiliates" href="/dashboard/affiliates" period={period} setPeriod={setPeriod}>
      <table className="w-full text-sm">
        <thead className="bg-brand-50/60 text-left text-ink/60">
          <tr>
            <th className={th}>Affiliate</th>
            <th className={`${th} text-right`}>Clicks</th>
            <th className={`${th} text-right`}>Conv.</th>
            <th className={`${th} text-right`}>EPC</th>
            <th className={`${th} text-right`}>Payout</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((a) => (
            <tr key={a.id} className="border-t border-ink/5">
              <td className={`${td} font-semibold text-brand-700`}>{a.name}</td>
              <td className={`${td} text-right`}>{fmtInt(a.clicks * f)}</td>
              <td className={`${td} text-right`}>{fmtInt(a.conversions * f)}</td>
              <td className={`${td} text-right`}>{fmtMoney2(a.payout / a.clicks)}</td>
              <td className={`${td} text-right font-semibold text-ink`}>{fmtMoney2(a.payout * f)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  );
}
