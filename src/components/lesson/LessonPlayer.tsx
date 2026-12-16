"use client";

import { useCallback, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { Step } from "@/content/types";
import { StoryStep } from "./StoryStep";
import { ExplainStep } from "./ExplainStep";
import { QuizStep } from "./QuizStep";
import { PuzzleStep } from "./PuzzleStep";
import { CodeStep } from "./CodeStep";

type Props = {
  courseSlug: string;
  lessonSlug: string;
  steps: Step[];
  nextHref: string | null;
  courseHref: string;
  canSave: boolean;
  /** Signed in, but the parent hasn't confirmed consent by email yet. */
  needsConsent?: boolean;
};

type Result = { done: boolean; correct: boolean };

export function LessonPlayer({ courseSlug, lessonSlug, steps, nextHref, courseHref, canSave, needsConsent }: Props) {
  const router = useRouter();
  const [index, setIndex] = useState(0);
  const [results, setResults] = useState<Result[]>(() => steps.map(() => ({ done: false, correct: false })));
  const [finished, setFinished] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  const markDone = useCallback((i: number, correct = true) => {
    setResults((prev) => {
      if (prev[i].done) return prev; // idempotent: first result counts
      const next = [...prev];
      next[i] = { done: true, correct };
      return next;
    });
  }, []);

  // Stable per-step callbacks (ExplainStep calls onDone from an effect).
  const handlers = useMemo(() => steps.map((_, i) => (correct?: boolean) => markDone(i, correct ?? true)), [steps, markDone]);

  const scored = steps.map((s, i) => ({ s, r: results[i] })).filter(({ s }) => s.kind !== "story" && s.kind !== "explain");
  const score = scored.filter(({ r }) => r.correct).length;
  const step = steps[index];
  const isLast = index === steps.length - 1;

  async function finish() {
    setFinished(true);
    if (!canSave) return;
    const res = await fetch("/api/progress", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ courseSlug, lessonSlug, score }),
    });
    if (!res.ok) setSaveError((await res.json().catch(() => ({}))).error ?? "Could not save progress.");
    router.refresh();
  }

  if (finished) {
    return (
      <div className="card relative overflow-hidden p-8 text-center">
        <Confetti />
        <div className="anim-pop text-7xl">🏆</div>
        <h2 className="mt-4 text-3xl font-black text-ink-900">Lesson complete!</h2>
        {scored.length > 0 && (
          <p className="mt-2 text-lg font-semibold text-ink-600">
            You scored {score} / {scored.length} {score === scored.length ? "⭐ Perfect!" : ""}
          </p>
        )}
        {!canSave && (
          <p className="mx-auto mt-4 max-w-md rounded-xl bg-sun-soft p-3 font-semibold text-ink-900">
            {needsConsent ? (
              <>Progress isn&apos;t saved yet: a parent needs to confirm the email we sent. <Link href="/dashboard" className="underline">Details</Link></>
            ) : (
              <><Link href="/signup" className="underline">Create a free account</Link> to save progress and earn certificates.</>
            )}
          </p>
        )}
        {saveError && <p className="mt-3 font-semibold text-rose-700">{saveError}</p>}
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <Link href={courseHref} className="btn-ghost">Back to course</Link>
          {nextHref && <Link href={nextHref} className="btn-primary">Next lesson ▶</Link>}
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-4 flex items-center gap-3">
        <div className="h-4 flex-1 overflow-hidden rounded-full border-2 border-ink-900 bg-white">
          <div className="h-full bg-mint-source transition-all" style={{ width: `${((index + (results[index].done ? 1 : 0)) / steps.length) * 100}%` }} />
        </div>
        <span className="text-sm font-bold text-ink-500">{index + 1}/{steps.length}</span>
      </div>

      <div className="card p-5 sm:p-7" key={index}>
        {step.kind === "story" && <StoryStep step={step} onDone={handlers[index]} />}
        {step.kind === "explain" && <ExplainStep step={step} onDone={handlers[index]} />}
        {step.kind === "quiz" && <QuizStep step={step} onDone={handlers[index]} />}
        {step.kind === "puzzle" && <PuzzleStep step={step} onDone={handlers[index]} />}
        {step.kind === "code" && <CodeStep step={step} onDone={handlers[index]} />}
      </div>

      <div className="mt-4 flex justify-between">
        <button className="btn-ghost" disabled={index === 0} onClick={() => setIndex(index - 1)}>◀ Back</button>
        {/* Stories have their own scene controls; show Continue once watched. */}
        {(step.kind !== "story" || results[index].done) &&
          (isLast ? (
            <button className="btn-primary" disabled={!results[index].done} onClick={finish}>Finish lesson 🎉</button>
          ) : (
            <button className="btn-primary" disabled={!results[index].done} onClick={() => setIndex(index + 1)}>Continue ▶</button>
          ))}
      </div>
    </div>
  );
}

function Confetti() {
  const colors = ["#6366f1", "#f59e0b", "#10b981", "#ec4899", "#0ea5e9"];
  return (
    <>
      {Array.from({ length: 40 }, (_, i) => (
        <span
          key={i}
          className="confetti-piece h-3 w-2 rounded-sm"
          style={{ left: `${(i * 37) % 100}%`, background: colors[i % colors.length], animationDelay: `${(i % 10) * 0.12}s` }}
        />
      ))}
    </>
  );
}
