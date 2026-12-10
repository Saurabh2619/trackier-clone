"use client";

import { affiliates, campaigns, type Affiliate, type Campaign } from "@/data/dashboard";
import { FilterTable, type Column } from "./FilterTable";
import { StatusPill } from "./StatusPill";
import { cr, fmtInt, fmtMoney, fmtPct } from "./format";

const campaignCols: Column<Campaign>[] = [
  { key: "id", label: "ID", sort: (c) => c.id, render: (c) => <span className="text-ink/50">#{c.id}</span> },
  {
    key: "name",
    label: "Campaign",
    sort: (c) => c.name,
    render: (c) => (
      <span>
        <span className="block font-semibold text-ink">{c.name}</span>
        <span className="text-xs text-ink/50">{c.advertiser}</span>
      </span>
    ),
  },
  { key: "geo", label: "GEO", csv: (c) => c.geo, render: (c) => c.geo },
  { key: "model", label: "Model", csv: (c) => c.model, render: (c) => c.model },
  { key: "status", label: "Status", csv: (c) => c.status, render: (c) => <StatusPill status={c.status} /> },
  { key: "clicks", label: "Clicks", align: "right", sort: (c) => c.clicks, render: (c) => fmtInt(c.clicks) },
  { key: "conv", label: "Conversions", align: "right", sort: (c) => c.conversions, render: (c) => fmtInt(c.conversions) },
  {
    key: "cr",
    label: "CR%",
    align: "right",
    sort: (c) => cr(c.conversions, c.clicks),
    csv: (c) => Number(cr(c.conversions, c.clicks).toFixed(2)),
    render: (c) => fmtPct(cr(c.conversions, c.clicks)),
  },
  { key: "payout", label: "Payout", align: "right", sort: (c) => c.payout, render: (c) => fmtMoney(c.payout) },
  {
    key: "profit",
    label: "Earning",
    align: "right",
    sort: (c) => c.revenue - c.payout,
    csv: (c) => Number((c.revenue - c.payout).toFixed(2)),
    render: (c) => <span className="font-semibold text-ink">{fmtMoney(c.revenue - c.payout)}</span>,
  },
];

export function CampaignTable() {
  return (
    <FilterTable
      rows={campaigns}
      columns={campaignCols}
      searchOf={(c) => `${c.name} ${c.advertiser} ${c.geo} ${c.id}`}
      statuses={["Active", "Paused", "Pending"]}
      rowKey={(c) => c.id}
      noun="campaigns"
    />
  );
}

const affiliateCols: Column<Affiliate>[] = [
  { key: "id", label: "ID", sort: (a) => a.id, render: (a) => <span className="text-ink/50">#{a.id}</span> },
  { key: "name", label: "Affiliate", sort: (a) => a.name, render: (a) => <span className="font-semibold text-ink">{a.name}</span> },
  { key: "manager", label: "Manager", sort: (a) => a.manager, render: (a) => a.manager },
  { key: "country", label: "Country", csv: (a) => a.country, render: (a) => a.country },
  { key: "status", label: "Status", csv: (a) => a.status, render: (a) => <StatusPill status={a.status} /> },
  { key: "clicks", label: "Clicks", align: "right", sort: (a) => a.clicks, render: (a) => fmtInt(a.clicks) },
  { key: "conv", label: "Conversions", align: "right", sort: (a) => a.conversions, render: (a) => fmtInt(a.conversions) },
  {
    key: "fraud",
    label: "Fraud rate",
    align: "right",
    sort: (a) => a.fraudRate,
    render: (a) => (
      <span className={a.fraudRate > 5 ? "font-semibold text-red-700" : ""}>
        {a.fraudRate.toFixed(1)}%{a.fraudRate > 5 && " ⚠"}
      </span>
    ),
  },
  {
    key: "payout",
    label: "Payout",
    align: "right",
    sort: (a) => a.payout,
    render: (a) => <span className="font-semibold text-ink">{fmtMoney(a.payout)}</span>,
  },
];

export function AffiliateTable() {
  return (
    <FilterTable
      rows={affiliates}
      columns={affiliateCols}
      searchOf={(a) => `${a.name} ${a.manager} ${a.country} ${a.id}`}
      statuses={["Active", "Pending", "Blocked"]}
      rowKey={(a) => a.id}
      noun="affiliates"
    />
  );
}
