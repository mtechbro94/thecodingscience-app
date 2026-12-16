"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

/** POSTs JSON and returns the parsed body, surfacing the API's `error` message. */
async function postJson(url: string, data: unknown, method = "POST") {
  const res = await fetch(url, { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(body.error ?? "Something went wrong. Please try again.");
  return body;
}

function useSubmit() {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  async function run(fn: () => Promise<void>) {
    setPending(true);
    setError(null);
    try {
      await fn();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong.");
    } finally {
      setPending(false);
    }
  }
  return { pending, error, run };
}

/** Only allow same-site relative redirects (prevents open-redirects). */
function safeNext(next: string | undefined, fallback: string) {
  return next && next.startsWith("/") && !next.startsWith("//") ? next : fallback;
}

const formData = (e: React.FormEvent<HTMLFormElement>) => Object.fromEntries(new FormData(e.currentTarget));

function ErrorText({ error }: { error: string | null }) {
  if (!error) return null;
  return <p role="alert" className="rounded-xl bg-rose-50 p-3 text-sm font-semibold text-rose-700">{error}</p>;
}

function Field({ label, children, hint }: { label: string; children: React.ReactNode; hint?: string }) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm font-bold text-ink-700">{label}</span>
      {children}
      {hint && <span className="mt-1 block text-xs text-ink-500">{hint}</span>}
    </label>
  );
}

const GRADES = [5, 6, 7, 8, 9, 10, 11, 12];

function GradeSelect({ name = "grade", defaultValue }: { name?: string; defaultValue?: number }) {
  return (
    <select name={name} required className="input" defaultValue={defaultValue ?? ""}>
      <option value="" disabled>Choose grade</option>
      {GRADES.map((g) => <option key={g} value={g}>Grade {g}</option>)}
    </select>
  );
}

export function SignupForm({ next }: { next?: string }) {
  const router = useRouter();
  const { pending, error, run } = useSubmit();
  return (
    <form
      className="space-y-4"
      onSubmit={(e) => {
        e.preventDefault();
        const d = formData(e);
        run(async () => {
          await postJson("/api/auth/signup", { ...d, consent: d.consent === "on" });
          router.push(safeNext(next, "/dashboard?welcome=1"));
          router.refresh();
        });
      }}
    >
      <fieldset className="space-y-4">
        <legend className="text-xs font-black uppercase tracking-wide text-ink-400">Parent or guardian</legend>
        <Field label="Your name"><input name="parentName" required minLength={2} maxLength={80} className="input" autoComplete="name" /></Field>
        <Field label="Email"><input name="email" type="email" required className="input" autoComplete="email" /></Field>
        <Field label="Password" hint="At least 8 characters."><input name="password" type="password" required minLength={8} className="input" autoComplete="new-password" /></Field>
      </fieldset>
      <fieldset className="space-y-4 border-t border-ink-100 pt-4">
        <legend className="text-xs font-black uppercase tracking-wide text-ink-400">First learner</legend>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Child's first name"><input name="learnerName" required maxLength={60} className="input" /></Field>
          <Field label="Grade"><GradeSelect /></Field>
        </div>
      </fieldset>
      <label className="flex items-start gap-3 rounded-xl bg-ink-50 p-3 text-sm text-ink-600">
        <input type="checkbox" name="consent" required className="mt-1 h-4 w-4 accent-brand-600" />
        <span>
          I am the parent or legal guardian of this learner and I consent to The Coding Science storing their name, grade and
          learning progress as described in the <Link href="/privacy" className="font-bold underline">Privacy Policy</Link>.
        </span>
      </label>
      <ErrorText error={error} />
      <button className="btn-primary w-full" disabled={pending}>{pending ? "Creating account…" : "Create free account"}</button>
    </form>
  );
}

export function LoginForm({ next }: { next?: string }) {
  const router = useRouter();
  const { pending, error, run } = useSubmit();
  return (
    <form
      className="space-y-4"
      onSubmit={(e) => {
        e.preventDefault();
        const d = formData(e);
        run(async () => {
          await postJson("/api/auth/login", d);
          router.push(safeNext(next, "/dashboard"));
          router.refresh();
        });
      }}
    >
      <Field label="Email"><input name="email" type="email" required className="input" autoComplete="email" /></Field>
      <Field label="Password"><input name="password" type="password" required className="input" autoComplete="current-password" /></Field>
      <div className="text-right text-sm"><Link href="/forgot-password" className="font-bold text-brand-700 hover:underline">Forgot password?</Link></div>
      <ErrorText error={error} />
      <button className="btn-primary w-full" disabled={pending}>{pending ? "Logging in…" : "Log in"}</button>
    </form>
  );
}

