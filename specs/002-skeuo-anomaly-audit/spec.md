# Feature Spec: Skeuomorphic Component Anomaly Audit & Fixes

**Feature**: `002-skeuo-anomaly-audit` · **Status**: Draft

## Problem

The skeuomorphic set (`components/ui/skeuo/`, 65 files) was produced by porting
the flat set, and the showcase previews were produced by porting card catalogs.
The ports preserved structure but introduced a class of silent regressions —
lost accessibility associations, divergent component APIs, visual-contract
violations, and port-fidelity gaps — that have not been systematically audited
or fixed. Users of the skeuo set get components that compile and render but
behave or degrade accessibly worse than the flat originals.

## User Stories & Scenarios

- **US1 — Accessible labels** (P1)
  - AS a screen-reader user I WANT every skeuo form control associated with
    its label SO THAT forms read correctly without sight.
  - Scenario: given a skeuo form field, when focused, then its accessible name
    matches the flat component's accessible name.
  - Edge cases: sr-only labels; label-click focuses the control; multiple
    fields per form.

- **US2 — API and geometry parity** (P1)
  - AS a developer I WANT skeuo components to accept the same props, export
    the same names, and share the flat components' geometry SO THAT
    substitution is mechanical and layout is unaffected (except documented,
    intentional divergences).
  - Scenario: given a flat call site, when the import is switched to the skeuo
    counterpart, then it compiles without class-string workarounds.
  - Scenario: given a skeuo component and its flat counterpart side by side,
    when compared, then rounded corners, element sizes, padding, gaps, and
    font sizes match exactly.
  - Edge cases: polymorphic render props; size ladders; variant props;
    components whose flat original has no depth treatment.

- **US2b — Color/shadow is the only difference** (P1)
  - AS a designer I WANT the skeuo set to differ from the flat set ONLY in
    color theme and shadow/depth treatment SO THAT the skeuo style is a skin,
    not a different component.
  - Scenario: given the two component folders, when diffed structurally, then
    layout, spacing, radius, typography, and motion classes are identical and
    only fills, depth, and focus treatment differ.

- **US3 — Visual contract conformance** (P1)
  - AS a reviewer I WANT every skeuo component to satisfy the constitution SO
    THAT the style is consistent.
  - Scenario: given any skeuo element, when audited, then it has ≤3 shadow
    layers, a top light direction, token-only colors, outline focus, and no
    theme-specific class overrides.
  - Edge cases: emissive/special elements (spinner, skeletons); elements with
    no depth in the flat original.

- **US4 — Behavior parity** (P2)
  - AS a user I WANT skeuo interactive components to behave identically to the
    flat ones SO THAT switching sets changes only looks.
  - Scenario: given a controlled or uncontrolled switch/checkbox/slider, when
    interacted with by pointer or keyboard, then state, events, and aria state
    match the flat component.
  - Edge cases: disabled; invalid; reduced motion.

- **US5 — Port fidelity** (P2)
  - AS a reviewer I WANT each showcase card in the skeuo previews to carry the
    same content, data, and interactions as its flat original SO THAT the
    galleries are true 1:1 ports.
  - Scenario: given a ported card, when compared side-by-side with the flat
    original, then headings, values, rows, charts, icons, and interactive
    behavior are all present.
  - Edge cases: cards whose flat original uses raw colors for functional
    elements (e.g. scannable codes).

## Functional Requirements

- **FR-1**: Every audit finding MUST be fixed or explicitly documented as an
  accepted deviation in the SDD; no finding may be silently dropped.
- **FR-2**: Fix MUST NOT change the flat set (`components/ui/`) or the visual
  contract documents except where a fix requires a token/utility correction,
  which MUST update docs in the same change.
- **FR-3**: Each fix MUST keep the component compiling, linting, and building
  (`tsc`, eslint, `next build`).
- **FR-4**: Fixes MUST be retheme-neutral: they may not reintroduce raw
  colors, `dark:` overrides, ad-hoc shadow stacks, or box-shadow focus rings.
- **FR-5**: After fixes, an automated audit (raw colors, `dark:`, shadow
  budgets, ring-focus patterns, flat-set imports inside the skeuo set) MUST
  return zero violations.
- **FR-6**: Every skeuo component MUST match its flat counterpart's geometry
  (border radius, width/height, padding, gap, font size/weight) and API
  exactly; the only permitted differences are color/depth treatment
  (skeuo utilities and tokens) and the focus treatment (outline).

## Non-functional Requirements

- **NFR-1**: Accessibility parity with the flat set (contrast, focus, label
  association, state exposure, reduced motion).
- **NFR-2**: Theming via tokens only in both themes.
- **NFR-3**: Shadow budget ≤3 layers per element maintained.

## Visual contract

Unchanged from `001-industrial-ui-kit` — see `docs/skeuomorphism.md` and
`.specify/memory/constitution.md`. Fixes must conform, not extend it.

## Out of scope

- New components or new showcase cards
- Changing the flat set or its styling
- Redesigning the depth recipes or tokens (only correcting violations)

## Review checklist

- [x] Every FR is testable (an assertion, not an intention)
- [x] No implementation details (component names, class strings) — that
      belongs in plan.md
- [x] Edge cases named for every story
