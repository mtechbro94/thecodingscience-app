"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { PlanId } from "@/lib/plans";

type RazorpayResponse = { razorpay_order_id: string; razorpay_payment_id: string; razorpay_signature: string };
type RazorpayInstance = { open: () => void; on: (event: string, cb: (r: { error?: { description?: string } }) => void) => void };
declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => RazorpayInstance;
  }
}

function loadRazorpay(): Promise<void> {
  if (window.Razorpay) return Promise.resolve();
  return new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = "https://checkout.razorpay.com/v1/checkout.js";
    s.onload = () => resolve();
    s.onerror = () => reject(new Error("Could not load the payment window. Check your connection."));
    document.body.appendChild(s);
  });
}

export function CheckoutButton({
  plan,
  loggedIn,
  label,
  primary,
}: {
  plan: PlanId;
  loggedIn: boolean;
  label: string;
  primary?: boolean;
}) {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const cls = `${primary ? "btn-primary" : "btn-ghost"} w-full`;

  async function buy() {
    if (!loggedIn) {
      router.push(`/signup?next=${encodeURIComponent("/pricing")}`);
      return;
    }
    setPending(true);
    setError(null);
    try {
      const res = await fetch("/api/payments/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan }),
      });
      const order = await res.json();
      if (!res.ok) throw new Error(order.error ?? "Could not start checkout.");

      if (order.mock) {
        router.push("/dashboard?paid=1");
        router.refresh();
        return;
      }

      await loadRazorpay();
      const rzp = new window.Razorpay!({
        key: order.keyId,
        order_id: order.orderId,
        amount: order.amount,
        currency: order.currency,
        name: "The Coding Science",
        description: order.planName,
        prefill: order.prefill,
        theme: { color: "#4f46e5" },
        handler: async (r: RazorpayResponse) => {
          const v = await fetch("/api/payments/verify", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(r),
          });
          if (!v.ok) {
            setError((await v.json().catch(() => ({}))).error ?? "Payment received but not verified yet. It will unlock shortly.");
            setPending(false);
            return;
          }
          router.push("/dashboard?paid=1");
          router.refresh();
        },
        modal: { ondismiss: () => setPending(false) },
      });
      rzp.on("payment.failed", (r) => {
        setError(r.error?.description ?? "Payment failed. You have not been charged.");
        setPending(false);
      });
      rzp.open();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Checkout failed.");
      setPending(false);
    }
  }

  return (
    <div className="space-y-2">
      <button className={cls} onClick={buy} disabled={pending}>{pending ? "Opening checkout…" : label}</button>
      {error && <p role="alert" className="text-sm font-semibold text-rose-700">{error}</p>}
    </div>
  );
}