export function ForgotPasswordForm() {
  const { pending, error, run } = useSubmit();
  const [sent, setSent] = useState(false);
  if (sent) {
    return (
      <p className="rounded-xl bg-mint-soft p-4 font-semibold text-mint-700">
        If an account exists for that email, a reset link is on its way. Check your inbox (and spam folder).
      </p>
    );
  }
  return (
    <form
      className="space-y-4"
      onSubmit={(e) => {
        e.preventDefault();
        const d = formData(e);
        run(async () => {
          await postJson("/api/auth/forgot", d);
          setSent(true);
        });
      }}
    >
      <Field label="Email"><input name="email" type="email" required className="input" autoComplete="email" /></Field>
      <ErrorText error={error} />
      <button className="btn-primary w-full" disabled={pending}>{pending ? "Sending…" : "Send reset link"}</button>
    </form>
  );
}

export function ResetPasswordForm({ token }: { token: string }) {
  const router = useRouter();
  const { pending, error, run } = useSubmit();
  return (
    <form
      className="space-y-4"
      onSubmit={(e) => {
        e.preventDefault();
        const d = formData(e);
        run(async () => {
          if (d.password !== d.confirm) throw new Error("The two passwords don't match.");
          await postJson("/api/auth/reset", { token, password: d.password });
          router.push("/dashboard");
          router.refresh();
        });
      }}
    >
      <Field label="New password" hint="At least 8 characters."><input name="password" type="password" required minLength={8} className="input" autoComplete="new-password" /></Field>
      <Field label="Confirm password"><input name="confirm" type="password" required minLength={8} className="input" autoComplete="new-password" /></Field>
      <ErrorText error={error} />
      <button className="btn-primary w-full" disabled={pending}>{pending ? "Saving…" : "Set new password"}</button>
    </form>
  );
}

export function AddLearnerForm() {
  const router = useRouter();
  const { pending, error, run } = useSubmit();
  const [open, setOpen] = useState(false);
  if (!open) return <button className="btn-ghost w-full" onClick={() => setOpen(true)}>＋ Add a learner</button>;
  return (
    <form
      className="space-y-3"
      onSubmit={(e) => {
        e.preventDefault();
        const form = e.currentTarget;
        const d = formData(e);
        run(async () => {
          await postJson("/api/learners", d);
          form.reset();
          setOpen(false);
          router.refresh();
        });
      }}
    >
      <Field label="First name"><input name="name" required maxLength={60} className="input" /></Field>
      <Field label="Grade"><GradeSelect /></Field>
      <ErrorText error={error} />
      <div className="flex gap-2">
        <button type="button" className="btn-ghost flex-1" onClick={() => setOpen(false)}>Cancel</button>
        <button className="btn-primary flex-1" disabled={pending}>{pending ? "Adding…" : "Add"}</button>
      </div>
    </form>
  );
}

export function LearnerSwitcher({
  learners,
  activeId,
}: {
  learners: { id: string; name: string; avatar: string; grade: number }[];
  activeId: string | null;
}) {
  const router = useRouter();
  const { pending, error, run } = useSubmit();
  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {learners.map((l) => {
          const active = l.id === activeId;
          return (
            <button
              key={l.id}
              disabled={pending || active}
              aria-pressed={active}
              onClick={() =>
                run(async () => {
                  await postJson("/api/learners", { learnerId: l.id }, "PUT");
                  router.refresh();
                })
              }
              className={`flex items-center gap-2 rounded-2xl border-2 px-3 py-2 text-left transition ${
                active ? "border-brand-500 bg-brand-soft" : "border-ink-200 bg-white hover:border-brand-300"
              }`}
            >
              <span className="text-2xl">{l.avatar}</span>
              <span>
                <span className="block text-sm font-black text-ink-800">{l.name}</span>
                <span className="block text-xs font-semibold text-ink-500">Grade {l.grade}</span>
              </span>
            </button>
          );
        })}
      </div>
      <ErrorText error={error} />
    </div>
  );
}

