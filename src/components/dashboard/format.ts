const int = new Intl.NumberFormat("en-US");
const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
const money2 = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 2 });
const compact = new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 });

export const fmtInt = (n: number) => int.format(Math.round(n));
export const fmtMoney = (n: number) => money.format(n);
export const fmtMoney2 = (n: number) => money2.format(n);
export const fmtCompact = (n: number) => compact.format(n);
export const fmtPct = (n: number) => `${n.toFixed(2)}%`;
/** Conversion rate as a percentage of clicks. */
export const cr = (conversions: number, clicks: number) => (clicks ? (conversions / clicks) * 100 : 0);
