# Tasks: Preview 03/04 Skeuo Parity Refactor

> Requirements: @requirements.md
> Design: @design.md
> Status: Approved

## Requirement Coverage

| Requirement | Tasks | Notes |
|-------------|-------|-------|
| FR-001 | T1, T4 | preview-03 mirrors preview-01 |
| FR-002 | T2, T4 | preview-04 mirrors preview-02 |
| FR-003 | T1, T2, T4 | skeuo import substitution verified by grep |
| FR-004 | T3, T4 | entry-point alignment |
| FR-005 | T4 | mismatch protocol; stop/escalate on missing exports |
| FR-006 | T1, T2, T3, T4 | scope guard via git status |
| NFR-001 | T4 | tsc, eslint, build |
| NFR-002 | T4 | manual render / runtime check |
| NFR-003 | T4 | keyboard/focus spot-check |

## Implementation Readiness Check

| Check | Status | Notes |
|-------|--------|-------|
| Must Have requirements have tasks | Pass | FR-001–FR-006 covered |
| Requirements are covered by design | Pass | Design §2 mapping |
| Critical Questions are answered | Pass | Q-001 answered (D-002) |
| Tasks have dependencies, acceptance criteria, files, and verification | Pass | — |
| Verification commands are known or marked manual/N/A | Pass | tsc, eslint, build, diff/grep checks, manual dev check |

## Implementation Slices

### US-001 Slice — Card and entry-point parity

- **Goal:** Both skeuo galleries mirror their flat counterparts with skeuo imports.
- **User Stories:** US-001
- **Tasks:** T1, T2, T3
- **Independent validation:** Normalized diff per card is empty (except recorded adaptations), no flat UI imports remain, index diffs limited to skeuo background/function name.

### US-002 Slice — Verification and API adaptation

- **Goal:** Project typechecks, lints, builds, and renders cleanly; deviations recorded.
- **User Stories:** US-002
- **Tasks:** T4 (depends on T1–T3)
- **Independent validation:** `npx tsc --noEmit`, targeted eslint, `npm run build`, scope audit, manual spot-check.

## Task T1: Resync preview-03 cards from preview-01

**Priority:** P0
**Estimate:** 45m
**Dependencies:** none
**Covers:** FR-001, FR-003, FR-006

### Work
- [x] Confirm the card filename sets in `preview-01/cards/` and `preview-03/cards/` are identical (46 files).
- [x] For each flat card in `preview-01/cards/`, copy content into `preview-03/cards/`, rewriting only `@/components/ui/<component>` import specifiers to `@/components/ui/skeuo/<component>`.
- [x] Verify no non-skeuo `@/components/ui/*` imports remain in `preview-03/cards/`.
- [x] Verify normalized diff (skeuo prefix → flat) is empty for all 46 card pairs.
- [x] Confirm `git status` shows changes only under `components/preview/preview-03/cards/`.

### Acceptance Criteria
- [x] All 46 preview-03 cards match their preview-01 counterparts after normalizing the skeuo import prefix.
- [x] Each card imports only skeuo UI primitives (plus unchanged non-UI imports).
- [x] No files outside `preview-03/cards/` changed by this task.

### Files
- `components/preview/preview-03/cards/*.tsx` — modify (46 files)

### Verification
- [x] Filename set comparison passes (46 files).
- [x] Grep finds zero non-skeuo `@/components/ui/*` imports in `preview-03/cards/`.
- [x] Normalized diff loop reports no differences (PASS).
- [x] `git status --short` scope check (only `preview-03/cards/*` modified + untracked `.ai/`).

## Task T2: Resync preview-04 cards from preview-02

**Priority:** P0
**Estimate:** 45m
**Dependencies:** none
**Covers:** FR-002, FR-003, FR-006

### Work
- [x] Confirm the card filename sets in `preview-02/cards/` and `preview-04/cards/` are identical (46 files).
- [x] For each flat card in `preview-02/cards/`, copy content into `preview-04/cards/`, rewriting only `@/components/ui/<component>` import specifiers to `@/components/ui/skeuo/<component>`.
- [x] Verify no non-skeuo `@/components/ui/*` imports remain in `preview-04/cards/`.
- [x] Verify normalized diff (skeuo prefix → flat) is empty for all 46 card pairs.
- [x] Confirm `git status` shows changes only under `components/preview/preview-04/cards/`.

### Acceptance Criteria
- [x] All 46 preview-04 cards match their preview-02 counterparts after normalizing the skeuo import prefix.
- [x] Each card imports only skeuo UI primitives (plus unchanged non-UI imports).
- [x] No files outside `preview-04/cards/` changed by this task.

### Files
- `components/preview/preview-04/cards/*.tsx` — modify (46 files)

