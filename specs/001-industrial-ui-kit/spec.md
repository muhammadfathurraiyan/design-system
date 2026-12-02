# Feature Spec: Industrial Soft Skeuomorphic UI Kit

**Feature**: `001-industrial-ui-kit` · **Status**: Ready

## Problem

The design system only showcases flat shadcn-style components. There is no
support — tokens, components, or showcase section — for the solid-surface,
dual-shadow "industrial soft skeuomorphic" style (hardware panels, engraved
labels, LED indicators, controls that visibly press into the panel), so that
aesthetic cannot be used or demonstrated in this system.

## User Stories & Scenarios

- **US1 — Depth tokens** (P1)
  - AS a developer I WANT panel, raised, inset, highlight, shadow, and LED
    tokens defined for both themes SO THAT skeuomorphic components theme
    correctly in light and dark.
  - Scenario: given dark mode, when a raised element renders, then its shadows
    reduce contrast but keep the same above-left light direction.
  - Edge cases: system light/dark switch without a flash; high-contrast or
    forced-colors mode still leaves text readable; LED hues remain distinct.

- **US2 — Push button** (P1)
  - AS a user I WANT a raised button that sinks when pressed SO THAT the control
    feels physical and the press is obvious.
  - Scenario: given a raised button, when pressed by pointer or keyboard (Space
    or Enter), then it keeps its fill, switches to an inset depth treatment,
    travels 1px, and remains focus-visible.
  - Scenario: given a persistent toggle button, when its state changes, then the
    inset treatment persists and `aria-pressed` reports the state.
  - Edge cases: long label truncates; disabled button does not react and is
    announced disabled; `prefers-reduced-motion` still shows the pressed state
    without animation.

- **US3 — Toggle switch** (P1)
  - AS a user I WANT a panel-style switch with an LED SO THAT on/off is legible
    at a glance.
  - Scenario: given a recessed track and raised thumb, when switched on, then
    the thumb moves to the opposite position and an adjacent LED lights in the
    state color.
  - Edge cases: keyboard Space toggles; the switch exposes its checked state
    independently of the LED; disabled state is visibly and programmatically
    disabled; RTL mirrors the travel direction.

- **US4 — Input well** (P2)
  - AS a user I WANT a recessed input SO THAT it reads as a hole in the panel.
  - Scenario: given a recessed input, when focused or invalid, then an outline
    appears independently of the inset depth styling.
  - Edge cases: placeholder and entered text meet contrast; disabled input; long
    value does not break the well; error message is visible without relying on
    color alone.

- **US5 — Control-panel composition** (P2)
  - AS a reviewer I WANT a composed module SO THAT the system is proven beyond
    isolated primitives.
  - Scenario: given a raised module with engraved labels, when rendered in the
    showcase, then it composes switches, an LED status row, a recessed readout,
    and a command button without raw values.
  - Edge cases: readable in light and dark; usable at narrow viewport; no two
    raised elements directly touching; rendered without JavaScript-only
    affordances for the static examples.

## Functional Requirements

- **FR-1**: New components MUST use only the constitution's tokens for fills,
  depth, and LED colors.
- **FR-2**: Every raised element MUST carry an inner top-left highlight rim plus
  contact and ambient shadows; every recessed element MUST carry the inverted
  inset form.
- **FR-3**: Pressed/active states MUST switch raised→recessed depth treatment
  with an inset-shadow change of at least 2px, travel 1px, and be reachable by
  keyboard; persistent state MUST also be exposed through `aria-*`.
- **FR-4**: The showcase page MUST gain a skeuomorphic section ordered
  foundations → components → compositions.
- **FR-5**: Each element MUST use at most 3 shadow layers.
- **FR-6**: The flat base primitives MUST remain available and unchanged
  alongside the skeuomorphic set.
- **FR-7**: LED indicators MUST use dedicated LED colors, not shadcn semantic
  colors, and MUST NOT be the only carrier of state.

## Non-functional Requirements

- **NFR-1**: WCAG AA text contrast regardless of chrome; focus always visible;
  state never encoded in shadow alone; motion respects `prefers-reduced-motion`.
- **NFR-2**: Light/dark via tokens only — no `dark:` color overrides in
  components.
- **NFR-3**: Solid fills only — no textures, gradients, or blur.

## Visual contract

Light source fixed above-left: highlights on top/left, shadows bottom/right with
a 1px horizontal bias. Radii 8–12px; `rounded-full` only for LEDs and switch
tracks. See `docs/skeuomorphism.md` §2–§6 and
`.specify/memory/constitution.md`.

## Out of scope

- Textures, glassmorphism blur, gradients, neon/cyberpunk treatments
- Animated spring physics beyond the 1px press
- Retrofitting the existing flat bento previews; the skeuo style ships as a
  separate component set and a new showcase section
- Light/dark theme redesign outside the skeuo tokens

## Open questions

None. Packaging (separate skeuo components) and LED colors (dedicated tokens)
were resolved with the product owner on 2026-12-02; the implementation decisions
are recorded in `plan.md`.

## Review checklist

- [x] Every FR is testable
- [x] No implementation details (component names, class strings) — that belongs
      in `plan.md`
- [x] Edge cases named for every story
