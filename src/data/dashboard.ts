// Dummy data for the demo dashboard. Fixed values (no randomness) so every page prerenders the same.

export type Period = "today" | "yesterday" | "weekly" | "mtd";

export const statTiles = [
  { key: "impression", label: "Impression", icon: "Eye", tone: "brand", today: 168_420, yesterday: 277_105, mtd: 4_768_300 },
  { key: "click", label: "Click", icon: "MousePointerClick", tone: "mint", today: 13_140, yesterday: 9_812, mtd: 297_604 },
  { key: "payout", label: "Payout", icon: "Wallet", tone: "amber", today: 3_580, yesterday: 2_580, mtd: 15_270, money: true },
  { key: "registration", label: "Registration", icon: "UserPlus", tone: "violet", today: 724, yesterday: 561, mtd: 13_680 },
  { key: "ftd", label: "FTD", icon: "BadgeCheck", tone: "rose", today: 89, yesterday: 132, mtd: 3_904 },
  { key: "deposit", label: "Deposit", icon: "Landmark", tone: "sky", today: 19_800, yesterday: 13_450, mtd: 559_300, money: true },
] as const;

/** Last 14 days, oldest first. */
export const dailyReport = [
  { day: "27 Nov", click: 8_120, impression: 142_300, payout: 1_940 },
  { day: "28 Nov", click: 9_460, impression: 151_900, payout: 2_210 },
  { day: "29 Nov", click: 7_380, impression: 128_400, payout: 1_720 },
  { day: "30 Nov", click: 6_910, impression: 119_800, payout: 1_610 },
  { day: "1 Dec", click: 10_240, impression: 176_200, payout: 2_480 },
  { day: "2 Dec", click: 11_530, impression: 188_700, payout: 2_790 },
  { day: "3 Dec", click: 10_980, impression: 181_100, payout: 2_650 },
  { day: "4 Dec", click: 12_410, impression: 203_600, payout: 3_020 },
  { day: "5 Dec", click: 9_870, impression: 166_000, payout: 2_330 },
  { day: "6 Dec", click: 8_640, impression: 149_200, payout: 2_050 },
  { day: "7 Dec", click: 11_120, impression: 192_500, payout: 2_710 },
  { day: "8 Dec", click: 12_960, impression: 214_800, payout: 3_190 },
  { day: "9 Dec", click: 9_812, impression: 277_105, payout: 2_580 },
  { day: "10 Dec", click: 13_140, impression: 168_420, payout: 3_580 },
];

export const hourly = [
  { hour: "10 AM – 11 AM", clicks: 1_284, conversions: 41, payout: 384.5, revenue: 612.4 },
  { hour: "9 AM – 10 AM", clicks: 1_102, conversions: 33, payout: 309.75, revenue: 498.2 },
  { hour: "8 AM – 9 AM", clicks: 876, conversions: 24, payout: 221.0, revenue: 361.8 },
  { hour: "7 AM – 8 AM", clicks: 642, conversions: 15, payout: 139.5, revenue: 228.9 },
];

export type Campaign = {
  id: number;
  name: string;
  advertiser: string;
  geo: string;
  model: "CPA" | "CPI" | "CPL" | "RevShare";
  status: "Active" | "Paused" | "Pending";
  clicks: number;
  conversions: number;
  payout: number;
  revenue: number;
};

export const campaigns: Campaign[] = [
  { id: 1042, name: "Wakefit Winter Sale", advertiser: "Wakefit", geo: "IN", model: "CPA", status: "Active", clicks: 48_210, conversions: 1_624, payout: 6_496, revenue: 9_744 },
  { id: 1038, name: "GrabOn Cashback Week", advertiser: "GrabOn", geo: "IN", model: "CPL", status: "Active", clicks: 39_870, conversions: 2_310, payout: 4_620, revenue: 6_930 },
  { id: 1035, name: "TravelNow Flights Q4", advertiser: "TravelNow", geo: "AE", model: "CPA", status: "Active", clicks: 27_640, conversions: 588, payout: 5_292, revenue: 7_644 },
  { id: 1031, name: "FinEdge Credit Card", advertiser: "FinEdge", geo: "IN", model: "CPA", status: "Active", clicks: 22_105, conversions: 412, payout: 8_240, revenue: 12_360 },
  { id: 1029, name: "PlayMax App Install", advertiser: "PlayMax", geo: "US", model: "CPI", status: "Paused", clicks: 18_930, conversions: 3_210, payout: 3_852, revenue: 5_457 },
  { id: 1024, name: "StyleHub New Users", advertiser: "StyleHub", geo: "GB", model: "RevShare", status: "Active", clicks: 15_420, conversions: 734, payout: 2_936, revenue: 5_138 },
  { id: 1019, name: "EduPrime Course Leads", advertiser: "EduPrime", geo: "IN", model: "CPL", status: "Pending", clicks: 9_870, conversions: 655, payout: 1_310, revenue: 1_965 },
  { id: 1016, name: "CloudBox SaaS Trial", advertiser: "CloudBox", geo: "US", model: "CPA", status: "Active", clicks: 7_240, conversions: 198, payout: 2_970, revenue: 4_752 },
];

