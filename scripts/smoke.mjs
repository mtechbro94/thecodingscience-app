// End-to-end smoke test of the main user journey against a running dev server:
//   node scripts/smoke.mjs [baseUrl]
// Needs `npm run dev` (mock payments are only enabled outside production).

const BASE = (process.argv[2] ?? process.env.BASE_URL ?? "http://localhost:3000").replace(/\/$/, "");
const COURSE = "think-like-a-coder";
let cookie = "";
let failures = 0;

async function req(path, { method = "GET", json, expect } = {}) {
  const res = await fetch(BASE + path, {
    method,
    redirect: "manual",
    headers: { ...(json ? { "Content-Type": "application/json" } : {}), ...(cookie ? { Cookie: cookie } : {}) },
    body: json ? JSON.stringify(json) : undefined,
  });
  const set = res.headers.get("set-cookie");
  if (set) cookie = set.split(";")[0];
  const text = await res.text();
  const ok = expect === undefined ? res.ok : [].concat(expect).includes(res.status);
  console.log(`${ok ? "✔" : "✘"} ${method} ${path} → ${res.status}`);
  if (!ok) {
    failures++;
    console.log("   ", text.slice(0, 300));
  }
  return { res, text, json: () => JSON.parse(text) };
}

const email = `smoke+${Date.now()}@example.com`;

// Public pages
for (const p of ["/", "/courses", "/courses?band=builders", `/courses/${COURSE}`, "/pricing", "/verify", "/about", "/privacy", "/terms", "/contact", "/sitemap.xml", "/robots.txt"]) {
  await req(p);
}
await req("/this-page-does-not-exist", { expect: 404 });
await req("/dashboard", { expect: [307, 308] }); // signed out → login

// Lesson slugs from the course page
const { text: coursePage } = await req(`/courses/${COURSE}`);
const lessons = [...new Set([...coursePage.matchAll(new RegExp(`href="/courses/${COURSE}/([a-z0-9-]+)"`, "g"))].map((m) => m[1]))];
console.log(`  found ${lessons.length} lessons`);
if (!lessons.length) failures++;
await req(`/courses/${COURSE}/${lessons[0]}`);

// Sign up, dashboard, second learner
await req("/api/auth/signup", { method: "POST", json: { parentName: "Smoke Parent", email, password: "password123", learnerName: "Asha", grade: 6, consent: true } });
await req("/api/auth/signup", { method: "POST", json: { parentName: "Smoke Parent", email, password: "password123", learnerName: "Asha", grade: 6, consent: true }, expect: 409 });
await req("/dashboard?welcome=1");
await req("/api/learners", { method: "POST", json: { name: "Ravi", grade: 9 } });

// Paywall: a lesson outside module 1 can't be saved without a pass
const progress = (slug) => req("/api/progress", { method: "POST", json: { courseSlug: COURSE, lessonSlug: slug, score: 99 }, expect: [200, 402] });
const gated = await progress(lessons[lessons.length - 1]);
if (gated.res.status !== 402) { failures++; console.log("   expected 402 before purchase"); }

// Certificate refused before finishing
await req("/api/certificates", { method: "POST", json: { courseSlug: COURSE }, expect: 400 });

// Buy (mock) and finish every lesson
const order = await req("/api/payments/order", { method: "POST", json: { plan: "monthly" } });
if (!order.json().mock) { failures++; console.log("   expected mock payment (run against `npm run dev`)"); }
for (const l of lessons) await req("/api/progress", { method: "POST", json: { courseSlug: COURSE, lessonSlug: l, score: 99 } });

// Certificate, public page, PDF, verify by wrong code
const cert = await req("/api/certificates", { method: "POST", json: { courseSlug: COURSE } });
const { code } = cert.json();
console.log(`  certificate ${code}`);
const savedCookie = cookie;
cookie = ""; // public, signed out
await req(`/certificates/${code}`);
const pdf = await fetch(`${BASE}/api/certificates/${code}/pdf`);
console.log(`${pdf.headers.get("content-type") === "application/pdf" ? "✔" : "✘"} GET pdf → ${pdf.status} ${pdf.headers.get("content-type")}`);
if (pdf.headers.get("content-type") !== "application/pdf") failures++;
const missing = await req("/certificates/TCS-NOPE-NOPE");
if (!missing.text.includes("Certificate not found")) { failures++; console.log("   expected not-found message"); }
cookie = savedCookie;

// Webhook rejects unsigned calls; forgot-password always answers ok
await req("/api/payments/webhook", { method: "POST", json: { event: "payment.captured" }, expect: 400 });
await req("/api/auth/forgot", { method: "POST", json: { email } });
await req("/api/auth/login", { method: "POST", json: { email, password: "wrong-password" }, expect: 401 });

console.log(failures ? `\n${failures} check(s) failed` : "\nAll smoke checks passed ✅");
process.exit(failures ? 1 : 0);
