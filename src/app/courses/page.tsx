import type { Metadata } from "next";
import Link from "next/link";
import { BANDS } from "@/content/bands";
import { COURSES } from "@/content";
import type { BandId, Track } from "@/content/types";
import { CourseCard } from "@/components/CourseCard";
import { getCurrentUser } from "@/lib/auth";
import { progressByCourse, summarise } from "@/lib/progress";

export const metadata: Metadata = {
  title: "All courses",
  description: "Coding, problem solving, web, data science, machine learning and AI courses for grades 5 to 12.",
};

type Search = { band?: string; track?: string };

export default async function CoursesPage({ searchParams }: { searchParams: Promise<Search> }) {
  const { band, track } = await searchParams;
  const activeBand = BANDS.find((b) => b.id === band)?.id;
  const tracks = [...new Set(COURSES.map((c) => c.track))];
  const activeTrack = tracks.find((t) => t === track);

  const user = await getCurrentUser();
  const progress = user?.learner ? await progressByCourse(user.learner.id) : null;

  const filtered = COURSES.filter((c) => (!activeBand || c.band === activeBand) && (!activeTrack || c.track === activeTrack));
  const bands = BANDS.filter((b) => !activeBand || b.id === activeBand);

  const href = (b?: BandId, t?: Track) => {
    const p = new URLSearchParams();
    if (b) p.set("band", b);
    if (t) p.set("track", t);
    const q = p.toString();
    return q ? `/courses?${q}` : "/courses";
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="text-4xl font-black text-slate-900">All courses</h1>
      <p className="mt-2 text-slate-600">Pick a grade band or a topic. The first module of every course is free.</p>

      <nav aria-label="Filter by grade" className="mt-8 flex flex-wrap gap-2">
        <Chip href={href(undefined, activeTrack)} active={!activeBand}>All grades</Chip>
        {BANDS.map((b) => (
          <Chip key={b.id} href={href(b.id, activeTrack)} active={activeBand === b.id}>
            {b.emoji} {b.name} · {b.grades[0]}–{b.grades[1]}
          </Chip>
        ))}
      </nav>
      <nav aria-label="Filter by topic" className="mt-3 flex flex-wrap gap-2">
        <Chip href={href(activeBand)} active={!activeTrack} small>All topics</Chip>
        {tracks.map((t) => (
          <Chip key={t} href={href(activeBand, t)} active={activeTrack === t} small>{t}</Chip>
        ))}
      </nav>

      {filtered.length === 0 && (
        <div className="card mt-10 p-10 text-center">
          <p className="text-4xl">🔍</p>
          <p className="mt-2 font-bold text-slate-700">No courses match those filters yet.</p>
          <Link href="/courses" className="btn-ghost mt-4">Clear filters</Link>
        </div>
      )}

      {bands.map((b) => {
        const list = filtered.filter((c) => c.band === b.id);
        if (!list.length) return null;
        return (
          <section key={b.id} className="mt-12">
            <div className="flex items-baseline gap-3">
              <h2 className="text-2xl font-black text-slate-900">{b.emoji} {b.name}</h2>
              <span className="text-sm font-bold text-slate-500">Grades {b.grades[0]}–{b.grades[1]}</span>
            </div>
            <p className="mt-1 max-w-3xl text-sm text-slate-600">{b.pitch}</p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {list.map((c) => {
                const done = progress?.get(c.slug);
                return <CourseCard key={c.slug} course={c} progress={done ? summarise(c, done).ratio : undefined} />;
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}

function Chip({ href, active, children, small }: { href: string; active: boolean; children: React.ReactNode; small?: boolean }) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={`rounded-full border font-bold transition ${small ? "px-3 py-1 text-xs" : "px-4 py-2 text-sm"} ${
        active ? "border-brand-600 bg-brand-600 text-white" : "border-slate-200 bg-white text-slate-600 hover:border-brand-300"
      }`}
    >
      {children}
    </Link>
  );
}
