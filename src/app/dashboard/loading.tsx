/** Skeleton shown while a dashboard page loads: same layout as the real page, so nothing jumps. */
export default function DashboardLoading() {
  return (
    <div role="status" aria-label="Loading dashboard" aria-busy="true">
      <div className="skeleton mb-6 h-8 w-56 rounded-md" />
      <div className="skeleton mb-6 h-28 rounded-xl" />
      <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i} className="flex items-center gap-4 rounded-xl bg-white p-5 shadow-sm ring-1 ring-ink/5">
            <div className="skeleton size-12 shrink-0 rounded-lg" />
            <div className="flex-1 space-y-2">
              <div className="skeleton h-3 w-24 rounded" />
              <div className="skeleton h-6 w-32 rounded" />
            </div>
          </div>
        ))}
      </div>
      <div className="rounded-xl bg-white p-5 shadow-sm ring-1 ring-ink/5">
        <div className="skeleton mb-5 h-5 w-40 rounded" />
        <div className="skeleton h-64 rounded-lg" />
      </div>
      <span className="sr-only">Loading…</span>
    </div>
  );
}
