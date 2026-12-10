export function PageTitle({ title, accent, text }: { title: string; accent?: string; text?: string }) {
  return (
    <div className="mb-6">
      <h1 className="text-2xl font-bold text-brand-700 sm:text-3xl">
        {title} {accent && <span className="font-medium text-ink">{accent}</span>}
      </h1>
      {text && <p className="mt-1 text-ink-soft">{text}</p>}
    </div>
  );
}
