# SDD Handoff Brief: Preview 03/04 Skeuo Parity Refactor

> Status: Approved
> Readiness: Ready for release
> Updated: 2026-12-22

## Metadata

- **Spec ID:** `001-preview-skeuo-parity`
- **Spec Path:** `.ai/sdd/specs/001-preview-skeuo-parity/`
- **Current .status:** `review:done`
- **Source Inputs:** `.ai/sdd/ideas/001-skeuo-preview-parity.md`

## Product / Feature Summary

- **User / Audience:** design-system maintainer / design reviewer
- **Problem:** `preview-03`/`preview-04` skeuo galleries drifted from flat `preview-01`/`preview-02` cards.
- **Outcome:** skeuo galleries mirror the flat compositions card-for-card using skeuo primitives.
- **Scope:** 92 card files (46 per gallery), entry-point wrapper alignment, minimal API adaptations, full verification.
- **Out of Scope:** visual polish, flat gallery edits, extending skeuo primitives without approval, test framework setup.

## Requirements Summary

- **Key User Stories:** `US-001`, `US-002`
- **Must Have Functional Requirements:** `FR-001` (preview-03 parity), `FR-002` (preview-04 parity), `FR-003` (skeuo import substitution), `FR-004` (entry-point alignment), `FR-005` (API mismatch protocol), `FR-006` (no collateral changes)
- **Important NFRs:** `NFR-001` verification passes, `NFR-002` no runtime/console errors, `NFR-003` keyboard/focus behavior preserved
- **Acceptance Notes:** Literal copy with only import-prefix rewrite; three skeuo export-name mismatches handled with import aliases in 13 cards.

## Design Summary

- **Approach:** Verbatim copy of flat card files with `@/components/ui/` → `@/components/ui/skeuo/` specifier rewrite; align preview-04 column wrappers; minimal card-level API fixes; normalized diff as parity check.
- **Components / Modules:** `components/preview/preview-03/*`, `components/preview/preview-04/*`
- **Data / State:** Not applicable
- **APIs / Integrations:** Internal skeuo component export surface in `components/ui/skeuo/*`
- **Technical Decisions:** `TD-001` verbatim copy + import rewrite, `TD-002` normalized diff parity check, `TD-003` card-level adaptation + gap escalation, `TD-004` preview-04 column wrapper alignment
- **Risks / Constraints:** Skeuo API divergence; literal copy restores flat-only class overrides; no edits to `components/ui/` flat or skeuo primitives.

## Implementation Plan

- **Task Source:** `.ai/sdd/specs/001-preview-skeuo-parity/tasks.md`
- **Recommended Order:** `T1` → `T2` → `T3` → `T4` (all complete)
- **Key Tasks:** `T1` preview-03 cards, `T2` preview-04 cards, `T3` entry points, `T4` API adaptations + verification
- **Likely Files / Areas:** `components/preview/preview-03/cards/*.tsx`, `components/preview/preview-04/cards/*.tsx`, `components/preview/preview-03/index.tsx`, `components/preview/preview-04/index.tsx`

## Verification Plan

```text
Command: npx tsc --noEmit
Result: exit 0

Command: npx eslint components/preview/preview-03 components/preview/preview-04
Result: exit 0

Command: npm run build
Result: exit 0

Command: normalized diff + grep + scope audits
Result: 0 diffs after normalization, 0 non-skeuo UI imports, scope clean

Command: HTTP smoke check + manual visual check
Result: HTTP 200; user confirmed LGTM
```

## Review / Release Notes

- **Review Artifact:** `.ai/sdd/specs/001-preview-skeuo-parity/review.md`
- **Review Verdict:** Approved with follow-ups
- **Known Follow-ups:** Flat-specific class overrides reintroduced by literal resync (low severity, accepted trade-off of D-001; separate polish feature if desired).

## Handoff Readiness

- **Ready for Implementation:** yes (done)
- **Ready for QA:** yes
- **Ready for Release:** yes
- **Blockers:** none
- **Recommended Next Action:** commit changes when ready (`components/preview/preview-03/`, `components/preview/preview-04/`, and `.ai/`).