export type Affiliate = {
  id: number;
  name: string;
  manager: string;
  country: string;
  status: "Active" | "Pending" | "Blocked";
  clicks: number;
  conversions: number;
  payout: number;
  fraudRate: number;
};

export const affiliates: Affiliate[] = [
  { id: 201, name: "DealDost Media", manager: "Riya Sen", country: "IN", status: "Active", clicks: 64_320, conversions: 2_418, payout: 9_672, fraudRate: 0.8 },
  { id: 214, name: "AdRise Network", manager: "Karan Mehta", country: "AE", status: "Active", clicks: 51_880, conversions: 1_702, payout: 8_510, fraudRate: 1.4 },
  { id: 223, name: "CouponKart", manager: "Riya Sen", country: "IN", status: "Active", clicks: 42_150, conversions: 1_986, payout: 5_958, fraudRate: 0.6 },
  { id: 231, name: "AppLift Mobile", manager: "Neha Joshi", country: "US", status: "Active", clicks: 33_470, conversions: 3_105, payout: 3_726, fraudRate: 2.1 },
  { id: 238, name: "TrendReview Blog", manager: "Karan Mehta", country: "GB", status: "Pending", clicks: 12_640, conversions: 402, payout: 1_608, fraudRate: 0.3 },
  { id: 245, name: "ClickFarm Pro", manager: "Neha Joshi", country: "SG", status: "Blocked", clicks: 28_900, conversions: 96, payout: 0, fraudRate: 38.5 },
  { id: 252, name: "Influence Hub", manager: "Riya Sen", country: "IN", status: "Active", clicks: 9_310, conversions: 517, payout: 2_068, fraudRate: 0.9 },
];

/** Multipliers that turn the all-time numbers into each period's slice for the overview tables. */
export const periodFactor: Record<Period, number> = {
  today: 0.012,
  yesterday: 0.009,
  weekly: 0.08,
  mtd: 0.31,
};

export const periodLabels: Record<Period, string> = {
  today: "Today",
  yesterday: "Yesterday",
  weekly: "Weekly",
  mtd: "MTD",
};

export type Payment = {
  invoice: string;
  affiliate: string;
  period: string;
  amount: number;
  method: "Bank Transfer" | "PayPal" | "Payoneer" | "Wise";
  status: "Paid" | "Processing" | "Due";
  date: string;
};

export const payments: Payment[] = [
  { invoice: "INV-2412-018", affiliate: "DealDost Media", period: "Nov 2026", amount: 9_672, method: "Bank Transfer", status: "Processing", date: "8 Dec 2026" },
  { invoice: "INV-2412-017", affiliate: "AdRise Network", period: "Nov 2026", amount: 8_510, method: "Wise", status: "Processing", date: "8 Dec 2026" },
  { invoice: "INV-2412-016", affiliate: "CouponKart", period: "Nov 2026", amount: 5_958, method: "PayPal", status: "Due", date: "15 Dec 2026" },
  { invoice: "INV-2412-015", affiliate: "AppLift Mobile", period: "Nov 2026", amount: 3_726, method: "Payoneer", status: "Due", date: "15 Dec 2026" },
  { invoice: "INV-2411-014", affiliate: "DealDost Media", period: "Oct 2026", amount: 8_934, method: "Bank Transfer", status: "Paid", date: "7 Nov 2026" },
  { invoice: "INV-2411-013", affiliate: "AdRise Network", period: "Oct 2026", amount: 7_820, method: "Wise", status: "Paid", date: "7 Nov 2026" },
  { invoice: "INV-2411-012", affiliate: "Influence Hub", period: "Oct 2026", amount: 1_944, method: "PayPal", status: "Paid", date: "6 Nov 2026" },
  { invoice: "INV-2411-011", affiliate: "CouponKart", period: "Oct 2026", amount: 5_410, method: "PayPal", status: "Paid", date: "6 Nov 2026" },
];

export const monthlyReport = [
  { month: "Jul 2026", clicks: 212_400, conversions: 6_380, payout: 24_120, revenue: 37_860 },
  { month: "Aug 2026", clicks: 238_900, conversions: 7_140, payout: 27_350, revenue: 42_910 },
  { month: "Sep 2026", clicks: 251_300, conversions: 7_820, payout: 29_880, revenue: 46_720 },
  { month: "Oct 2026", clicks: 276_800, conversions: 8_610, payout: 33_140, revenue: 51_260 },
  { month: "Nov 2026", clicks: 301_200, conversions: 9_470, payout: 36_210, revenue: 56_840 },
  { month: "Dec 2026 (MTD)", clicks: 128_430, conversions: 3_904, payout: 15_270, revenue: 24_120 },
];
