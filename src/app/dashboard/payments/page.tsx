import type { Metadata } from "next";
import { payments } from "@/data/dashboard";
import { PageTitle } from "@/components/dashboard/PageTitle";
import { SummaryTiles } from "@/components/dashboard/SummaryTiles";
import { StatusPill } from "@/components/dashboard/StatusPill";
import { fmtMoney } from "@/components/dashboard/format";

export const metadata: Metadata = { title: "Payments" };

export default function PaymentsPage() {
  const total = (status: string) => payments.filter((p) => p.status === status).reduce((t, p) => t + p.amount, 0);
  return (
    <>
      <PageTitle title="Payments" text="Affiliate invoices and payout status." />
      <SummaryTiles
        items={[
          { label: "Paid (last month)", value: fmtMoney(total("Paid")) },
          { label: "Processing", value: fmtMoney(total("Processing")) },
          { label: "Due next", value: fmtMoney(total("Due")), note: "On 15 Dec 2026" },
          { label: "Invoices", value: String(payments.length) },
        ]}
      />
      <section className="rounded-xl bg-white p-5 shadow-sm ring-1 ring-ink/5">
        <h2 className="mb-3 text-lg font-bold text-ink">Invoices</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm tabular-nums">
            <thead className="bg-brand-50/60 text-left text-ink/60">
              <tr>
                <th className="px-3 py-2.5 font-semibold">Invoice</th>
                <th className="px-3 py-2.5 font-semibold">Affiliate</th>
                <th className="px-3 py-2.5 font-semibold">Period</th>
                <th className="px-3 py-2.5 font-semibold">Method</th>
                <th className="px-3 py-2.5 font-semibold">Status</th>
                <th className="px-3 py-2.5 font-semibold">Date</th>
                <th className="px-3 py-2.5 text-right font-semibold">Amount</th>
              </tr>
            </thead>
            <tbody>
              {payments.map((p) => (
                <tr key={p.invoice} className="border-t border-ink/5 whitespace-nowrap">
                  <td className="px-3 py-3 font-semibold text-brand-700">{p.invoice}</td>
                  <td className="px-3 py-3 text-ink">{p.affiliate}</td>
                  <td className="px-3 py-3 text-ink-soft">{p.period}</td>
                  <td className="px-3 py-3 text-ink-soft">{p.method}</td>
                  <td className="px-3 py-3">
                    <StatusPill status={p.status} />
                  </td>
                  <td className="px-3 py-3 text-ink-soft">{p.date}</td>
                  <td className="px-3 py-3 text-right font-semibold text-ink">{fmtMoney(p.amount)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