export function VerifyForm({ initial = "" }: { initial?: string }) {
  const router = useRouter();
  const [code, setCode] = useState(initial);
  return (
    <form
      className="flex flex-col gap-2 sm:flex-row"
      onSubmit={(e) => {
        e.preventDefault();
        const clean = code.trim().toUpperCase();
        if (clean) router.push(`/certificates/${encodeURIComponent(clean)}`);
      }}
    >
      <label className="sr-only" htmlFor="cert-code">Certificate ID</label>
      <input
        id="cert-code"
        value={code}
        onChange={(e) => setCode(e.target.value)}
        placeholder="TCS-ABCD-EFGH"
        className="input flex-1 font-mono uppercase"
        required
        autoComplete="off"
      />
      <button className="btn-primary">Verify</button>
    </form>
  );
}

export function ClaimCertificateButton({ courseSlug }: { courseSlug: string }) {
  const router = useRouter();
  const { pending, error, run } = useSubmit();
  return (
    <div>
      <button
        className="btn-primary"
        disabled={pending}
        onClick={() =>
          run(async () => {
            const { code } = await postJson("/api/certificates", { courseSlug });
            router.push(`/certificates/${code}?new=1`);
          })
        }
      >
        {pending ? "Issuing…" : "🎓 Claim your certificate"}
      </button>
      <ErrorText error={error} />
    </div>
  );
}

export function DeleteAccountForm() {
  const router = useRouter();
  const { pending, error, run } = useSubmit();
  return (
    <form
      className="space-y-4"
      onSubmit={(e) => {
        e.preventDefault();
        const d = formData(e);
        run(async () => {
          if (!window.confirm("Delete this account and all learner data forever? This cannot be undone.")) return;
          await postJson("/api/account", d, "DELETE");
          router.push("/?deleted=1");
          router.refresh();
        });
      }}
    >
      <Field label="Your password"><input name="password" type="password" required className="input" autoComplete="current-password" /></Field>
      <Field label='Type DELETE to confirm'><input name="confirm" required pattern="DELETE" className="input font-mono" autoComplete="off" /></Field>
      <ErrorText error={error} />
      <button className="w-full rounded-xl border-2 border-ink-900 bg-rose-600 px-5 py-3 font-black text-white transition hover:bg-rose-700 disabled:opacity-60" disabled={pending}>
        {pending ? "Deleting…" : "Permanently delete account"}
      </button>
    </form>
  );
}

export function ConfirmConsentForm({ token }: { token: string }) {
  const router = useRouter();
  const { pending, error, run } = useSubmit();
  const [done, setDone] = useState(false);
  if (done) {
    return (
      <div className="space-y-4 text-center">
        <p className="text-4xl">✅</p>
        <p className="font-bold text-ink-900">Thank you. Consent confirmed, and progress will now be saved.</p>
        <Link href="/dashboard" className="btn-primary">Go to the dashboard</Link>
      </div>
    );
  }
  return (
    <div className="space-y-4">
      <p className="text-ink-700">
        I am the parent or legal guardian of the learner on this account. I have read the{" "}
        <Link href="/privacy" className="font-bold text-brand-700 underline">privacy policy</Link> and agree that The
        Coding Science may store my child&apos;s first name, grade, lesson progress and certificates to run the course.
        I can delete the account at any time.
      </p>
      <ErrorText error={error} />
      <button
        className="btn-primary w-full"
        disabled={pending}
        onClick={() =>
          run(async () => {
            await postJson("/api/auth/verify-email", { token });
            setDone(true);
            router.refresh();
          })
        }
      >
        {pending ? "Confirming…" : "I confirm"}
      </button>
    </div>
  );
}

export function ResendConsentButton() {
  const { pending, error, run } = useSubmit();
  const [sent, setSent] = useState(false);
  if (sent) return <span className="font-bold">Sent. Check your inbox (and spam folder).</span>;
  return (
    <>
      <button
        className="font-bold underline disabled:opacity-60"
        disabled={pending}
        onClick={() => run(async () => { await postJson("/api/auth/resend-verification", {}); setSent(true); })}
      >
        {pending ? "Sending…" : "Resend the email"}
      </button>
      {error && <span className="ml-2 font-semibold text-rose-700">{error}</span>}
    </>
  );
}
