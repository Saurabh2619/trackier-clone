import type { Metadata } from "next";
import { affiliates } from "@/data/dashboard";
import { PageTitle } from "@/components/dashboard/PageTitle";
import { SummaryTiles } from "@/components/dashboard/SummaryTiles";
import { AffiliateTable } from "@/components/dashboard/Tables";
import { fmtInt } from "@/components/dashboard/format";

export const metadata: Metadata = { title: "Affiliates" };

export default function AffiliatesPage() {
  const flagged = affiliates.filter((a) => a.fraudRate > 5).length;
  return (
    <>
      <PageTitle title="Affiliates" text="Partners promoting your campaigns, their results and fraud checks." />
      <SummaryTiles
        items={[
          { label: "Active affiliates", value: String(affiliates.filter((a) => a.status === "Active").length) },
          { label: "Pending approval", value: String(affiliates.filter((a) => a.status === "Pending").length) },
          { label: "Clicks", value: fmtInt(affiliates.reduce((t, a) => t + a.clicks, 0)) },
          {
            label: "Flagged for fraud",
            value: String(flagged),
            note: "Fraud rate above 5%",
          },
        ]}
      />
      <AffiliateTable />
    </>
  );
}
