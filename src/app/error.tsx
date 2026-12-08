"use client";

import { useEffect } from "react";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <div className="text-7xl">🐛</div>
      <h1 className="mt-6 text-3xl font-black text-slate-900">Something went wrong</h1>
      <p className="mt-2 text-slate-600">We found a bug. Please try again. If it keeps happening, let us know.</p>
      {error.digest && <p className="mt-2 font-mono text-xs text-slate-400">Ref: {error.digest}</p>}
      <button onClick={reset} className="btn-primary mt-8">Try again</button>
    </div>
  );
}
