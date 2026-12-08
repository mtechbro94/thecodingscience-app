import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { fulfilPurchase } from "@/lib/access";
import { verifyWebhookSignature } from "@/lib/razorpay";

// Razorpay webhook (Dashboard → Settings → Webhooks). Subscribe to
// "payment.captured" and "order.paid", and set RAZORPAY_WEBHOOK_SECRET.
// This unlocks access even if the browser closed before /verify ran.

type Event = {
  event: string;
  payload?: {
    payment?: { entity?: { id: string; order_id: string; status: string } };
    order?: { entity?: { id: string } };
  };
};

export async function POST(req: Request) {
  const raw = await req.text();
  const signature = req.headers.get("x-razorpay-signature") ?? "";
  if (!verifyWebhookSignature(raw, signature)) {
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  let event: Event;
  try {
    event = JSON.parse(raw);
  } catch {
    return NextResponse.json({ error: "Bad payload" }, { status: 400 });
  }

  const payment = event.payload?.payment?.entity;
  const orderId = payment?.order_id ?? event.payload?.order?.entity?.id;

  if ((event.event === "payment.captured" || event.event === "order.paid") && orderId) {
    const purchase = await db.purchase.findUnique({ where: { razorpayOrderId: orderId } });
    if (purchase) await fulfilPurchase(purchase.id, payment?.id ?? null);
  } else if (event.event === "payment.failed" && orderId) {
    await db.purchase.updateMany({ where: { razorpayOrderId: orderId, status: "PENDING" }, data: { status: "FAILED" } });
  }

  // Always 200 for handled/unknown events so Razorpay doesn't retry forever.
  return NextResponse.json({ ok: true });
}
