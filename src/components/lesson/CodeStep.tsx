"use client";

import { useEffect, useState } from "react";
import type { Step } from "@/content/types";
import { getPyodide, runPython } from "./pyodide";

type Props = { step: Extract<Step, { kind: "code" }>; onDone: (correct: boolean) => void };

const norm = (s: string) => s.replace(/\r/g, "").split("\n").map((l) => l.trimEnd()).join("\n").trim();

export function CodeStep({ step, onDone }: Props) {
  const [code, setCode] = useState(step.starter);
  const [output, setOutput] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "running" | "passed" | "failed">("loading");
  const [usedSolution, setUsedSolution] = useState(false);
  const [showHint, setShowHint] = useState(false);

  useEffect(() => {
    getPyodide().then(
      () => setStatus((s) => (s === "loading" ? "ready" : s)),
      (e) => { setError(String(e.message)); setStatus("ready"); },
    );
  }, []);

  async function run() {
    setStatus("running");
    setError(null);
    const res = await runPython(code);
    setOutput(res.output);
    setError(res.error);
    const passed = !res.error && (step.expectOutput === undefined || norm(res.output) === norm(step.expectOutput));
    setStatus(passed ? "passed" : "failed");
    if (passed) onDone(!usedSolution);
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Tab") {
      e.preventDefault();
      const t = e.currentTarget;
      const { selectionStart: a, selectionEnd: b } = t;
      const next = code.slice(0, a) + "    " + code.slice(b);
      setCode(next);
      requestAnimationFrame(() => t.setSelectionRange(a + 4, a + 4));
    } else if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      run();
    }
  }

  return (
    <div>
      <h2 className="text-xl font-black text-slate-900">⌨️ {step.title}</h2>
      <p className="mt-2 whitespace-pre-line text-lg text-slate-700">{step.instructions}</p>

      <div className="mt-4 overflow-hidden rounded-xl border border-slate-700 bg-slate-900">
        <div className="flex items-center justify-between border-b border-slate-700 px-3 py-2 text-xs font-bold text-slate-400">
          <span>main.py</span>
          <span>{status === "loading" ? "⏳ Loading Python…" : "🐍 Python ready · Ctrl+Enter to run"}</span>
        </div>
        <textarea
          value={code}
          onChange={(e) => setCode(e.target.value)}
          onKeyDown={onKeyDown}
          spellCheck={false}
          rows={Math.max(6, code.split("\n").length + 1)}
          className="block w-full resize-y bg-transparent p-4 font-mono text-sm leading-relaxed text-emerald-200 outline-none"
          aria-label="Code editor"
        />
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        <button className="btn-primary" onClick={run} disabled={status === "loading" || status === "running"}>
          {status === "running" ? "Running…" : "▶ Run"}
        </button>
        <button className="btn-ghost" onClick={() => { setCode(step.starter); setStatus("ready"); setOutput(""); setError(null); }}>
          Reset
        </button>
        {step.hint && <button className="btn-ghost" onClick={() => setShowHint(true)}>💡 Hint</button>}
        {step.solution && status === "failed" && (
          <button className="btn-ghost" onClick={() => { setCode(step.solution!); setUsedSolution(true); }}>Show solution</button>
        )}
      </div>
      {showHint && step.hint && <p className="mt-3 rounded-xl bg-amber-50 p-3 font-semibold text-amber-900">💡 {step.hint}</p>}

      {(output || error) && (
        <div className="mt-4 rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-xs font-black uppercase tracking-wide text-slate-400">Output</p>
          <pre className="mt-1 whitespace-pre-wrap font-mono text-sm text-slate-800">{output}</pre>
          {error && <pre className="mt-2 whitespace-pre-wrap font-mono text-sm text-rose-600">⚠️ {error}</pre>}
        </div>
      )}
      {status === "passed" && <p className="anim-caption mt-3 rounded-xl bg-emerald-50 p-4 font-bold text-emerald-900">🎉 It works! Great coding.</p>}
      {status === "failed" && !error && step.expectOutput !== undefined && (
        <div className="mt-3 rounded-xl bg-rose-50 p-4 font-semibold text-rose-900">
          Your program ran, but the output isn&apos;t quite right yet. Expected:
          <pre className="mt-2 whitespace-pre-wrap font-mono text-sm">{step.expectOutput}</pre>
        </div>
      )}
    </div>
  );
}
