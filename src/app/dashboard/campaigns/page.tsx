import type { Metadata } from "next";
import { campaigns } from "@/data/dashboard";
import { PageTitle } from "@/components/dashboard/PageTitle";
import { SummaryTiles } from "@/components/dashboard/SummaryTiles";
import { CampaignTable } from "@/components/dashboard/Tables";
import { cr, fmtInt, fmtMoney, fmtPct } from "@/components/dashboard/format";

export const metadata: Metadata = { title: "Campaigns" };

export default function CampaignsPage() {
  const sum = (f: (c: (typeof campaigns)[number]) => number) => campaigns.reduce((t, c) => t + f(c), 0);
  const clicks = sum((c) => c.clicks);
  const conversions = sum((c) => c.conversions);
  return (
    <>
      <PageTitle title="Campaigns" text="Every offer you run with partners, with lifetime performance." />
      <SummaryTiles
        items={[
          { label: "Active campaigns", value: String(campaigns.filter((c) => c.status === "Active").length), note: `${campaigns.length} in total` },
          { label: "Clicks", value: fmtInt(clicks) },
          { label: "Conversions", value: fmtInt(conversions), note: `${fmtPct(cr(conversions, clicks))} conversion rate` },
          { label: "Earning", value: fmtMoney(sum((c) => c.revenue - c.payout)), note: "Revenue minus payout" },
        ]}
      />
      <CampaignTable />
    </>
  );
}
