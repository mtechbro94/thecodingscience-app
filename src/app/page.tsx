import Link from "next/link";
import { ArrowRight, Award, BadgeCheck, Clapperboard, Code2, Puzzle, ShieldCheck, Sparkles } from "lucide-react";
import { BANDS } from "@/content/bands";
import { COURSES, coursesForBand, getCourse } from "@/content";
import { CourseCard } from "@/components/CourseCard";
import { LogoMark, Mascot, Sparkle, Squiggle } from "@/components/brand";
import { Marquee } from "@/components/ui/marquee";
import { DotPattern } from "@/components/ui/dot-pattern";
import { PLANS, formatINR } from "@/lib/plans";
import { cn } from "@/lib/utils";
import { isAndroidApp } from "@/lib/platform";

const FEATURED = ["think-like-a-coder", "python-quest", "agentic-ai-lab"];

const TOPICS = ["Algorithms", "Python", "Web design", "Data science", "Machine learning", "Deep learning", "Generative AI", "AI agents", "Problem solving", "Game coding"];

const HOW = [
  { icon: Clapperboard, title: "Watch", text: "Short animated stories spark each idea with robots, recipes and games.", tile: "bg-sun-source" },
  { icon: Puzzle, title: "Try", text: "Quizzes and puzzles check understanding instantly, with friendly hints.", tile: "bg-mint-source" },
  { icon: Code2, title: "Code", text: "Write real Python right in the browser. No installs, instant feedback.", tile: "bg-coral-source" },
  { icon: Award, title: "Earn", text: "Finish a course to earn a certificate anyone can verify online.", tile: "bg-grape-300" },
];

const TILT = ["-rotate-2", "rotate-1", "-rotate-1", "rotate-2"];

