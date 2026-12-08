"use client";

import { useEffect } from "react";
import type { Step } from "@/content/types";
import { CodeBlock, RichText } from "./RichText";

type Props = { step: Extract<Step, { kind: "explain" }>; onDone: () => void };

export function ExplainStep({ step, onDone }: Props) {
  // Reading steps are complete as soon as they're shown.
  useEffect(() => onDone(), [onDone]);

  return (
    <div>
      <div className="flex items-center gap-3">
        {step.emoji && <span className="anim-pop text-5xl">{step.emoji}</span>}
        <h2 className="text-xl font-black text-slate-900">{step.title}</h2>
      </div>
      <div className="mt-4 space-y-3 text-lg text-slate-700">
        {step.body.map((p, i) => (
          <p key={i} className="anim-caption" style={{ animationDelay: `${i * 0.15}s` }}>
            <RichText text={p} />
          </p>
        ))}
      </div>
      {step.code && (
        <div className="mt-4">
          <CodeBlock code={step.code} />
        </div>
      )}
      {step.tip && (
        <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-4 font-semibold text-amber-900">
          💡 <RichText text={step.tip} />
        </div>
      )}
    </div>
  );
}
