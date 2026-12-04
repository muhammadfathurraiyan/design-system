# Feature Spec: Rim & Fade Depth for All Skeuomorphic Components

**Feature**: `003-skeuo-rim-fade` · **Status**: Draft

## Problem

The rim highlight and bottom fade (gradient darkening) depth treatment
currently exists only on the Card component (and whatever opt-ins call
`skeuo-fill-fade`). The rest of the skeuomorphic set renders with a bare top
rim and flat fills, so depth is inconsistent across the set.

## User Stories & Scenarios

- **US1 — Consistent depth** (P1)
  - AS a reviewer I WANT every filled skeuomorphic element to carry the same
    rim + fade treatment as the Card SO THAT the set reads as one physical
    system.
  - Scenario: given any raised skeuomorphic element, when rendered, then it
    shows the top rim catch-light and a bottom fade darkening.
  - Edge cases: very small parts (dots, badges); elements with images.

- **US2 — Fade derived from the fill** (P1)
  - AS a designer I WANT the fade's end color and the rim's fade target to be
    derived from each component's own fill color SO THAT the effect never
    clashes with the fill.
  - Scenario: given two elements with different fills, when rendered, then
    each fade darkens toward its own fill's darker tone, not a shared gray.
  - Edge cases: near-black fills (cannot darken); white fills in dark mode.

- **US3 — Opt-in, no regressions** (P2)
  - AS a developer I WANT the fade as a separate class and the rim as shadow
    utilities SO THAT either can be applied or omitted without side effects.
  - Scenario: given an element without the fade class, when rendered, then it
    has a flat fill and rim only.
  - Edge cases: wells (inputs/tracks) never fade; focus/invalid unaffected.

## Functional Requirements

- **FR-1**: Every skeuomorphic element that owns a raised fill MUST carry the
  rim and fade treatment; wells and transparent/quiet elements MUST NOT.
- **FR-2**: The fade end color MUST be a darker tone of the element's own
  fill, defined per fill (no shared gray); fills that cannot darken (black)
  MUST degrade to no visible fade without breaking rendering.
- **FR-3**: The fade MUST be a standalone utility class, additive via
  className; the rim MUST remain Tailwind shadow theme variables.
- **FR-4**: No raw colors, no `dark:` overrides, ≤3 layers, focus via
  `outline`; docs and constitution updated in the same change.

## Non-functional Requirements

- **NFR-1**: Depth is decorative; state stays in color/text/aria.
- **NFR-2**: All colors theme via tokens; oklch values written in full
  3-component form (browser quirk: 2-component oklch with slash alpha is
  rejected, silently dropping declarations).

## Out of scope

- Changing recipe geometry (offsets/spreads), the flat set, or the previews'
  card composition.

## Review checklist

- [x] Every FR is testable
- [x] No implementation details — that belongs in plan.md
- [x] Edge cases named for every story
