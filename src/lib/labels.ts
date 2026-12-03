// Words the badges show, shared with llms.txt (which writes them as text).

export const APPS = {
  merchant: "Merchant app",
  website: "Merchant website",
  pos: "POS app",
  carrier: "Carrier app",
} as const;

// The lowest plan that has a feature. Plans: Free, Basic 3-Months, Pro and Pro+.
export const PLANS = {
  free: "All plans",
  basic: "Paid plans",
  pro: "Pro and Pro+",
  proplus: "Pro+ only",
} as const;