### Verification
- [x] Filename set comparison passes (46 files).
- [x] Grep finds zero non-skeuo `@/components/ui/*` imports in `preview-04/cards/`.
- [x] Normalized diff loop reports no differences (PASS).
- [x] `git status --short` scope check (only preview cards modified + untracked `.ai/`).

## Task T3: Align entry points

**Priority:** P0
**Estimate:** 20m
**Dependencies:** none
**Covers:** FR-004, FR-006

### Work
- [x] Verify `preview-03/index.tsx` matches `preview-01/index.tsx` apart from `bg-skeuo-background` vs `bg-muted dark:bg-background` and the component name; edit only if drift is found.
- [x] In `preview-04/index.tsx`, change the 7 column wrapper divs from `className="flex flex-col p-4"` to `className="flex flex-col p-px [contain-intrinsic-size:380px_1200px] [content-visibility:auto]"`.
- [x] Confirm preview-04 root/grid classes retain `bg-skeuo-background`, card import paths point to `preview-04/cards/*`, and card order matches preview-02.

### Acceptance Criteria
- [x] `preview-04/index.tsx` differs from `preview-02/index.tsx` only in `bg-skeuo-background` classes, `Preview04` function name, and `preview-04` import paths.
- [x] `preview-03/index.tsx` differs from `preview-01/index.tsx` only in `bg-skeuo-background` and `Preview03` name.

### Files
- `components/preview/preview-04/index.tsx` — modify
- `components/preview/preview-03/index.tsx` — verify (no change expected)

### Verification
- [x] Normalized index diff commands report only the expected differences (IDENTICAL after normalization for both galleries).
- [x] `git status --short` scope check.

## Task T4: Resolve API adaptations and run full verification

**Priority:** P0
**Estimate:** 1.5h
**Dependencies:** T1, T2, T3
**Covers:** FR-001, FR-002, FR-003, FR-004, FR-005, FR-006, NFR-001, NFR-002, NFR-003

### Work
- [x] Run `npx tsc --noEmit` and fix each error caused by a flat-vs-skeuo API difference with the minimal card-level adaptation per design §3.4; record each deviation.
- [x] If a skeuo export is missing or behavior cannot be replicated, stop and report the gap to the user (no flat fallback, no `components/ui/skeuo/` edits without approval).
- [x] Run `npx eslint components/preview/preview-03 components/preview/preview-04` and fix lint errors introduced by the sync.
- [x] Re-run normalized diffs and explicitly check the remaining hunks are only recorded adaptations.
- [x] Run `npm run build`.
- [x] Audit `git status --short` to confirm no changes outside `components/preview/preview-03/`, `components/preview/preview-04/`, and `.ai/` (and no changes to `components/ui/`).
- [x] Start the production server and smoke-check the page responds; manual visual light/dark and keyboard spot-check confirmed by user.

### Acceptance Criteria
- [x] Typecheck, targeted lint, and build exit 0.
- [x] Every remaining diff between flat and skeuo cards is a documented API adaptation.
- [x] No flat UI imports or flat primitive edits exist.
- [x] No runtime/console errors during manual spot-check; keyboard/focus behavior intact. (HTTP 200 smoke check passed; visual/keyboard check confirmed by user.)

### Files
- `components/preview/preview-03/cards/*.tsx` — modify only as needed for API adaptation (13 import-alias lines)
- `components/preview/preview-04/cards/*.tsx` — modify only as needed for API adaptation (included in the 13 lines)
- `.ai/sdd/specs/001-preview-skeuo-parity/` — update task checkboxes/status as evidence is gathered

### Verification
- [x] `npx tsc --noEmit` — exit 0
- [x] `npx eslint components/preview/preview-03 components/preview/preview-04` — exit 0
- [x] `npm run build` — exit 0
- [x] Normalized diff review / grep checks pass (zero remaining hunks after alias normalization)
- [x] `git status --short` scope audit passes
- [x] Manual dev render check in light and dark (user confirmed LGTM)

## Execution Notes — Recorded Deviations

- **Import alias for three skeuo exports (13 cards):** `components/ui/skeuo/input.tsx`, `label.tsx`, and `switch.tsx` export `SkeuoInput`, `SkeuoLabel`, and `SkeuoSwitch` while flat modules export `Input`, `Label`, and `Switch`. Cards were adapted minimally with aliased imports (`import { SkeuoInput as Input } from "@/components/ui/skeuo/input"` etc.) so the JSX body remains identical to the flat source.
  - preview-03: `account-access`, `cover-art`, `kitchen-island`, `new-milestone`, `popover-card`, `preferences`, `receiving-method` (7 cards)
  - preview-04: `github-profile`, `invite-team`, `report-bug`, `shipping-address`, `typography-specimen`, `ui-elements` (6 cards)
