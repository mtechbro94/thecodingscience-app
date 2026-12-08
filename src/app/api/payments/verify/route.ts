import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";
import { getSession } from "@/lib/auth";
import { fulfilPurchase } from "@/lib/access";
import { verifyPaymentSignature } from "@/lib/razorpay";
import { fail, parseBody } from "@/lib/http";

const schema = z.object({
  razorpay_order_id: z.string(),
  razorpay_payment_id: z.string(),
  razorpay_signature: z.string(),
});

/** Step 2 of checkout: verify Razorpay's signature and unlock access. */
export async function POST(req: Request) {
  const session = await getSession();
  if (!session) return fail(401, "Please log in.");
  const body = await parseBody(req, schema);
  if (!body) return fail(400, "Bad payment response.");

  if (!verifyPaymentSignature(body.razorpay_order_id, body.razorpay_payment_id, body.razorpay_signature)) {
    return fail(400, "Payment could not be verified.");
  }
  const purchase = await db.purchase.findFirst({
    where: { razorpayOrderId: body.razorpay_order_id, parentId: session.parentId },
  });
  if (!purchase) return fail(404, "Order not found.");

  await fulfilPurchase(purchase.id, body.razorpay_payment_id);
  return NextResponse.json({ ok: true });
}
