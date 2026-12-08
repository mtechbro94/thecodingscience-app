export type PlanId = "monthly" | "yearly";

export type Plan = {
  id: PlanId;
  name: string;
  /** Price in paise (₹1 = 100 paise). */
  amount: number;
  days: number;
  blurb: string;
  badge?: string;
};

export const PLANS: Record<PlanId, Plan> = {
  monthly: { id: "monthly", name: "Monthly Pass", amount: 29900, days: 30, blurb: "Full access, cancel anytime." },
  yearly: {
    id: "yearly",
    name: "Yearly Pass",
    amount: 249900,
    days: 365,
    blurb: "Best value: 12 months for the price of ~8.",
    badge: "Save 30%",
  },
};

export const MAX_LEARNERS = 4;

export const formatINR = (paise: number) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(paise / 100);

export function isPlanId(v: unknown): v is PlanId {
  return v === "monthly" || v === "yearly";
}
