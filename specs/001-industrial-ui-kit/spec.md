# Feature Spec: Skeuomorphic Industrial UI Kit

**Branch**: `001-industrial-ui-kit` · **Status**: Draft

## Problem

The design system currently showcases shadcn-style flat components only. There is no support — tokens, components, or showcase section — for the solid-with-shadow-and-highlight "industrial" skeuomorphic style (reference: OpenCode console UI, industrial control panels), so that aesthetic can't be used or demonstrated in this system.

## User Stories & Scenarios

- **US1 — Depth tokens** (P1)
  - AS a developer I WANT panel/raised/inset/highlight/shadow/LED tokens in `app/globals.css` SO THAT skeuomorphic components theme correctly in light and dark.
  - Scenario: given dark mode, when a raised button renders, then its shadows reduce contrast but keep top-left light direction.
- **US2 — Push button** (P1)
  - Scenario: given a raised button, when pressed (mouse or keyboard), then it flips to recessed styling with a ≥ 1px translate and the state is also conveyed by an `aria-pressed`/color change.
- **US3 — Toggle switch** (P1)
  - Scenario: given a panel-style toggle, when switched on, then the raised thumb moves into the opposite position and an adjacent LED indicator lights in the state color.
- **US4 — Input well** (P2)
  - Recessed input with inset top shadow; focus state visible independently of the inset styling.
- **US5 — Engraved card / control-panel composition** (P2)
  - A raised module card with engraved uppercase labels, composing the toggle, LED row, and a recessed readout screen — placed in the showcase page's compositions section.

## Functional Requirements

- **FR-1**: New components MUST use only constitution tokens for fills and shadows.
- **FR-2**: Every raised element MUST carry: inner top highlight rim + outer drop shadow(s); every recessed element the inverted (inset) form.
- **FR-3**: Pressed/active states MUST flip raised→recessed and MUST be keyboard-reachable.
- **FR-4**: Showcase page MUST gain a skeuomorphic section ordered foundations → components → compositions.
- **FR-5**: Shadows per element MUST NOT exceed 3 layers.

## Non-functional Requirements

- **NFR-1**: WCAG AA text contrast regardless of chrome; state never encoded in shadow alone.
- **NFR-2**: Light/dark via tokens only — no `dark:` color overrides in components.
- **NFR-3**: No textures (noise/metal images); solid fills only.

## Visual contract

Light source fixed top-left. Radii 8–12px (full only for LEDs/switch tracks). See `docs/skeuomorphism.md` §2 and `.specify/memory/constitution.md`.

## Out of scope

- Textures, glassmorphism blur, gradients
- Animated spring physics beyond the 1px press

## Open questions

- [NEEDS CLARIFICATION] Should skeuomorphic variants be separate components (`components/ui/skeuo/*`) or cva variants on existing ones (e.g. `buttonVariants` + `"skeuo"`)? Recommend separate files to keep base-vega primitives untouched.
- [NEEDS CLARIFICATION] LED accent hues — keep amber/red/green from docs, or match existing `primary`/`destructive`/success tokens?

## Review checklist

- [x] Every FR testable
- [x] No implementation details beyond scope boundary
- [x] Edge cases named per story
