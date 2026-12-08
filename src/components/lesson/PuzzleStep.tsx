"use client";

import { useState } from "react";
import type { Step } from "@/content/types";

type Props = { step: Extract<Step, { kind: "puzzle" }>; onDone: (correct: boolean) => void };

/** Deterministic shuffle (same on server and client, so no hydration mismatch). */
function scramble<T>(items: T[]): T[] {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = (i * 7 + 3) % (i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  // Never start already solved.
  if (a.every((x, i) => x === items[i])) a.reverse();
  return a;
}

/** "Put the steps in order". Move items with buttons (works with touch, mouse and keyboard). */
export function PuzzleStep({ step, onDone }: Props) {
  const [order, setOrder] = useState(() => scramble(step.items));
  const [status, setStatus] = useState<"idle" | "wrong" | "solved" | "revealed">("idle");
  const [attempts, setAttempts] = useState(0);
  const locked = status === "solved" || status === "revealed";

  function move(i: number, d: -1 | 1) {
    const j = i + d;
    if (j < 0 || j >= order.length) return;
    const next = [...order];
    [next[i], next[j]] = [next[j], next[i]];
    setOrder(next);
    setStatus("idle");
  }

  function check() {
    const ok = order.every((x, i) => x === step.items[i]);
    setAttempts((a) => a + 1);
    if (ok) {
      setStatus("solved");
      onDone(attempts < 2); // full marks within 2 tries
    } else setStatus("wrong");
  }

  function reveal() {
    setOrder(step.items);
    setStatus("revealed");
    onDone(false);
  }

  return (
    <div>
      <h2 className="text-xl font-black text-slate-900">🧩 {step.prompt}</h2>
      <ol className="mt-4 grid gap-2">
        {order.map((item, i) => {
          const right = locked || (status === "wrong" && item === step.items[i]);
          return (
            <li
              key={item}
              className={`flex items-center gap-3 rounded-xl border-2 px-3 py-2.5 text-lg font-semibold transition ${
                locked ? "border-emerald-400 bg-emerald-50" : right ? "border-emerald-300 bg-white" : "border-slate-200 bg-white"
              }`}
            >
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-slate-100 text-sm font-black text-slate-500">{i + 1}</span>
              <span className="flex-1">{item}</span>
              {!locked && (
                <span className="flex gap-1">
                  <button aria-label="Move up" className="btn-ghost !px-2.5 !py-1" disabled={i === 0} onClick={() => move(i, -1)}>▲</button>
                  <button aria-label="Move down" className="btn-ghost !px-2.5 !py-1" disabled={i === order.length - 1} onClick={() => move(i, 1)}>▼</button>
                </span>
              )}
            </li>
          );
        })}
      </ol>
      {status === "wrong" && (
        <p className="anim-caption mt-3 font-semibold text-rose-700">Almost! Green-bordered steps are in the right spot. Keep going.</p>
      )}
      {locked ? (
        <p className="anim-caption mt-4 rounded-xl bg-emerald-50 p-4 font-semibold text-emerald-900">
          {status === "solved" ? "🎉 Perfect order! " : "Here's the right order. "}
          {step.explain}
        </p>
      ) : (
        <div className="mt-4 flex gap-2">
          <button className="btn-primary" onClick={check}>Check order</button>
          {attempts >= 2 && <button className="btn-ghost" onClick={reveal}>Show answer</button>}
        </div>
      )}
    </div>
  );
}
