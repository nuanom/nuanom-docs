// Words the badges show, shared with llms.txt (which writes them as text).

export const APPS = {
  merchant: "Merchant app",
  website: "Merchant website",
  pos: "POS app",
  carrier: "Carrier app",
} as const;

// The lowest plan that has a feature. Plans: the free trial, Counter, Starter, Basic, Pro and Pro+.
// "online" is for what customers do on the website or apps: Counter has no online orders.
export const PLANS = {
  free: "All plans",
  online: "Not on Counter",
  starter: "Starter and above",
  basic: "Basic and above",
  pro: "Pro and Pro+",
  proplus: "Pro+ only",
} as const;
