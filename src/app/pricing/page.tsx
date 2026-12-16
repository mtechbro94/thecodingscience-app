import type { Metadata } from "next";
import Link from "next/link";
import { getCurrentUser } from "@/lib/auth";
import { getActivePass } from "@/lib/access";
import { MAX_LEARNERS, PLANS, formatINR } from "@/lib/plans";
import { CheckoutButton } from "@/components/CheckoutButton";
import { isAndroidApp } from "@/lib/platform";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Start free. One family pass unlocks every course for up to 4 learners.",
};

const INCLUDED = [
  "Every lesson in every course",
  `Up to ${MAX_LEARNERS} learner profiles per family`,
  "In-browser Python, no installs",
  "Verifiable certificates",
  "New lessons every month",
];

const FAQ = [
  { q: "What's free?", a: "The first module of every course, forever. Create an account to save progress." },
  { q: "Does the pass renew automatically?", a: "No. Passes are one-time payments. We'll never charge you again without asking." },
  { q: "What if I buy again before my pass ends?", a: "The new time is added on top of what's left, so you never lose days." },
  { q: "Why does a parent need to sign up?", a: "Our learners are minors, so a parent or guardian owns the account and gives consent, as required by India's DPDP Act 2023." },
  { q: "Do you have school plans?", a: "Yes. Contact us for classroom licences and teacher dashboards." },
];

export default async function PricingPage() {
  const user = await getCurrentUser();
  const pass = user ? await getActivePass(user.parent.id) : null;
  const plans = [PLANS.monthly, PLANS.yearly];

  // Inside the Android app nothing is sold (Google Play billing policy).
  if (await isAndroidApp()) {
    return (
      <div className="mx-auto max-w-xl px-4 py-16 text-center">
        <p className="text-5xl">🔑</p>
        <h1 className="mt-4 text-3xl font-extrabold text-ink-900">Family pass</h1>
        {pass?.validUntil ? (
          <p className="mt-3 rounded-xl bg-mint-soft p-4 font-semibold text-mint-700">
            ✅ Your pass is active until {pass.validUntil.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}. Every lesson is unlocked.
          </p>
        ) : (
          <p className="mt-3 text-lg text-ink-600">
            The first module of every course is free. Families with a pass on their account get every lesson unlocked when they log in.
          </p>
        )}
        <Link href={user ? "/courses" : "/login"} className="btn-primary mt-8">{user ? "Browse courses" : "Log in"}</Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <div className="text-center">
        <p className="eyebrow text-coral-500">Pricing</p>
        <h1 className="mt-2 text-4xl font-extrabold text-ink-900 sm:text-5xl">Start free. Upgrade when <span className="highlight">ready.</span></h1>
        <p className="mt-2 text-lg text-ink-600">One family pass unlocks everything for every learner on your account.</p>
      </div>

      {pass?.validUntil && (
        <p className="mx-auto mt-6 max-w-xl rounded-xl bg-mint-soft p-4 text-center font-semibold text-mint-700">
          ✅ Your pass is active until {pass.validUntil.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}.
          Buying again adds more time.
        </p>
      )}

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        <div className="card flex flex-col p-6">
          <h2 className="text-xl font-black text-ink-900">Free</h2>
          <p className="mt-2 text-4xl font-black text-ink-900">₹0</p>
          <p className="mt-1 text-sm text-ink-500">Forever</p>
          <ul className="mt-6 flex-1 space-y-2 text-sm text-ink-600">
            <li>✔ First module of every course</li>
            <li>✔ Save progress</li>
            <li>✔ Up to {MAX_LEARNERS} learners</li>
          </ul>
          <Link href={user ? "/courses" : "/signup"} className="btn-ghost mt-6 w-full">{user ? "Browse courses" : "Create free account"}</Link>
        </div>

        {plans.map((p) => {
          const best = p.id === "yearly";
          return (
            <div key={p.id} className={`card relative flex flex-col p-6 ${best ? "bg-brand-soft shadow-chunk-lg md:-translate-y-2" : ""}`}>
              {p.badge && (
                <span className="chip absolute -top-3.5 right-4 rotate-3 bg-coral-source text-white">{p.badge}</span>
              )}
              <h2 className="text-xl font-black text-ink-900">{p.name}</h2>
              <p className="mt-2 text-4xl font-black text-ink-900">{formatINR(p.amount)}</p>
              <p className="mt-1 text-sm text-ink-500">{p.days} days · {p.blurb}</p>
              <ul className="mt-6 flex-1 space-y-2 text-sm text-ink-600">
                {INCLUDED.map((i) => <li key={i} className="flex gap-2"><span className="font-black text-mint-500">✔</span>{i}</li>)}
              </ul>
              <div className="mt-6">
                <CheckoutButton plan={p.id} loggedIn={!!user} primary={best} label={pass ? `Add ${p.days} days` : `Get ${p.name}`} />
              </div>
            </div>
          );
        })}
      </div>

      <p className="mt-6 text-center text-sm text-ink-500">Secure payments by Razorpay. UPI, cards, net banking and wallets accepted. Prices include GST.</p>

      <section className="mx-auto mt-16 max-w-3xl">
        <h2 className="text-center text-2xl font-black text-ink-900">Questions</h2>
        <div className="mt-6 space-y-3">
          {FAQ.map((f) => (
            <details key={f.q} className="card group p-5">
              <summary className="cursor-pointer list-none font-bold text-ink-800">
                <span className="mr-2 inline-block transition group-open:rotate-90">▸</span>{f.q}
              </summary>
              <p className="mt-2 pl-5 text-ink-600">{f.a}</p>
            </details>
          ))}
        </div>
        <p className="mt-6 text-center text-sm text-ink-500">
          Schools &amp; institutions: <Link href="/contact" className="font-bold text-brand-700 underline">get in touch</Link>.
        </p>
      </section>
    </div>
  );
}
