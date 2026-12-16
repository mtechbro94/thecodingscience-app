import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { findLesson, getCourse, isAuthored, isFreeModule } from "@/content";
import { getCurrentUser } from "@/lib/auth";
import { hasActivePass } from "@/lib/access";
import { isAndroidApp } from "@/lib/platform";
import { LessonPlayer } from "@/components/lesson/LessonPlayer";

type Params = { slug: string; lesson: string };

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug, lesson } = await params;
  const course = getCourse(slug);
  const found = course && findLesson(course, lesson);
  if (!course || !found) return {};
  return { title: `${found.lesson.title} · ${course.title}` };
}

export default async function LessonPage({ params }: { params: Promise<Params> }) {
  const { slug, lesson: lessonSlug } = await params;
  const course = getCourse(slug);
  const found = course && findLesson(course, lessonSlug);
  if (!course || !found) notFound();

  const { lesson, moduleIndex, next } = found;
  const courseHref = `/courses/${course.slug}`;
  const [user, inApp] = await Promise.all([getCurrentUser(), isAndroidApp()]);
  const free = isFreeModule(moduleIndex);
  const unlocked = free || (await hasActivePass(user?.parent.id));
  const nextHref = next && isAuthored(next) ? `${courseHref}/${next.slug}` : null;

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <nav className="mb-2 text-sm font-bold text-ink-500">
        <Link href={courseHref} className="hover:text-ink-800">← {course.emoji} {course.title}</Link>
      </nav>
      <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2">
        <h1 className="text-2xl font-black text-ink-900 sm:text-3xl">{lesson.title}</h1>
        <span className="text-sm font-bold text-ink-400">
          Module {moduleIndex + 1} · {lesson.minutes} min {free && <span className="ml-1 rounded-full bg-mint-soft px-2 py-0.5 text-xs text-mint-700">FREE</span>}
        </span>
      </div>

      {!isAuthored(lesson) ? (
        <Gate emoji="🛠️" title="This lesson is in production" text="Our team is animating it right now. Check back soon!">
          <Link href={courseHref} className="btn-ghost">Back to course</Link>
        </Gate>
      ) : !unlocked ? (
        <Gate
          emoji="🔒"
          title="Unlock the full course"
          text={
            inApp
              ? "You've reached the end of the free module. Families with a pass on their account can log in to unlock every lesson."
              : "You've reached the end of the free module. A pass unlocks every lesson in every course for the whole family."
          }
        >
          {inApp ? (
            !user && <Link href={`/login?next=${encodeURIComponent(`${courseHref}/${lesson.slug}`)}`} className="btn-primary">Log in</Link>
          ) : (
            <Link href={user ? "/pricing" : `/signup?next=${encodeURIComponent("/pricing")}`} className="btn-primary">See passes</Link>
          )}
          <Link href={courseHref} className="btn-ghost">Back to course</Link>
        </Gate>
      ) : (
        <LessonPlayer
          courseSlug={course.slug}
          lessonSlug={lesson.slug}
          steps={lesson.steps!}
          nextHref={nextHref}
          courseHref={courseHref}
          canSave={!!user?.learner && !!user.parent.emailVerifiedAt}
          needsConsent={!!user && !user.parent.emailVerifiedAt}
        />
      )}
    </div>
  );
}

function Gate({ emoji, title, text, children }: { emoji: string; title: string; text: string; children: React.ReactNode }) {
  return (
    <div className="card p-10 text-center">
      <div className="text-6xl">{emoji}</div>
      <h2 className="mt-4 text-2xl font-black text-ink-900">{title}</h2>
      <p className="mx-auto mt-2 max-w-md text-ink-600">{text}</p>
      <div className="mt-6 flex flex-wrap justify-center gap-2">{children}</div>
    </div>
  );
}
