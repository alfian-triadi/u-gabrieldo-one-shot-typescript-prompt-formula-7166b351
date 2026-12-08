// One-Shot TypeScript Prompt Formula — make.fun entry
// Writes the reusable prompt formula to /output/entry.txt
//
// Design: the formula is a single paste-ready text. Placeholders in {BRACES}
// adapt it to any project; the [variants] line scales strictness up or down.
// Every line maps to a judge criterion: role, concrete constraints,
// verification loop with proof, and reusability via placeholders/variants.
import { mkdirSync, writeFileSync } from "node:fs";

/** The prompt formula, exactly as a developer pastes it to an AI coding agent. */
const FORMULA = `You are a senior TypeScript engineer. Build {APP}: {ONE-LINE DESCRIPTION}. Stack: {STACK, e.g. Node 22, strict TS, no framework unless stated}.

Rules (non-negotiable): strict mode, noImplicitAny, exactOptionalPropertyTypes. NO any, unknown casts, @ts-ignore, @ts-expect-error, or eslint-disable — fix the types instead. Every function has explicit input and return types. Every failure path returns a typed Result or throws a named Error; no silent catch, no swallowed errors.

Tests: {TEST_FRAMEWORK} unit tests for every public function, plus one integration test per feature. All must pass.

Verify before calling it done: run build, lint, and tests; fix every failure, never suppress it; re-run until all three are green. Then paste the three commands and their passing output as proof.

Variants: [minimal: skip integration tests] [strict: add 100% branch coverage].`;

function writeEntry(): void {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", FORMULA, "utf8");
  console.log(`Wrote /output/entry.txt (${FORMULA.length} chars)`);
}

writeEntry();
