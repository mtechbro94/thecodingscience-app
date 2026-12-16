import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { getActivePass } from "@/lib/access";
import { db } from "@/lib/db";
import { isAndroidApp } from "@/lib/platform";
import { MAX_LEARNERS, PLANS, formatINR, type PlanId } from "@/lib/plans";
import { progressByCourse, summarise } from "@/lib/progress";
import { COURSES, coursesForBand, getCourse } from "@/content";
import { bandForGrade } from "@/content/bands";
import { CourseCard } from "@/components/CourseCard";
import { AddLearnerForm, LearnerSwitcher, ResendConsentButton } from "@/components/forms";

export const metadata: Metadata = { title: "Dashboard", robots: { index: false } };

const fmtDate = (d: Date) => d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

export default async function DashboardPage({ searchParams }: { searchParams: Promise<{ welcome?: string; paid?: string }> }) {
  const user = await getCurrentUser();
  if (!user) redirect("/login?next=/dashboard");
  const { welcome, paid } = await searchParams;
  const { parent, learner } = user;
  const inApp = await isAndroidApp();

  const [pass, purchases, certificates, progress] = await Promise.all([
    getActivePass(parent.id),
    db.purchase.findMany({ where: { parentId: parent.id, status: "PAID" }, orderBy: { createdAt: "desc" }, take: 10 }),
    learner ? db.certificate.findMany({ where: { learnerId: learner.id }, orderBy: { issuedAt: "desc" } }) : [],
    learner ? progressByCourse(learner.id) : new Map<string, Set<string>>(),
  ]);

  const inProgress = COURSES.map((c) => ({ c, p: summarise(c, progress.get(c.slug)) })).filter(({ p }) => p.completed > 0);
  const band = learner ? bandForGrade(learner.grade) : null;
  const recommended = band ? coursesForBand(band.id).filter((c) => !progress.has(c.slug)) : [];

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      {welcome && <Banner tone="emerald">🎉 Welcome to The Coding Science! Pick a course below to start your first free lesson.</Banner>}
      {!parent.emailVerifiedAt && (
        <Banner tone="sun">
          📧 One more step: we emailed <strong>{parent.email}</strong> a link to confirm you&apos;re the parent or guardian.
          Lessons work now, but progress and certificates are only saved after you confirm. <ResendConsentButton />
        </Banner>
      )}
      {paid && <Banner tone="emerald">✅ Payment successful. Every lesson is now unlocked. Happy learning!</Banner>}

      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-bold text-ink-500">Hi {parent.name.split(" ")[0]} 👋</p>
          <h1 className="text-3xl font-black text-ink-900">
            {learner ? <>{learner.avatar} {learner.name}&apos;s learning</> : "Your family dashboard"}
          </h1>
        </div>
        <PassBadge validUntil={pass?.validUntil ?? null} inApp={inApp} />
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_300px]">
        <div className="space-y-10">
          {!learner && (
            <div className="card p-8 text-center">
              <p className="text-4xl">🧒</p>
              <p className="mt-2 font-bold text-ink-700">Add a learner profile to start tracking progress.</p>
            </div>
          )}

          {learner && (
            <section>
              <h2 className="text-xl font-black text-ink-900">Continue learning</h2>
              {inProgress.length === 0 ? (
                <p className="card mt-4 p-6 text-ink-600">No lessons finished yet. Start with a recommended course below!</p>
              ) : (
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  {inProgress.map(({ c, p }) => (
                    <div key={c.slug} className="card p-5">
                      <div className="flex items-center gap-3">
                        <span className="text-3xl">{c.emoji}</span>
                        <div className="flex-1">
                          <p className="font-black text-ink-900">{c.title}</p>
                          <p className="text-xs font-bold text-ink-500">{p.completed}/{p.total} lessons</p>
                        </div>
                      </div>
                      <div className="mt-3 h-2 overflow-hidden rounded-full bg-ink-100">
                        <div className="h-full rounded-full bg-mint-300" style={{ width: `${Math.round(p.ratio * 100)}%` }} />
                      </div>
                      <Link
                        href={p.nextLessonSlug ? `/courses/${c.slug}/${p.nextLessonSlug}` : `/courses/${c.slug}`}
                        className="btn-primary mt-4 w-full !py-2 text-sm"
                      >
                        {p.finished ? "View course" : p.nextLessonSlug ? "Continue ▶" : "See what's next"}
                      </Link>
                    </div>
                  ))}
                </div>
              )}
            </section>
          )}

          {learner && (
            <section>
              <h2 className="text-xl font-black text-ink-900">🎓 Certificates</h2>
              {certificates.length === 0 ? (
                <p className="card mt-4 p-6 text-ink-600">Finish every lesson in a course to earn a verifiable certificate.</p>
              ) : (
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {certificates.map((c) => (
                    <li key={c.id} className="card flex items-center gap-4 p-4">
                      <span className="text-3xl">{getCourse(c.courseSlug)?.emoji ?? "🎓"}</span>
                      <div className="flex-1">
                        <p className="font-black text-ink-900">{c.courseTitle}</p>
                        <p className="font-mono text-xs text-ink-500">{c.code} · {fmtDate(c.issuedAt)}</p>
                      </div>
                      <Link href={`/certificates/${c.code}`} className="btn-ghost !px-3 !py-1.5 text-sm">View</Link>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          )}

          {band && recommended.length > 0 && (
            <section>
              <h2 className="text-xl font-black text-ink-900">Recommended for Grade {learner!.grade} · {band.emoji} {band.name}</h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {recommended.map((c) => <CourseCard key={c.slug} course={c} />)}
              </div>
            </section>
          )}
        </div>

        <aside className="space-y-6">
          <div className="card p-5">
            <h2 className="font-black text-ink-900">Learners</h2>
            <p className="text-xs text-ink-500">Tap a profile to switch. Up to {MAX_LEARNERS} per family.</p>
            <div className="mt-4">
              <LearnerSwitcher
                learners={parent.learners.map((l) => ({ id: l.id, name: l.name, avatar: l.avatar, grade: l.grade }))}
                activeId={learner?.id ?? null}
              />
            </div>
            {parent.emailVerifiedAt && parent.learners.length < MAX_LEARNERS && <div className="mt-4"><AddLearnerForm /></div>}
          </div>

          <div className="card p-5">
            <h2 className="font-black text-ink-900">Billing</h2>
            {purchases.length === 0 ? (
              <p className="mt-2 text-sm text-ink-600">You&apos;re on the free plan.</p>
            ) : (
              <ul className="mt-3 divide-y divide-ink-100 text-sm">
                {purchases.map((p) => (
                  <li key={p.id} className="flex justify-between py-2">
                    <span>
                      <span className="block font-bold text-ink-700">{PLANS[p.plan as PlanId]?.name ?? p.plan}</span>
                      <span className="text-xs text-ink-500">{fmtDate(p.createdAt)}{p.validUntil ? ` → ${fmtDate(p.validUntil)}` : ""}</span>
                    </span>
                    <span className="font-bold text-ink-700">{formatINR(p.amount)}</span>
                  </li>
                ))}
              </ul>
            )}
            {!inApp && <Link href="/pricing" className="btn-ghost mt-4 w-full !py-2 text-sm">{pass ? "Add more time" : "Upgrade"}</Link>}
          </div>

          <div className="card p-5 text-sm text-ink-600">
            <p className="font-black text-ink-900">Account</p>
            <p className="mt-1">{parent.email}</p>
            <Link href="/forgot-password" className="mt-2 block font-bold text-brand-700 hover:underline">Change password</Link>
            <Link href="/delete-account" className="mt-2 block font-bold text-rose-700 hover:underline">Delete account</Link>
          </div>
        </aside>
      </div>
    </div>
  );
}

function PassBadge({ validUntil, inApp }: { validUntil: Date | null; inApp: boolean }) {
  if (!validUntil) {
    if (inApp) {
      return <span className="rounded-full border border-sun-300 bg-sun-soft px-4 py-2 text-sm font-bold text-ink-900">Free plan</span>;
    }
    return (
      <Link href="/pricing" className="rounded-full border border-sun-300 bg-sun-soft px-4 py-2 text-sm font-bold text-ink-900 hover:bg-sun-soft">
        Free plan · Unlock all courses →
      </Link>
    );
  }
  return (
    <span className="rounded-full border border-mint-200 bg-mint-soft px-4 py-2 text-sm font-bold text-mint-700">
      ✨ Pass active until {fmtDate(validUntil)}
    </span>
  );
}

function Banner({ children, tone }: { children: React.ReactNode; tone: "emerald" | "sun" }) {
  return <div className={`mb-6 rounded-xl p-4 font-semibold ${tone === "emerald" ? "bg-mint-soft text-mint-700" : "bg-sun-soft text-ink-900"}`}>{children}</div>;
}
