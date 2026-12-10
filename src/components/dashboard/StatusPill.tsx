import { CheckCircle2, Clock, PauseCircle, XCircle } from "lucide-react";

const styles = {
  good: { cls: "bg-emerald-50 text-emerald-700", Icon: CheckCircle2 },
  warn: { cls: "bg-amber-50 text-amber-700", Icon: Clock },
  muted: { cls: "bg-slate-100 text-slate-600", Icon: PauseCircle },
  bad: { cls: "bg-red-50 text-red-700", Icon: XCircle },
};

const toneFor: Record<string, keyof typeof styles> = {
  Active: "good",
  Paid: "good",
  Pending: "warn",
  Processing: "warn",
  Due: "warn",
  Paused: "muted",
  Blocked: "bad",
};

/** Status always shows an icon and a word, never colour alone. */
export function StatusPill({ status }: { status: string }) {
  const { cls, Icon } = styles[toneFor[status] ?? "muted"];
  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${cls}`}>
      <Icon className="size-3.5" aria-hidden />
      {status}
    </span>
  );
}
