import "server-only";
import { db } from "./db";
import { PLANS, type PlanId } from "./plans";

/** The parent's currently active pass, if any. */
export async function getActivePass(parentId: string) {
  return db.purchase.findFirst({
    where: { parentId, status: "PAID", validUntil: { gt: new Date() } },
    orderBy: { validUntil: "desc" },
  });
}

export async function hasActivePass(parentId: string | undefined | null): Promise<boolean> {
  if (!parentId) return false;
  return !!(await getActivePass(parentId));
}

/** Marks a purchase paid and extends access, stacking on any time left. */
export async function fulfilPurchase(purchaseId: string, paymentId: string | null) {
  const purchase = await db.purchase.findUniqueOrThrow({ where: { id: purchaseId } });
  if (purchase.status === "PAID") return purchase;
  // The account was deleted before payment cleared: nothing to grant access to.
  if (!purchase.parentId) throw new Error("Purchase has no account");
  const current = await getActivePass(purchase.parentId);
  const start = current?.validUntil && current.validUntil > new Date() ? current.validUntil : new Date();
  const days = PLANS[purchase.plan as PlanId]?.days ?? 30;
  return db.purchase.update({
    where: { id: purchaseId },
    data: {
      status: "PAID",
      razorpayPaymentId: paymentId,
      validUntil: new Date(start.getTime() + days * 86_400_000),
    },
  });
}
