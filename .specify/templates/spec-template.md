# Feature Spec: [FEATURE NAME]

**Branch**: `###-feature-name` · **Status**: Draft | Ready | In progress | Done

## Problem

What user-visible gap does this close? One paragraph, no solutions.

## User Stories & Scenarios

Format: `AS a <role> I WANT <capability> SO THAT <benefit>`

- **US1 — [title]** (P1/P2/P3)
  - Scenario: given …, when …, then …
  - Edge cases: …

## Functional Requirements

- **FR-1**: Testable requirement ("MUST …"). Each must map to at least one user story.
- **FR-2**: …

## Non-functional Requirements

- **NFR-1**: Accessibility (contrast, focus, reduced motion)
- **NFR-2**: Theming (light/dark via tokens only)
- **NFR-3**: Performance (shadows are paint-costly — cap layers per element at 3)

## Visual contract

Reference `docs/skeuomorphism.md` and the constitution. Attach/describe the reference frame: surface, light direction, elevation per element.

## Out of scope

Explicit non-goals for this feature.

## Review checklist

- [ ] Every FR is testable (an assertion, not an intention)
- [ ] No implementation details (component names, class strings) — that belongs in plan.md
- [ ] Edge cases named for every story
