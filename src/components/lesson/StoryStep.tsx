"use client";

import { useState } from "react";
import type { Step } from "@/content/types";

type Props = { step: Extract<Step, { kind: "story" }>; onDone: () => void };

/** Animated scene-by-scene story. Each scene re-mounts so animations replay. */
export function StoryStep({ step, onDone }: Props) {
  const [i, setI] = useState(0);
  const scene = step.scenes[i];
  const last = i === step.scenes.length - 1;

  return (
    <div>
      <h2 className="text-xl font-black text-slate-900">🎬 {step.title}</h2>
      <div
        key={i}
        className={`relative mt-4 h-64 overflow-hidden rounded-2xl border border-slate-200 sm:h-72 ${scene.bg ?? "bg-gradient-to-b from-sky-100 to-white"}`}
      >
        <div className="absolute inset-x-0 bottom-0 h-10 bg-black/5" />
        {scene.actors.map((a, k) => (
          <div
            key={k}
            className="absolute -translate-x-1/2 text-center"
            style={{ left: `${a.x ?? 50}%`, bottom: `${a.y ?? 12}%` }}
          >
            {a.say && (
              <div
                className="anim-pop mb-2 whitespace-nowrap rounded-xl bg-white px-3 py-1 text-sm font-bold text-slate-700 shadow"
                style={{ animationDelay: `${(a.delay ?? 0) + 0.4}s` }}
              >
                {a.say}
              </div>
            )}
            <div
              className={`inline-block select-none leading-none ${a.anim ? `anim-${a.anim}` : ""}`}
              style={{ fontSize: `${a.size ?? 4}rem`, animationDelay: `${a.delay ?? 0}s` }}
              aria-hidden
            >
              {a.emoji}
            </div>
          </div>
        ))}
      </div>
      <p key={`c${i}`} className="anim-caption mt-4 min-h-14 text-lg font-semibold text-slate-700">
        {scene.caption}
      </p>
      <div className="mt-2 flex items-center justify-between">
        <div className="flex gap-1.5">
          {step.scenes.map((_, k) => (
            <span key={k} className={`h-2 w-6 rounded-full ${k <= i ? "bg-brand-500" : "bg-slate-200"}`} />
          ))}
        </div>
        <div className="flex gap-2">
          {i > 0 && (
            <button className="btn-ghost" onClick={() => setI(i - 1)}>
              Back
            </button>
          )}
          {!last ? (
            <button className="btn-primary" onClick={() => setI(i + 1)}>
              Next scene ▶
            </button>
          ) : (
            <button className="btn-primary" onClick={onDone}>
              Got it! ✓
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
