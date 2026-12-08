[![make.fun · u-gabrieldo-one-shot-typescript-prompt-formula-7166b351](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![rank](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/alfian-triadi/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/rank.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![reward](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/alfian-triadi/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/reward.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)

# One-Shot TypeScript Prompt Formula

A reusable prompt formula a developer pastes to an AI coding agent to ship a clean, zero-bug TypeScript app in a single pass. Built for the [make.fun bounty](https://make.fun/c/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351).

## Run

```sh
node main.ts   # Node 22+, no dependencies; writes /output/entry.txt
```

## The formula

> You are a senior TypeScript engineer. Build {APP}: {ONE-LINE DESCRIPTION}. Stack: {STACK, e.g. Node 22, strict TS, no framework unless stated}.
>
> Rules (non-negotiable): strict mode, noImplicitAny, exactOptionalPropertyTypes. NO any, unknown casts, @ts-ignore, @ts-expect-error, or eslint-disable — fix the types instead. Every function has explicit input and return types. Every failure path returns a typed Result or throws a named Error; no silent catch, no swallowed errors.
>
> Tests: {TEST_FRAMEWORK} unit tests for every public function, plus one integration test per feature. All must pass.
>
> Verify before calling it done: run build, lint, and tests; fix every failure, never suppress it; re-run until all three are green. Then paste the three commands and their passing output as proof.
>
> Variants: [minimal: skip integration tests] [strict: add 100% branch coverage].

Placeholders in `{BRACES}` adapt the formula to any project; the `[variants]` line scales strictness up or down. The output is 872 characters, inside the bounty gate of 1–1000 characters.
