# Design: Preview 03/04 Skeuo Parity Refactor

> Requirements: @requirements.md
> Status: Approved

## 1. Summary

Perform a literal, script-assisted resync of the two skeuo galleries:

- Copy each of the 46 card files from `components/preview/preview-01/cards/` to `components/preview/preview-03/cards/`, rewriting only module specifiers that start with `@/components/ui/` to `@/components/ui/skeuo/`.
- Copy each of the 46 card files from `components/preview/preview-02/cards/` to `components/preview/preview-04/cards/` under the same import-rewrite rule.
- Align `preview-04/index.tsx` column wrapper classes with `preview-02/index.tsx` while keeping `bg-skeuo-background`; `preview-03/index.tsx` needs no structural change.
- Resolve remaining type/lint failures by minimal card-level adaptations; escalate missing exports or unreplicable behavior.

## 2. Requirements Mapping

| Requirement | Design Coverage |
|-------------|-----------------|
| FR-001 | §3.1 card copy rule for preview-01 → preview-03 |
| FR-002 | §3.1 card copy rule for preview-02 → preview-04 |
| FR-003 | §3.2 import rewrite rule |
| FR-004 | §3.3 entry-point alignment |
| FR-005 | §3.4 mismatch protocol, §9 edge cases, §13 TD-003 |
| FR-006 | §3.5 scope guard, §12 migration/rollout |
| NFR-001 | §15 verification strategy |
| NFR-002 | §15 manual render check |
| NFR-003 | §10 accessibility notes |

## 3. Technical Approach

### 3.1 Card copy rule

For every filename `X.tsx` present in the flat gallery's `cards/` directory, write the tracked skeuo counterpart as the verbatim flat file content with the import rewrite from §3.2 applied. Both file sets are verified equal by filename before copying (46 files each; no additions or removals expected).

### 3.2 Import rewrite rule

Rewrite only module specifiers matching `@/components/ui/<component>` → `@/components/ui/skeuo/<component>` in `import ... from "..."` / `export ... from "..."` statements. All other imports remain byte-identical:

- `react`, `recharts`, `cn`, `next/image`, `next/link`, `@remixicon/react`
- `@/hooks/*`, `@/lib/*`, `@/components/preview/*`

Resulting skeuo card files must contain zero imports matching `@/components/ui/<component>` that are not under `@/components/ui/skeuo/`.

### 3.3 Entry-point alignment

- `preview-03/index.tsx`: already identical to `preview-01/index.tsx` except `bg-skeuo-background` (no `bg-muted dark:bg-background`). Verify only; no edit expected.
- `preview-04/index.tsx`: update the 7 column wrapper divs from `className="flex flex-col p-4"` to `className="flex flex-col p-px [contain-intrinsic-size:380px_1200px] [content-visibility:auto]"` to match `preview-02/index.tsx`. Keep `bg-skeuo-background` root/grid backgrounds, `Preview04` function name, and all card import specifiers pointing at `@/components/preview/preview-04/cards/*` and card order identical to preview-02.

### 3.4 Mismatch protocol

1. Run `npx tsc --noEmit` after the copy.
2. For each error caused by a flat-vs-skeuo API difference in a copied card, apply the smallest card-level adjustment that preserves the composition and records the deviation (e.g. rename a prop/variant, drop an unsupported non-essential prop, adjust a type import).
3. If a skeuo export referenced by a card is entirely missing or the behavior cannot be replicated with existing skeuo components, stop, report the file/component and the options to the user, and await direction. Do not import flat `@/components/ui/*` as a fallback and do not edit `components/ui/skeuo/` without explicit approval.

### 3.5 Scope guard

Only files under `components/preview/preview-03/` and `components/preview/preview-04/` may change. `components/ui/`, `components/ui/skeuo/`, `preview-01`, and `preview-02` stay untouched (verify with `git status`/`git diff --stat`).

## 4. Component / Module Structure

```text
components/preview/
  preview-01/cards/*.tsx   (reference, unchanged)
  preview-02/cards/*.tsx   (reference, unchanged)
  preview-03/
    index.tsx              (verify unchanged)
    cards/*.tsx            (rewritten from preview-01)
  preview-04/
    index.tsx              (column wrapper classes aligned with preview-02)
    cards/*.tsx            (rewritten from preview-02)
```

## 5. Data Model / State

Not applicable — showcase components only; per-card local state comes verbatim from the flat source cards.

## 6. API / Integration Contract

Not applicable — no new external APIs. The internal contract is the skeuo component export surface in `components/ui/skeuo/*`, which must satisfy the flat card usages after import rewrite (or be adapted per §3.4).

## 7. Security / Permissions / Privacy

Not applicable.

## 8. User Flows

```mermaid
flowchart TD
    A[Open preview 03/04] --> B[DesignSystemPreview renders gallery]
    B --> C[Each card uses skeuo components]
    C --> D[Composition matches flat preview 01/02]
```

## 9. Edge Cases

