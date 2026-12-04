# Implementation Plan: Skeuomorphic Component Anomaly Audit & Fixes

**Spec**: [spec.md](./spec.md) · **Constitution check**: pass (fixes restore
parity with the flat set; depth recipes and tokens are unchanged)

## Research / audit findings

Full audit of the skeuo set (65 files) vs the flat set, and the 92 ported
showcase cards vs their originals. Severity rollup: 3 HIGH, 7 MED, 9 LOW.

**HIGH**

- H1. **Label association broken.** The skeuo label renders a `<span>` and the
  field label inherits it, so no `<label>` element exists — `htmlFor` is inert
  and click-to-focus is broken across ~20 ported forms in both skeuo previews.
  Fix: restore the flat label element semantics (`<label>` + `htmlFor` +
  peer-disabled classes) while keeping the engraved skin.
- H2. **Square slider thumb.** The ported slider knob lost its round shape.
  Fix: restore from the flat original's geometry.

**MEDIUM**

- M1. Switch lost its invalid-state cue (flat has `aria-invalid` styling).
- M2. Button lost `aria-invalid` styling.
- M3. Button size ladder shrank (missing xs / icon-xs / icon-sm / icon-lg) and
  geometry diverged (padding, gaps, radius, button-group corner coordination).
  Ports worked around this with ad-hoc class strings.
- M4. Input geometry diverged (padding, radius, text size) and lost the
  file-input styles.
- M5. Switch footprint ~2× the flat footprint at equal `size` values.
- M6. `variant` props dropped from ported composite APIs (questionnaire,
  message-scroller, carousel, attachment, input-group) instead of being mapped
  to skeuo-appropriate classes internally.
- M7. One collapsible card lost its inner ghost button wrapper (hit-area and
  chrome); two cards had footer-button size drift.

**LOW**

- L1. Label/field/progress typography drifts one step from the flat hierarchy
  (engraved treatment). Kept as a documented skeuo skin exception (docs §5) —
  the engraved label IS the style.
- L2. Pagination lost the flat hardcoded size contract.
- L3. Card-title semantics (headings) became spans in five de-chromed cards.
- L4. Two components dropped the flat's `"use client"` directive.

## Design

1. **Parity rule** (from spec FR-6): for each fixed component, start from the
   flat source and reapply only the skeuo skin — `skeuo-*` utilities, token
   fills, outline focus — so geometry, API, and behavior match exactly.
   Variants/props dropped during porting are restored, with variant styling
   mapped to skin classes (ghost ≡ transparent fill, outline ≡ bordered
   raised, secondary/muted ≡ recessed or muted fill).
2. **Engraved labels stay.** The uppercase engraved label treatment is the
   documented skeuo skin (docs §5); element semantics (`<label>`, `htmlFor`,
   click-to-focus) are restored per H1.
3. **Ported cards** get the same fixes by diffing each flagged card against
   its flat original and restoring the lost wrapper/size/semantics.
4. **No new tokens or utilities.** Where a fix seems to need one, it's a sign
   the mapping is wrong.

## Verification strategy

- `npx tsc --noEmit`, eslint over the touched folders, `npm run build`
- Label-association spot check in ported forms (`htmlFor` present and matching
  an existing control id)
- Re-run the category audits that failed: no square thumbs, size ladders
  complete, `variant` accepted where the flat API had it, file-input styles
  present
- `git diff --stat components/ui/` still empty (flat set untouched)

## Constitution deviations

None.