export default async function HomePage() {
  const inApp = await isAndroidApp();
  const featured = FEATURED.map(getCourse).filter((c) => c !== undefined);
  const tracks = new Set(COURSES.map((c) => c.track)).size;

  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="relative overflow-hidden">
        <DotPattern width={22} height={22} cr={1.4} className="text-ink-900/15 [mask-image:radial-gradient(70%_60%_at_50%_40%,white,transparent)]" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 pb-16 pt-12 md:grid-cols-[1.1fr_0.9fr] md:pb-24 md:pt-20">
          <div>
            <span className="chip bg-white shadow-chunk-sm">
              <Sparkles className="h-3.5 w-3.5 text-coral-source" /> For grades 5–12 · First module free
            </span>
            <h1 className="mt-6 text-5xl font-extrabold leading-[1.02] text-ink-900 sm:text-6xl lg:text-7xl">
              Code.
              <br />
              Build.
              <br />
              <span className="highlight">Invent.</span>
            </h1>
            <p className="mt-6 max-w-md text-lg font-semibold text-ink-600">
              Animated, hands-on courses that take students from their very first algorithm all the way to building their own AI agents.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/signup" className="btn-primary px-7 py-3.5 text-lg">
                Start learning free <ArrowRight className="h-5 w-5" />
              </Link>
              <Link href="/courses" className="btn-ghost px-7 py-3.5 text-lg">Browse courses</Link>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm font-bold text-ink-600">
              <li className="flex items-center gap-1.5"><ShieldCheck className="h-4 w-4 text-mint-500" /> Parent-owned accounts</li>
              <li className="flex items-center gap-1.5"><BadgeCheck className="h-4 w-4 text-brand-600" /> Verifiable certificates</li>
              <li className="flex items-center gap-1.5"><Sparkles className="h-4 w-4 text-coral-500" /> No ads, ever</li>
            </ul>
          </div>

          {/* Mascot scene */}
          <div className="relative mx-auto aspect-square w-full max-w-md" aria-hidden>
            <div className="absolute inset-[8%] rounded-full border-2 border-ink-900 bg-sun-source" />
            <div className="absolute inset-[8%] translate-x-3 translate-y-3 rounded-full border-2 border-dashed border-ink-900/40" />
            <Mascot className="anim-float absolute inset-x-[16%] top-[14%] w-[68%] drop-shadow-sm" />
            <div className="anim-sticker absolute -left-2 top-[12%] rounded-2xl border-2 border-ink-900 bg-white px-3 py-2 font-mono text-sm font-semibold shadow-chunk [--r:-6deg]">
              <span className="text-grape-600">print</span>(<span className="text-mint-600">&quot;Hi!&quot;</span>)
            </div>
            <div className="anim-sticker absolute -right-1 top-[30%] rounded-2xl border-2 border-ink-900 bg-mint-source px-3 py-1.5 text-sm font-black shadow-chunk [--r:5deg]" style={{ animationDelay: "1.2s" }}>
              +10 XP ⚡
            </div>
            <div className="anim-sticker absolute bottom-[8%] left-[2%] flex items-center gap-2 rounded-2xl border-2 border-ink-900 bg-white px-3 py-2 text-sm font-black shadow-chunk [--r:4deg]" style={{ animationDelay: "0.6s" }}>
              <span className="grid h-7 w-7 place-items-center rounded-lg bg-coral-source text-white"><Award className="h-4 w-4" /></span>
              Certificate earned!
            </div>
            <Sparkle className="absolute right-[10%] top-[4%] h-9 w-9 anim-pulse" color="#ff6b4a" />
            <Sparkle className="absolute bottom-[18%] right-[4%] h-6 w-6 anim-pulse" />
          </div>
        </div>
      </section>

      {/* ---------- Topic marquee ---------- */}
      <section className="-rotate-1 border-y-2 border-ink-900 bg-ink-900 py-2" aria-label="Topics we teach">
        <Marquee pauseOnHover className="[--duration:35s] [--gap:2rem]">
          {TOPICS.map((t) => (
            <span key={t} className="flex items-center gap-8 font-display text-xl font-extrabold text-white">
              {t} <Sparkle className="h-5 w-5" />
            </span>
          ))}
        </Marquee>
      </section>

      {/* ---------- Stats ---------- */}
      <section className="mx-auto mt-16 max-w-4xl px-4">
        <div className="card grid grid-cols-3 divide-x-2 divide-ink-900 overflow-hidden text-center">
          <Stat value={COURSES.length} label="courses" tone="bg-brand-soft" />
          <Stat value={tracks} label="learning tracks" tone="bg-sun-soft" />
          <Stat value={4} label="age bands" tone="bg-mint-soft" />
        </div>
      </section>

      {/* ---------- How it works ---------- */}
      <section className="mx-auto max-w-6xl px-4 py-20">
        <SectionTitle eyebrow="How it works" title="Every lesson, four quick steps" />
        <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {HOW.map((h, i) => (
            <li key={h.title} className="card relative p-6 pt-8">
              <span className="absolute -top-4 left-6 grid h-8 w-8 place-items-center rounded-full border-2 border-ink-900 bg-white text-sm font-black">{i + 1}</span>
              <span className={cn("grid h-14 w-14 place-items-center rounded-2xl border-2 border-ink-900 shadow-chunk-sm", h.tile)}>
                <h.icon className="h-7 w-7 text-ink-900" strokeWidth={2.5} />
              </span>
              <h3 className="mt-5 text-2xl font-extrabold text-ink-900">{h.title}</h3>
              <p className="mt-1.5 text-sm font-semibold text-ink-600">{h.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* ---------- Bands ---------- */}
      <section className="border-y-2 border-ink-900 bg-white py-20">
        <div className="mx-auto max-w-6xl px-4">
          <SectionTitle eyebrow="Learning paths" title="A path for every grade" subtitle="Courses grow with the learner, from puzzles and stories to real machine learning." />
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {BANDS.map((b, i) => (
              <Link
                key={b.id}
                href={`/courses?band=${b.id}`}
                className={cn("group card flex flex-col p-6 transition duration-200 hover:rotate-0 hover:-translate-y-1 hover:shadow-chunk-lg", b.soft, TILT[i])}
              >
                <span className={cn("grid h-14 w-14 place-items-center rounded-2xl border-2 border-ink-900 text-3xl shadow-chunk-sm", b.accent)}>{b.emoji}</span>
                <h3 className="mt-5 text-2xl font-extrabold">{b.name}</h3>
                <p className="text-sm font-black text-ink-600">Grades {b.grades[0]}–{b.grades[1]}</p>
                <p className="mt-3 flex-1 text-sm font-semibold text-ink-700">{b.pitch}</p>
                <p className="mt-5 flex items-center gap-1 text-sm font-black">
                  {coursesForBand(b.id).length} courses <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Featured ---------- */}
      <section className="mx-auto max-w-6xl px-4 py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionTitle eyebrow="Popular" title="Start with these" align="left" />
          <Link href="/courses" className="btn-ghost">All courses <ArrowRight className="h-4 w-4" /></Link>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {featured.map((c) => <CourseCard key={c.slug} course={c} />)}
        </div>
      </section>

      {/* ---------- Certificate + pricing ---------- */}
      <section className="mx-auto grid max-w-6xl gap-6 px-4 md:grid-cols-2">
        <div className="card overflow-hidden">
          <div className="border-b-2 border-ink-900 bg-coral-soft p-6">
            {/* Mini certificate */}
            <div className="mx-auto max-w-xs rotate-[-2deg] rounded-xl border-2 border-ink-900 bg-paper p-4 text-center shadow-chunk">
              <LogoMark className="mx-auto h-8" />
              <p className="mt-1 text-[10px] font-black tracking-[0.25em] text-brand-700">THE CODING SCIENCE</p>
              <p className="mt-1 font-display text-lg font-extrabold">Certificate of Completion</p>
              <Squiggle className="mx-auto mt-1 h-2 w-24" />
              <p className="mt-2 font-display text-xl font-extrabold text-brand-600">Aarav Sharma</p>
              <p className="text-xs font-semibold text-ink-500">Think Like a Coder</p>
              <p className="mt-2 font-mono text-[10px] text-ink-400">TCS-7KQ2-M9XA</p>
            </div>
          </div>
          <div className="p-7">
            <h2 className="text-2xl font-extrabold text-ink-900">Certificates schools can check</h2>
            <p className="mt-2 font-semibold text-ink-600">Every certificate has a unique ID. Schools, colleges and parents can confirm it in seconds.</p>
            <Link href="/verify" className="btn-ghost mt-6">Verify a certificate</Link>
          </div>
        </div>

        <div className="card relative flex flex-col overflow-hidden bg-brand-600 p-7 text-white">
          <Sparkle className="absolute right-6 top-6 h-10 w-10" />
          <p className="eyebrow text-sun-source">Family pass</p>
          <h2 className="mt-2 text-4xl font-extrabold">One pass. Every course.</h2>
          <p className="mt-3 max-w-sm font-semibold text-white/85">Unlock every lesson for up to 4 learners in one family.</p>
          {inApp ? (
            <div className="mt-auto pt-8">
              <p className="mb-4 max-w-sm text-sm font-semibold text-white/85">Already have a pass? Log in and every lesson unlocks.</p>
              <Link href="/login" className="btn-sun">Log in <ArrowRight className="h-4 w-4" /></Link>
            </div>
          ) : (
            <>
              <div className="mt-6 flex flex-wrap gap-3">
                <PriceTag amount={formatINR(PLANS.monthly.amount)} unit="/ month" />
                <PriceTag amount={formatINR(PLANS.yearly.amount)} unit="/ year" badge={PLANS.yearly.badge} />
              </div>
              <div className="mt-auto pt-8">
                <Link href="/pricing" className="btn-sun">See pricing <ArrowRight className="h-4 w-4" /></Link>
              </div>
            </>
          )}
        </div>
      </section>

      {/* ---------- Final CTA ---------- */}
      <section className="mx-auto mt-20 max-w-6xl px-4">
        <div className="card relative grid items-center gap-6 overflow-hidden bg-sun-source p-8 md:grid-cols-[1fr_auto] md:p-12">
          <div>
            <h2 className="text-4xl font-extrabold text-ink-900 sm:text-5xl">Ready to build something?</h2>
            <p className="mt-3 max-w-lg text-lg font-semibold text-ink-800">Create a free parent account in a minute. Your learner can start their first lesson today.</p>
            <Link href="/signup" className="btn-primary mt-7 px-7 py-3.5 text-lg">Start free <ArrowRight className="h-5 w-5" /></Link>
          </div>
          <Mascot className="mx-auto hidden w-48 md:block" />
        </div>
      </section>
    </>
  );
}

function Stat({ value, label, tone }: { value: number; label: string; tone: string }) {
  return (
    <div className={cn("px-2 py-6", tone)}>
      <p className="font-display text-4xl font-extrabold text-ink-900 sm:text-5xl">
        <span className="anim-pop inline-block">{value}</span>
      </p>
      <p className="mt-1 text-sm font-bold text-ink-600">{label}</p>
    </div>
  );
}

function SectionTitle({ eyebrow, title, subtitle, align = "center" }: { eyebrow: string; title: string; subtitle?: string; align?: "center" | "left" }) {
  return (
    <div className={align === "center" ? "text-center" : ""}>
      <p className="eyebrow text-coral-500">{eyebrow}</p>
      <h2 className="mt-2 text-4xl font-extrabold text-ink-900 sm:text-5xl">{title}</h2>
      <Squiggle className={cn("mt-3 h-3 w-32", align === "center" && "mx-auto")} />
      {subtitle && <p className={cn("mt-4 max-w-2xl font-semibold text-ink-600", align === "center" && "mx-auto")}>{subtitle}</p>}
    </div>
  );
}

function PriceTag({ amount, unit, badge }: { amount: string; unit: string; badge?: string }) {
  return (
    <div className="relative rounded-2xl border-2 border-ink-900 bg-white px-4 py-2 text-ink-900 shadow-chunk-sm">
      {badge && <span className="absolute -right-3 -top-3 rotate-6 rounded-full border-2 border-ink-900 bg-coral-source px-2 py-0.5 text-[10px] font-black text-white">{badge}</span>}
      <span className="font-display text-2xl font-extrabold">{amount}</span>
      <span className="ml-1 text-sm font-bold text-ink-500">{unit}</span>
    </div>
  );
}
