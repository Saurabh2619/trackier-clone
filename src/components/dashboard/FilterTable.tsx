"use client";

import { useMemo, useState, type ReactNode } from "react";
import { ArrowDown, ArrowUp, Download, Search } from "lucide-react";

export type Column<T> = {
  key: string;
  label: string;
  align?: "right";
  sort?: (row: T) => number | string;
  /** Plain value for the CSV export; falls back to the sort value. */
  csv?: (row: T) => number | string;
  render: (row: T) => ReactNode;
};

/** Quote a CSV cell; text starting with = + - @ gets a ' so spreadsheets don't run it as a formula. */
function cell(v: number | string | undefined) {
  if (v === undefined) return "";
  if (typeof v === "number") return String(v);
  const safe = /^[=+\-@\t\r]/.test(v) ? `'${v}` : v;
  return /[",\n]/.test(safe) ? `"${safe.replace(/"/g, '""')}"` : safe;
}

function downloadCsv<T>(rows: T[], columns: Column<T>[], name: string) {
  const lines = [
    columns.map((c) => cell(c.label)).join(","),
    ...rows.map((r) => columns.map((c) => cell((c.csv ?? c.sort)?.(r))).join(",")),
  ];
  // BOM so Excel opens it as UTF-8.
  const blob = new Blob(["\ufeff" + lines.join("\r\n")], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = Object.assign(document.createElement("a"), {
    href: url,
    download: `${name}-${new Date().toLocaleDateString("en-CA")}.csv`, // local YYYY-MM-DD
  });
  document.body.append(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

/** Client table with a search box, a status filter and sortable columns. */
export function FilterTable<T extends { status: string }>({
  rows,
  columns,
  searchOf,
  statuses,
  rowKey,
  noun,
}: {
  rows: T[];
  columns: Column<T>[];
  searchOf: (row: T) => string;
  statuses: string[];
  rowKey: (row: T) => string | number;
  noun: string;
}) {
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("All");
  const [sort, setSort] = useState<{ key: string; dir: 1 | -1 } | null>(null);

  const shown = useMemo(() => {
    const needle = q.trim().toLowerCase();
    let out = rows.filter(
      (r) => (status === "All" || r.status === status) && (!needle || searchOf(r).toLowerCase().includes(needle)),
    );
    const col = sort && columns.find((c) => c.key === sort.key);
    if (col?.sort) {
      const get = col.sort;
      out = [...out].sort((a, b) => (get(a) > get(b) ? 1 : get(a) < get(b) ? -1 : 0) * sort!.dir);
    }
    return out;
  }, [rows, q, status, sort, columns, searchOf]);

  return (
    <section className="rounded-xl bg-white p-5 shadow-sm ring-1 ring-ink/5">
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <label className="relative min-w-56 flex-1 sm:max-w-xs">
          <span className="sr-only">Search {noun}</span>
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-ink/40" />
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={`Search ${noun}…`}
            className="w-full rounded-md border border-ink/15 py-2 pr-3 pl-9 text-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
          />
        </label>
        <div role="group" aria-label="Status filter" className="flex flex-wrap gap-1 rounded-md bg-[#eef2fa] p-1 text-sm">
          {["All", ...statuses].map((s) => (
            <button
              key={s}
              type="button"
              aria-pressed={s === status}
              onClick={() => setStatus(s)}
              className={`rounded px-3 py-1.5 font-semibold transition ${
                s === status ? "bg-white text-ink shadow-sm" : "text-ink/55 hover:text-ink"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
        <p className="ml-auto text-sm text-ink/50">
          {shown.length} of {rows.length} {noun}
        </p>
        <button
          type="button"
          onClick={() => downloadCsv(shown, columns, noun)}
          disabled={shown.length === 0}
          className="inline-flex items-center gap-2 rounded-md bg-navy-btn px-3.5 py-2 text-sm font-semibold text-white transition hover:bg-brand-600 disabled:opacity-50"
        >
          <Download className="size-4" aria-hidden />
          Export CSV
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-brand-50/60 text-ink/60">
            <tr>
              {columns.map((c) => {
                const active = sort?.key === c.key;
                return (
                  <th
                    key={c.key}
                    aria-sort={active ? (sort!.dir === 1 ? "ascending" : "descending") : undefined}
                    className={`px-3 py-2.5 font-semibold whitespace-nowrap ${c.align === "right" ? "text-right" : "text-left"}`}
                  >
                    {c.sort ? (
                      <button
                        type="button"
                        onClick={() =>
                          setSort(active ? { key: c.key, dir: sort!.dir === 1 ? -1 : 1 } : { key: c.key, dir: -1 })
                        }
                        className="inline-flex items-center gap-1 hover:text-ink"
                      >
                        {c.label}
                        {active && (sort!.dir === 1 ? <ArrowUp className="size-3.5" /> : <ArrowDown className="size-3.5" />)}
                      </button>
                    ) : (
                      c.label
                    )}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {shown.map((r) => (
              <tr key={rowKey(r)} className="border-t border-ink/5 hover:bg-brand-50/30">
                {columns.map((c) => (
                  <td
                    key={c.key}
                    className={`px-3 py-3 whitespace-nowrap tabular-nums ${c.align === "right" ? "text-right" : ""}`}
                  >
                    {c.render(r)}
                  </td>
                ))}
              </tr>
            ))}
            {shown.length === 0 && (
              <tr>
                <td colSpan={columns.length} className="px-3 py-10 text-center text-ink/50">
                  No {noun} match your search.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
