"use client";

// Runs real Python in the browser with Pyodide (WebAssembly). Nothing runs on
// our servers, so it's free to scale and safe for kids' code.
const PYODIDE_VERSION = "0.27.2";
const BASE = `https://cdn.jsdelivr.net/pyodide/v${PYODIDE_VERSION}/full/`;

type Pyodide = {
  runPythonAsync: (code: string) => Promise<unknown>;
  setStdout: (o: { batched: (s: string) => void }) => void;
  setStderr: (o: { batched: (s: string) => void }) => void;
};

declare global {
  interface Window {
    loadPyodide?: (opts: { indexURL: string }) => Promise<Pyodide>;
    __pyodide?: Promise<Pyodide>;
  }
}

function loadScript(src: string) {
  return new Promise<void>((resolve, reject) => {
    const s = document.createElement("script");
    s.src = src;
    s.onload = () => resolve();
    s.onerror = () => reject(new Error("Could not load Python. Check your internet connection."));
    document.head.appendChild(s);
  });
}

export function getPyodide(): Promise<Pyodide> {
  if (!window.__pyodide) {
    window.__pyodide = (async () => {
      if (!window.loadPyodide) await loadScript(`${BASE}pyodide.js`);
      return window.loadPyodide!({ indexURL: BASE });
    })();
    window.__pyodide.catch(() => (window.__pyodide = undefined));
  }
  return window.__pyodide;
}

export async function runPython(code: string): Promise<{ output: string; error: string | null }> {
  const py = await getPyodide();
  const out: string[] = [];
  py.setStdout({ batched: (s) => out.push(s) });
  py.setStderr({ batched: (s) => out.push(s) });
  try {
    // Fresh globals each run so old variables don't leak between attempts.
    await py.runPythonAsync(`
import builtins
def _no_input(*a, **k):
    raise RuntimeError("input() isn't available here. Set a variable instead!")
builtins.input = _no_input
`);
    await py.runPythonAsync(`exec(${JSON.stringify(code)}, {"__name__": "__main__"})`);
    return { output: out.join("\n"), error: null };
  } catch (e) {
    const msg = String((e as Error).message ?? e);
    // Show just the useful last line of the traceback to kids.
    const lines = msg.trim().split("\n");
    return { output: out.join("\n"), error: lines[lines.length - 1] };
  }
}
