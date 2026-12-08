"use client";

import { useState } from "react";
import type { Step } from "@/content/types";
import { CodeBlock, RichText } from "./RichText";

type Props = { step: Extract<Step, { kind: "quiz" }>; onDone: (correct: boolean) => void };

/** Multiple choice. Score counts only the first attempt; retries are allowed for learning. */
export function QuizStep({ step, onDone }: Props) {
  const [picked, setPicked] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const correct = picked === step.answer;

  function check() {
    if (picked === null) return;
    setChecked(true);
    if (attempts === 0) onDone(picked === step.answer);
    setAttempts((a) => a + 1);
  }

  return (
    <div>
      <h2 className="text-xl font-black text-slate-900">❓ <RichText text={step.question} /></h2>
      {step.code && <div className="mt-4"><CodeBlock code={step.code} /></div>}
      <div className="mt-4 grid gap-2">
        {step.options.map((opt, i) => {
          const state =
            checked && i === picked ? (correct ? "border-emerald-500 bg-emerald-50" : "border-rose-400 bg-rose-50") :
            i === picked ? "border-brand-500 bg-brand-50" : "border-slate-200 bg-white hover:bg-slate-50";
          return (
            <button
              key={i}
              disabled={checked && correct}
              onClick={() => { setPicked(i); setChecked(false); }}
              className={`rounded-xl border-2 px-4 py-3 text-left text-lg font-semibold transition ${state}`}
            >
              <RichText text={opt} />
            </button>
          );
        })}
      </div>
      {checked ? (
        <div className={`anim-caption mt-4 rounded-xl p-4 font-semibold ${correct ? "bg-emerald-50 text-emerald-900" : "bg-rose-50 text-rose-900"}`}>
          {correct ? "🎉 Correct! " : "Not quite. Try another answer! "}
          {correct && <RichText text={step.explain} />}
        </div>
      ) : (
        <button className="btn-primary mt-4" disabled={picked === null} onClick={check}>
          Check answer
        </button>
      )}
    </div>
  );
}
