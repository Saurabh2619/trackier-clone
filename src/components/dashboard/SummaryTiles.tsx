export function SummaryTiles({ items }: { items: { label: string; value: string; note?: string }[] }) {
  return (
    <section aria-label="Summary" className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {items.map((i) => (
        <div key={i.label} className="rounded-xl bg-white p-5 shadow-sm ring-1 ring-ink/5">
          <p className="text-sm text-ink/50">{i.label}</p>
          <p className="mt-1 text-2xl font-bold text-ink tabular-nums">{i.value}</p>
          {i.note && <p className="mt-1 text-xs text-ink/45">{i.note}</p>}
        </div>
      ))}
    </section>
  );
}