| Case | Expected Behavior |
|------|-------------------|
| Flat card imports a type from a UI module that skeuo does not export | Minimal card-level type fix if behavior unchanged; otherwise follow §3.4 and ask |
| Skeuo component has different variant/prop names | Minimal card-level adaptation recorded in execution notes |
| Flat card imports a component file with no skeuo counterpart | Stop and report gap (no flat fallback) |
| Filename present in flat but not skeuo (or vice versa) | Verify sets equal before copy; report mismatch instead of creating/deleting unexpectedly |
| Card contains `dark:` classes copied from flat source | Keep literal per Direction A (D-001); no extra cleanup in this feature |
| Non-UI `@/components/ui`-looking paths (none expected) | Rewrite rule anchored to exact `@/components/ui/<component>` prefix only |

## 10. Accessibility / UX Notes

Interactive controls inherit flat card markup and the skeuo primitives' focus/aria treatment; no accessibility regressions intended. Manual check that dialogs, menus, toggles, and tabs remain keyboard-operable in both themes.

## 11. Observability / Operations

Not applicable.

## 12. Migration / Rollout

Single-step refactor on `main` (user decides on commit). Rollback is `git checkout` of `components/preview/preview-03` and `components/preview/preview-04`.

## 13. Technical Decisions

### TD-001: Verbatim copy with specifier-only rewrite

- **Decision:** Generate skeuo cards by reading flat card files and replacing only the `@/components/ui/` import prefix before writing.
- **Why:** Guarantees maximum structural/content parity and a mechanically verifiable diff per FR-001–FR-003.
- **Trade-off:** Flat-specific class overrides (e.g. `text-2xl tabular-nums`) return to the skeuo galleries; visual polish is deferred.
- **Alternatives considered:** Manual per-card re-curation (Direction B), audit-first report (Direction C).

### TD-002: Normalized diff as parity check

- **Decision:** Verify parity by diffing each flat card against its skeuo counterpart after normalizing `@/components/ui/skeuo/` → `@/components/ui/`; only documented API-adaptation hunks may remain.
- **Why:** Turns "mirrors structure and content" into an automatable check.
- **Trade-off:** Requires maintaining a list of accepted deviation hunks.
- **Alternatives considered:** Eyeballing 90 files.

### TD-003: Card-level adaptation, escalate gaps

- **Decision:** Fix API mismatches inside preview cards only; stop on missing exports/behavior gaps.
- **Why:** Honors D-002 and keeps `components/ui/skeuo/` stable unless the user approves expansion.
- **Trade-off:** Some gaps wait on user decisions.
- **Alternatives considered:** Extending skeuo primitives inline (rejected as scope creep), flat fallback (rejected by FR-003/FR-005).

### TD-004: Align preview-04 column wrappers

- **Decision:** Change preview-04's 7 column wrappers from `p-4` to preview-02's `p-px [contain-intrinsic-size:380px_1200px] [content-visibility:auto]`.
- **Why:** User-approved structural parity for entry points; also restores content-visibility performance behavior.
- **Trade-off:** Changes column padding from 16px to 1px plus gap-based spacing, matching preview-02.
- **Alternatives considered:** Keep `p-4` (rejected by user).

## 14. Risks

| Risk | Impact | Mitigation |
|------|--------|------------|
| Skeuo component APIs diverge from flat ones | Medium | Run `tsc` early; apply §3.4; escalate missing exports |
| Copy accidentally overwrites intentional skeuo fixes | Medium | User explicitly chose literal resync (D-001); existing skeuo fixes are superseded by parity |
| Reintroducing `dark:` / shadcn semantic classes into skeuo cards | Low-Medium | Literal copy is the chosen contract; flag any visual issue for a follow-up feature rather than silently diverging |
| Missing card file on either side | Low | Compare filename sets before copy; stop on mismatch |

## 15. Verification Strategy

- Typecheck: `npx tsc --noEmit` (repo-wide)
- Lint: `npx eslint components/preview/preview-03 components/preview/preview-04`
- Build: `npm run build`
- Parity check: normalized diff per card pair (TD-002) + grep confirming no non-skeuo `@/components/ui/*` imports remain in preview-03/04.
- Scope check: `git status --short` shows changes only under `components/preview/preview-03/`, `components/preview/preview-04/`, and `.ai/`.
- Manual: `npm run dev`, cycle preview 03 and 04 switching, spot-check rendered cards in light and dark; no test runner exists.

## 16. Implementation FAQ

**Q:** The copied card has a className that references flat tokens (`text-muted-foreground`, `bg-muted`). Should I rewrite them to skeuo tokens?
**A:** No. Direction A is literal resync; only fix errors/lint failures required to build, and record visual token mismatches for follow-up.

**Q:** A skeuo component lacks a prop that the flat card passes. Can I add the prop to `components/ui/skeuo/`?
**A:** Only with explicit user approval. Otherwise adapt the card per §3.4.

**Q:** Should formatting be changed to match Prettier (semicolons)?
**A:** No — copy flat source verbatim, which is semicolon-free generator style; do not run `prettier --write` on `components/ui/` or previews.

**Q:** Do preview-03/04 card files keep their existing imports for `cn` etc.?
**A:** Yes, copied verbatim from flat cards (`import { cn } from "cn"`).
