import Link from "next/link";
import { BANDS } from "@/content/bands";
import { COURSES, coursesForBand, getCourse } from "@/content";
import { CourseCard } from "@/components/CourseCard";
import { PLANS, formatINR } from "@/lib/plans";

const FEATURED = ["think-like-a-coder", "python-quest", "agentic-ai-lab"];

const HOW = [
  { emoji: "🎬", title: "Watch", text: "Short animated stories explain each idea with robots, recipes and games." },
  { emoji: "🧩", title: "Try", text: "Quizzes and puzzles check understanding straight away, with friendly explanations." },
  { emoji: "💻", title: "Code", text: "Write real Python right in the browser. No installs, instant feedback." },
  { emoji: "🎓", title: "Earn", text: "Finish a course to earn a certificate anyone can verify online." },
];

export default function HomePage() {
  const featured = FEATURED.map(getCourse).filter((c) => c !== undefined);
  const tracks = new Set(COURSES.map((c) => c.track)).size;

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-50 to-slate-50">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 md:grid-cols-2 md:py-24">
          <div>
            <p className="inline-block rounded-full bg-white px-3 py-1 text-sm font-bold text-brand-700 shadow-sm">For grades 5–12 🇮🇳</p>
            <h1 className="mt-4 text-4xl font-black leading-tight text-slate-900 sm:text-5xl">
              Coding &amp; AI that kids <span className="text-brand-600">actually enjoy</span>.
            </h1>
            <p className="mt-4 max-w-lg text-lg text-slate-600">
              Animated, hands-on courses take learners from their first algorithm to building AI agents, one small step at a time.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/signup" className="btn-primary px-6 py-3 text-lg">Start free</Link>
              <Link href="/courses" className="btn-ghost px-6 py-3 text-lg">Browse courses</Link>
            </div>
            <p className="mt-3 text-sm text-slate-500">The first module of every course is free. No card needed.</p>
          </div>
          <div className="relative mx-auto aspect-square w-full max-w-sm" aria-hidden>
            <div className="absolute inset-6 rounded-[2.5rem] bg-white shadow-xl" />
            <span className="anim-bounce absolute left-[38%] top-[30%] text-8xl">🤖</span>
            <span className="anim-float absolute left-[10%] top-[12%] text-5xl">🐍</span>
            <span className="anim-float absolute right-[10%] top-[18%] text-5xl" style={{ animationDelay: "0.8s" }}>🧠</span>
            <span className="anim-pulse absolute bottom-[14%] left-[16%] text-5xl">🧩</span>
            <span className="anim-wiggle absolute bottom-[12%] right-[14%] text-5xl">🚀</span>
            <code className="absolute bottom-[34%] left-1/2 -translate-x-1/2 rounded-lg bg-slate-900 px-3 py-1.5 font-mono text-sm text-emerald-300">
              print(&quot;Hello!&quot;)
            </code>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="mx-auto -mt-6 max-w-4xl px-4">
        <div className="card grid grid-cols-3 divide-x divide-slate-100 py-5 text-center">
          <Stat value={`${COURSES.length}`} label="courses" />
          <Stat value={`${tracks}`} label="learning tracks" />
          <Stat value="4" label="age bands" />
        </div>
      </section>

      {/* How it works */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-center text-3xl font-black text-slate-900">How every lesson works</h2>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {HOW.map((h, i) => (
            <div key={h.title} className="card p-6">
              <div className="text-4xl">{h.emoji}</div>
              <p className="mt-3 text-xs font-black uppercase tracking-wide text-brand-600">Step {i + 1}</p>
              <h3 className="text-xl font-black text-slate-900">{h.title}</h3>
              <p className="mt-1 text-sm text-slate-600">{h.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Bands */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-center text-3xl font-black text-slate-900">A path for every grade</h2>
          <p className="mx-auto mt-2 max-w-2xl text-center text-slate-600">Courses grow with the learner, from puzzles and stories to real machine learning.</p>
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {BANDS.map((b) => (
              <Link key={b.id} href={`/courses?band=${b.id}`} className={`group rounded-2xl border p-6 transition hover:-translate-y-0.5 hover:shadow-md ${b.soft}`}>
                <div className="text-4xl">{b.emoji}</div>
                <h3 className="mt-3 text-xl font-black">{b.name}</h3>
                <p className="text-sm font-bold opacity-80">Grades {b.grades[0]}–{b.grades[1]}</p>
                <p className="mt-2 text-sm">{b.pitch}</p>
                <p className="mt-4 text-sm font-black group-hover:underline">{coursesForBand(b.id).length} courses →</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-3xl font-black text-slate-900">Start with these</h2>
          <Link href="/courses" className="font-bold text-brand-700 hover:underline">All courses →</Link>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {featured.map((c) => <CourseCard key={c.slug} course={c} />)}
        </div>
      </section>

      {/* Certificate + pricing teaser */}
      <section className="mx-auto grid max-w-6xl gap-6 px-4 pb-8 md:grid-cols-2">
        <div className="card p-8">
          <div className="text-4xl">🎓</div>
          <h2 className="mt-3 text-2xl font-black text-slate-900">Certificates that can be checked</h2>
          <p className="mt-2 text-slate-600">
            Every certificate has a unique ID. Schools, colleges and parents can confirm it in seconds on our verification page.
          </p>
          <Link href="/verify" className="btn-ghost mt-6">Verify a certificate</Link>
        </div>
        <div className="card bg-brand-600 p-8 text-white">
          <div className="text-4xl">✨</div>
          <h2 className="mt-3 text-2xl font-black">One pass. Every course.</h2>
          <p className="mt-2 text-brand-100">
            From {formatINR(PLANS.monthly.amount)}/month, or {formatINR(PLANS.yearly.amount)}/year for up to 4 learners in one family.
          </p>
          <Link href="/pricing" className="mt-6 inline-flex rounded-xl bg-white px-5 py-2.5 font-bold text-brand-700 hover:bg-brand-50">See pricing</Link>
        </div>
      </section>
    </>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <p className="text-3xl font-black text-brand-600">{value}</p>
      <p className="text-sm font-semibold text-slate-500">{label}</p>
    </div>
  );
}
