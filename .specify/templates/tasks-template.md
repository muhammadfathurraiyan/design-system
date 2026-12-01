# Tasks: [FEATURE]

**Input**: spec.md + plan.md · **Rule**: every task must trace to an FR or NFR; mark `[P]` where files are independent and parallelizable.

## Phase 1 — Setup

- [ ] T1 Add/update depth tokens in `app/globals.css` (`:root` + `.dark` + `@theme inline`) — traces NFR-2

## Phase 2 — Foundation (blocking)

- [ ] T2 … — traces FR-x

## Phase 3 — Components

- [ ] T3 [P] …
- [ ] T4 …

## Phase 4 — Composition & polish

- [ ] Tx Wire into showcase page section (foundations → components → compositions order)
- [ ] Ty Accessibility pass: focus rings, aria states, reduced motion

## Phase 5 — Gates

- [ ] `npx tsc --noEmit` clean
- [ ] `npx eslint components/ui/…` clean
- [ ] Light/dark audit checklist from plan.md
- [ ] Constitution quality gates checked in PR description

Format each task: `- [ ] T# [P] <action> <file(s)> — traces FR-/NFR-#`
