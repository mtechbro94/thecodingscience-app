import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { fulfilPurchase } from "@/lib/access";
import { createOrder, razorpayConfigured } from "@/lib/razorpay";
import { PLANS } from "@/lib/plans";
import { fail, parseBody } from "@/lib/http";
import { isAndroidApp } from "@/lib/platform";

const schema = z.object({ plan: z.enum(["monthly", "yearly"]) });

/** Step 1 of checkout: create a pending purchase and a Razorpay order. */
export async function POST(req: Request) {
  // Google Play policy: no non-Play payments for digital goods inside the Android app.
  if (await isAndroidApp()) return fail(403, "Passes can't be bought in the Android app.");
  const user = await getCurrentUser();
  if (!user) return fail(401, "Please log in first.");
  const body = await parseBody(req, schema);
  if (!body) return fail(400, "Choose a plan.");
  const plan = PLANS[body.plan];

  const purchase = await db.purchase.create({
    data: { parentId: user.parent.id, plan: plan.id, amount: plan.amount },
  });

  if (!razorpayConfigured()) {
    if (process.env.NODE_ENV === "production") return fail(503, "Payments are not configured yet.");
    // Dev mode: unlock instantly so the full flow can be tested without keys.
    await fulfilPurchase(purchase.id, "mock_payment");
    return NextResponse.json({ mock: true });
  }

  const order = await createOrder({
    amount: plan.amount,
    receipt: purchase.id,
    notes: { purchaseId: purchase.id, plan: plan.id },
  });
  await db.purchase.update({ where: { id: purchase.id }, data: { razorpayOrderId: order.id } });

  return NextResponse.json({
    keyId: process.env.RAZORPAY_KEY_ID,
    orderId: order.id,
    amount: order.amount,
    currency: order.currency,
    planName: plan.name,
    prefill: { name: user.parent.name, email: user.parent.email },
  });
}
