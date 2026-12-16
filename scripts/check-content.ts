// Validates every authored lesson in src/content.
//   npx tsx scripts/check-content.ts [course-slug]
// - code steps: runs `solution` with local Python and compares to `expectOutput`
//   using the same normalisation as the lesson player (CodeStep.tsx)
// - quiz: answer index in range, options unique
// - puzzle: at least 2 unique items
// - story: at least one scene with actors
// - slugs unique within a course
import { spawnSync } from "node:child_process";
import { COURSES, allLessons } from "../src/content/index";
import type { Step } from "../src/content/types";

const norm = (s: string) => s.replace(/\r/g, "").split("\n").map((l) => l.trimEnd()).join("\n").trim();
const PRELUDE = 'import builtins\ndef _no_input(*a, **k):\n    raise RuntimeError("input() not available")\nbuiltins.input = _no_input\n';
const python = process.platform === "win32" ? "python" : "python3";

const only = process.argv[2];
let errors = 0;
let authored = 0;
let total = 0;
let codeChecked = 0;

function err(where: string, msg: string) {
  errors++;
  console.log(`✗ ${where}: ${msg}`);
}

function checkStep(where: string, s: Step) {
  switch (s.kind) {
    case "quiz":
      if (s.answer < 0 || s.answer >= s.options.length) err(where, `quiz answer ${s.answer} out of range`);
      if (new Set(s.options).size !== s.options.length) err(where, "quiz options not unique");
      break;
    case "puzzle":
      if (s.items.length < 2) err(where, "puzzle needs 2+ items");
      if (new Set(s.items).size !== s.items.length) err(where, "puzzle items not unique");
      break;
    case "story":
      if (!s.scenes.length || s.scenes.some((sc) => !sc.actors.length)) err(where, "story scene without actors");
      break;
    case "code": {
      // The "Expected output:" shown in the instructions must match what is graded.
      const shown = s.instructions.split("Expected output:\n")[1];
      if (shown !== undefined && s.expectOutput !== undefined && norm(shown) !== norm(s.expectOutput)) {
        err(where, `instructions show ${JSON.stringify(norm(shown))} but expectOutput is ${JSON.stringify(norm(s.expectOutput))}`);
      }
      if (s.solution === undefined) {
        if (s.expectOutput !== undefined) err(where, "expectOutput without a solution to verify");
        break;
      }
      // -X utf8: isolated mode (-I) ignores PYTHONIOENCODING, and Windows consoles default to cp1252.
      const r = spawnSync(python, ["-I", "-X", "utf8", "-c", PRELUDE + s.solution], { encoding: "utf8" });
      codeChecked++;
      if (r.status !== 0) {
        err(where, `solution crashed: ${(r.stderr || "").trim().split("\n").pop()}`);
        break;
      }
      if (s.expectOutput !== undefined && norm(r.stdout) !== norm(s.expectOutput)) {
        err(where, `output mismatch\n    expected: ${JSON.stringify(norm(s.expectOutput))}\n    got:      ${JSON.stringify(norm(r.stdout))}`);
      }
      break;
    }
  }
}

for (const c of COURSES) {
  if (only && c.slug !== only) continue;
  const lessons = allLessons(c);
  const slugs = new Set<string>();
  for (const l of lessons) {
    total++;
    if (slugs.has(l.slug)) err(`${c.slug}/${l.slug}`, "duplicate lesson slug");
    slugs.add(l.slug);
    if (!l.steps?.length) continue;
    authored++;
    l.steps.forEach((s, i) => checkStep(`${c.slug}/${l.slug} step ${i + 1} (${s.kind})`, s));
  }
}

console.log(`\n${authored}/${total} lessons authored · ${codeChecked} code solutions run · ${errors} problem(s)`);
process.exit(errors ? 1 : 0);
