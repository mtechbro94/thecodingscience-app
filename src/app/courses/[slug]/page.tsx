import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { allLessons, getCourse, isAuthored, isFreeModule, lessonCount } from "@/content";
import { getBand } from "@/content/bands";
import { getCurrentUser } from "@/lib/auth";
import { hasActivePass } from "@/lib/access";
import { courseProgress } from "@/lib/progress";
import { db } from "@/lib/db";
import { ClaimCertificateButton } from "@/components/forms";
import { siteUrl } from "@/lib/certificate";

type Params = { slug: string };

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const course = getCourse((await params).slug);
  if (!course) return {};
  return { title: course.title, description: course.tagline };
}

export default async function CoursePage({ params }: { params: Promise<Params> }) {
  const course = getCourse((await params).slug);
  if (!course) notFound();

  const band = getBand(course.band);
  const user = await getCurrentUser();
  const [progress, pass, cert] = await Promise.all([
    courseProgress(user?.learner?.id, course),
    hasActivePass(user?.parent.id),
    user?.learner
      ? db.certificate.findUnique({ where: { learnerId_courseSlug: { learnerId: user.learner.id, courseSlug: course.slug } } })
      : null,
  ]);

  const lessons = allLessons(course);
  const authored = lessons.filter(isAuthored).length;
  const firstLesson = lessons.find(isAuthored);
  const startSlug = progress.nextLessonSlug ?? firstLesson?.slug;
  const started = progress.completed > 0;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: course.title,
    description: course.tagline,
    provider: { "@type": "Organization", name: "The Coding Science", sameAs: siteUrl() },
    educationalLevel: `Grades ${band.grades[0]}-${band.grades[1]}`,
  };

  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-[1fr_320px]">
          <div>
            <nav className="text-sm font-bold text-slate-500">
              <Link href="/courses" className="hover:text-slate-800">Courses</Link> /{" "}
              <Link href={`/courses?band=${band.id}`} className="hover:text-slate-800">{band.name}</Link>
            </nav>
            <div className="mt-4 text-6xl">{course.emoji}</div>
            <h1 className="mt-3 text-4xl font-black text-slate-900">{course.title}</h1>
            <p className="mt-2 text-lg text-slate-600">{course.tagline}</p>
            <div className="mt-4 flex flex-wrap gap-2 text-sm font-bold">
              <span className={`rounded-full border px-3 py-1 ${band.soft}`}>{band.emoji} Grades {band.grades[0]}–{band.grades[1]}</span>
              <span className="rounded-full border border-slate-200 px-3 py-1 text-slate-600">{course.track}</span>
              <span className="rounded-full border border-slate-200 px-3 py-1 text-slate-600">{lessonCount(course)} lessons · {course.hours}h</span>
            </div>
          </div>

          <aside className="card h-fit p-6">
            {user?.learner && (
              <>
                <p className="text-sm font-bold text-slate-500">{user.learner.avatar} {user.learner.name}&apos;s progress</p>
                <div className="mt-2 h-3 overflow-hidden rounded-full bg-slate-100">
                  <div className="h-full rounded-full bg-emerald-500" style={{ width: `${Math.round(progress.ratio * 100)}%` }} />
                </div>
                <p className="mt-1 text-sm text-slate-500">{progress.completed} of {progress.total} lessons</p>
              </>
            )}
            <div className="mt-4 space-y-3">
              {cert ? (
                <Link href={`/certificates/${cert.code}`} className="btn-primary w-full">🎓 View certificate</Link>
              ) : progress.finished ? (
                <ClaimCertificateButton courseSlug={course.slug} />
              ) : startSlug ? (
                <Link href={`/courses/${course.slug}/${startSlug}`} className="btn-primary w-full">
                  {started ? "Continue ▶" : "Start free lesson ▶"}
                </Link>
              ) : (
                <p className="rounded-xl bg-amber-50 p-3 text-sm font-semibold text-amber-900">This course is in production. Lessons arrive soon!</p>
              )}
              {!pass && (
                <p className="text-xs text-slate-500">
                  Module 1 is free. <Link href="/pricing" className="font-bold text-brand-700 underline">Get a pass</Link> to unlock everything.
                </p>
              )}
              {authored < lessons.length && (
                <p className="text-xs text-slate-500">{authored} of {lessons.length} lessons are live. Certificates open once the full course is released.</p>
              )}
            </div>
          </aside>
        </div>
      </section>

      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-[1fr_320px]">
        <section>
          <h2 className="text-2xl font-black text-slate-900">Course outline</h2>
          <ol className="mt-5 space-y-4">
            {course.modules.map((m, mi) => {
              const free = isFreeModule(mi);
              return (
                <li key={m.title} className="card overflow-hidden">
                  <div className="flex items-center justify-between gap-3 border-b border-slate-100 bg-slate-50 px-5 py-3">
                    <h3 className="font-black text-slate-800">Module {mi + 1}: {m.title}</h3>
                    {free ? (
                      <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-black text-emerald-800">FREE</span>
                    ) : !pass ? (
                      <span className="rounded-full bg-slate-200 px-2.5 py-0.5 text-xs font-black text-slate-600">🔒 PASS</span>
                    ) : null}
                  </div>
                  <ul className="divide-y divide-slate-100">
                    {m.lessons.map((l) => {
                      const ready = isAuthored(l);
                      const done = progress.done.has(l.slug);
                      const row = (
                        <>
                          <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full text-sm font-black ${done ? "bg-emerald-500 text-white" : "bg-slate-100 text-slate-400"}`}>
                            {done ? "✓" : ready ? "▶" : "…"}
                          </span>
                          <span className="flex-1 font-semibold">{l.title}</span>
                          <span className="text-xs font-bold text-slate-400">{ready ? `${l.minutes} min` : "In production"}</span>
                        </>
                      );
                      return (
                        <li key={l.slug}>
                          {ready ? (
                            <Link href={`/courses/${course.slug}/${l.slug}`} className="flex items-center gap-3 px-5 py-3 text-slate-700 hover:bg-brand-50">{row}</Link>
                          ) : (
                            <div className="flex items-center gap-3 px-5 py-3 text-slate-400">{row}</div>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </li>
              );
            })}
          </ol>
        </section>

        <aside className="space-y-4">
          <div className="card p-6">
            <h2 className="font-black text-slate-900">What you&apos;ll learn</h2>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              {course.outcomes.map((o) => (
                <li key={o} className="flex gap-2"><span className="text-emerald-500">✔</span>{o}</li>
              ))}
            </ul>
          </div>
          <div className="card p-6">
            <h2 className="font-black text-slate-900">🛠️ Final project</h2>
            <p className="mt-2 text-sm text-slate-600">{course.project}</p>
          </div>
        </aside>
      </div>
    </div>
  );
}
