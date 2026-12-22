# Feature: Preview 03/04 Skeuo Parity Refactor

> Status: Approved
> Source: `.ai/sdd/ideas/001-skeuo-preview-parity.md`

## Overview

Refactor the two skeuo showcase galleries (`components/preview/preview-03/` and `components/preview/preview-04/`) so their card compositions are literal copies of the flat galleries (`preview-01` and `preview-02` respectively), with UI primitive imports switched to the skeuo set (`@/components/ui/skeuo/*`). This lets reviewers compare the same compositions in flat and skeuo visual languages.

## Business Context

`preview-03`/`preview-04` drifted from `preview-01`/`preview-02` in structure, content, and class usage since a Dec 8 curation pass. Re-syncing them restores side-by-side comparability for design review and keeps the skeuo gallery a trustworthy mirror of the flat one.

## User Stories

### US-001: Compare identical compositions across flat and skeuo galleries

**As a** design-system maintainer or reviewer
**I want** every card in `preview-03` to mirror its `preview-01` counterpart and every card in `preview-04` to mirror its `preview-02` counterpart, rendered with skeuo primitives
**So that** I can review the same composition in both visual languages without structure or content differences.

**Acceptance Criteria:**
- [ ] Each `preview-03/cards/<name>.tsx` matches `preview-01/cards/<name>.tsx` in structure, content, and non-UI imports, differing only in UI primitive import paths (`@/components/ui/*` → `@/components/ui/skeuo/*`) and recorded minimal API adaptations.
- [ ] Each `preview-04/cards/<name>.tsx` matches `preview-02/cards/<name>.tsx` under the same rule.
- [ ] Every card's skeuo gallery renders with skeuo primitives only — no flat `@/components/ui/*` component imports in `preview-03`/`preview-04`.

### US-002: Verify the refactor is safe

**As a** maintainer
**I want** the project to typecheck, lint, and build after the refactor
**So that** the galleries remain shippable and free of runtime/type regressions.

**Acceptance Criteria:**
- [ ] `npx tsc --noEmit` passes.
- [ ] `npx eslint components/preview/preview-03 components/preview/preview-04` passes.
- [ ] `npm run build` passes.
- [ ] All cards in `preview-03`/`preview-04` still render without runtime errors.

## Functional Requirements

### FR-001: Preview-03 mirrors preview-01 card-by-card — Must Have

WHEN a reviewer opens preview-03
THE SYSTEM SHALL present the same set of cards, in the same order, with the same composition and content as preview-01
SO THAT flat and skeuo galleries can be compared side by side.

### FR-002: Preview-04 mirrors preview-02 card-by-card — Must Have

WHEN a reviewer opens preview-04
THE SYSTEM SHALL present the same set of cards, in the same order, with the same composition and content as preview-02
SO THAT flat and skeuo galleries can be compared side by side.

### FR-003: Skeuo primitive substitution — Must Have

WHEN a card in preview-03 or preview-04 imports a component from `@/components/ui/*`
THE SYSTEM SHALL import the corresponding component from `@/components/ui/skeuo/*` instead, leaving non-UI imports (`react`, `recharts`, `cn`, `@/lib/*`, `@/hooks/*`, `next/*`, etc.) unchanged
SO THAT the skeuo galleries use only the skeuo component set.

### FR-004: Gallery entry points stay aligned — Must Have

THE SYSTEM SHALL keep `preview-03/index.tsx` and `preview-04/index.tsx` importing the same card modules in the same order as their flat counterparts (with import paths pointing at their own gallery's cards), while preserving their existing skeuo background treatment
SO THAT all cards are reachable in the skeuo galleries and the page background remains skeuo-styled.

### FR-005: API mismatch handling — Must Have

WHEN a skeuo component's API differs from the flat component a copied card uses (missing prop, variant, or type mismatch)
THE SYSTEM SHALL adapt the card code minimally to fit the skeuo API and record the deviation
IF a required export is completely missing or a flat behavior cannot be replicated with existing skeuo components
THE SYSTEM SHALL stop and report the gap to the user before proceeding further, without falling back to a flat component
SO THAT the refactor stays mechanical and no silent scope expansion or flat regression occurs.

### FR-006: No unintended collateral changes — Must Have

THE SYSTEM SHALL NOT modify `components/ui/` flat primitives, `preview-01`, or `preview-02`
SO THAT the flat baseline remains intact for comparison.

## Non-Functional Requirements

### NFR-001: Verification

- Typecheck (`npx tsc --noEmit`), targeted lint (`npx eslint components/preview/preview-03 components/preview/preview-04`), and production build (`npm run build`) all pass.

### NFR-002: Runtime reliability

- No runtime errors or console errors introduced when rendering any card in preview-03 or preview-04 in light or dark theme.

### NFR-003: Accessibility

- Interactive controls in the refactored cards retain the keyboard and focus behavior of their flat counterparts (or the skeuo primitive's accessible behavior where adapted).

## Out of Scope

- Visual redesign or polishing of preview-03/04 beyond literal parity and required API adaptations.
- Updating `preview-01`/`preview-02` structure, styling, or content.
- Modifying `components/ui/` (flat) or extending `components/ui/skeuo/` without explicit approval.
- Adding a test framework or automated parity test suite.
- Refactoring `preview-03`/`preview-04` `index.tsx` layouts beyond import-path alignment.

## Decisions

### D-001: Literal resync direction

**Decision:** Copy `preview-01`/`preview-02` card code verbatim into `preview-03`/`preview-04`, swapping only UI primitive imports to skeuo.
**Reason:** User chose Direction A for maximum structural and content parity and a deterministic, reviewable transform.
**Source:** Idea `001` exploration (`/sdd-kit:idea`)
**Impacts:** FR-001, FR-002, FR-003, US-001

### D-002: Card-level API adaptation with gap escalation

**Decision:** Where skeuo APIs differ, make minimal card-level adaptations and record them; stop and ask if an export is missing or behavior cannot be replicated.
**Reason:** Keeps resync mostly mechanical while avoiding silent scope expansion into `components/ui/skeuo/` or flat fallbacks.
**Source:** Q-001
**Impacts:** FR-005

### D-003: Preserve skeuo entry-point backgrounds

**Decision:** Keep `preview-03/index.tsx` and `preview-04/index.tsx` existing `bg-skeuo-background` treatment; only align card import lists/order with flat counterparts.
**Reason:** Entry points already match flat layouts apart from intentional skeuo background tokens.
**Source:** Direct user confirmation in idea exploration
**Impacts:** FR-004

## Questions

### Q-001: How should flat/skeuo API mismatches be handled?

**Status:** answered
**Why it matters:** Determines whether the refactor can modify skeuo primitives or must adapt card code, and when to pause for approval.
**Recommended:** Option A — Adapt card, flag gaps.

| Option | Answer | Choose this if... | Impact |
|--------|--------|-------------------|--------|
| A | Minimal card-level adaptation, flag unresolvable gaps | Keeping changes inside preview galleries | FR-005 as written |
| B | Stop on any mismatch beyond imports | Strictest literal copy | Slower, more user back-and-forth |
| C | Extend skeuo components | Gaps should be fixed at primitive level | Expands scope to `components/ui/skeuo/` |

## Glossary

- **Flat gallery:** `preview-01`/`preview-02`, using `components/ui/*`.
- **Skeuo gallery:** `preview-03`/`preview-04`, using `components/ui/skeuo/*`.
- **Literal resync:** Copying card code from flat gallery to skeuo gallery with only import-substitution and minimal build-driven fixes.
