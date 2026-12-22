# Idea: Preview 03/04 Skeuo Parity Refactor

> Status: captured
> Created: 2026-12-22

## Raw Idea

Refactor `preview-03` and `preview-04`: for `preview-03`, follow `preview-01` structure and code but use skeuo components; for `preview-04`, follow `preview-02` structure and code but use skeuo components. Set up SDD first (installed `sdd-kit`).

## Problem Space

- `preview-03`/`preview-04` are older, curated skeuo snapshots (last touched Dec 8, `1a97ffb`) that have drifted in structure, content, and class usage from `preview-01`/`preview-02`.
- Reviewers cannot compare the same composition in flat and skeuo galleries because the card code differs.
- `preview-01`/`preview-02` were created earlier and never updated; `preview-03`/`preview-04` already import from `components/ui/skeuo/*`, and every flat component they use has a skeuo counterpart file.

## Target Users

- Design-system maintainer / reviewer comparing flat vs skeuo galleries.

## Current Alternatives

- Manual per-card comparison and hand edits; no automated parity check.

## Desired Outcome

- `preview-03` cards are literal copies of `preview-01` cards with flat imports swapped to skeuo imports (and minimal fixes only where required to build/typecheck).
- `preview-04` cards are literal copies of `preview-02` cards with the same import swap.
- Both skeuo galleries typecheck, lint, and build cleanly and render correctly in light and dark.

## Possible Directions

### Direction A: Literal resync (chosen)

- **Description:** Copy `preview-01`/`preview-02` cards verbatim into `preview-03`/`preview-04`, swap `@/components/ui/*` imports to `@/components/ui/skeuo/*`, keep skeuo `index.tsx` backgrounds, apply only minimal build-driven fixes for missing skeuo exports.
- **Pros:** Maximum structural and content parity; simple deterministic transform; easy to review.
- **Cons:** Reintroduces flat-specific class overrides (e.g. `text-2xl`, `tabular-nums`, flex overrides) that skeuo primitives previously absorbed; may need follow-up visual polish.
- **Risks:** Skeuo exports/variants may differ from flat APIs; subtle visual regressions in skeuo tokens/components; some flat component props may not exist on skeuo counterparts.

### Direction B: Parity with skeuo curation

- **Description:** Copy structure/content but preserve Dec 8 class simplifications where skeuo primitives provide styling.
- **Pros:** Visual consistency with current skeuo design. **Cons:** More judgment, slower, less literal. **Risks:** Inconsistent curation.

### Direction C: Audit-first

- **Description:** Produce a full per-card delta report before transforming.
- **Pros:** Complete visibility. **Cons:** Extra ceremony for a mechanical transform. **Risks:** Delays work.

## Open Questions

- Which skeuo exports/APIs differ from flat counterparts, and what minimal adaptations are allowed? (Resolve during implementation via `tsc` and targeted fixes.)
- Should `preview-03`/`preview-04` keep the skeuo background classes in `index.tsx`? (Yes — already in sync except background; preserve.)

## Constraints

- Timeline: no explicit deadline.
- Budget: N/A.
- Technology: Next.js 16, React 19, Base UI, Tailwind v4, TypeScript; no test runner.
- Team: solo maintainer with AI assistance.
- Existing product constraints: flat primitives in `components/ui/` stay untouched; skeuo contract in `docs/skeuomorphism.md`; AGENTS.md conventions.

## Signals of Value

- `npx tsc --noEmit`, `npm run lint`, `npm run build` pass; diff between `preview-01`/`preview-03` cards is limited to import paths and justified fixes.

## Recommendation

- [ ] Drop
- [ ] Keep exploring
- [ ] Create PLAN
- [x] Create REQUIREMENTS directly

**Reason:** Chosen Direction A; scope is clear and bounded to two preview galleries with a mechanical rule. PLAN not required.
