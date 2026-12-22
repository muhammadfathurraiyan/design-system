# Project Principles

> Status: Active
> Last Updated: 2026-12-22

## Purpose

Governs work on the design-system showcase, especially the skeuo gallery. Used across IDEA, PRD, SPEC, TASKS, EXEC, REVIEW.

## How to Use These Principles

- `MUST`: non-negotiable unless explicitly changed by the user.
- `SHOULD`: strong default; exceptions need a reason.
- `MAY`: allowed option, not a requirement.
- If principles conflict with approved SDD artifacts, stop and ask which source should be updated.

## Principles

### P-001: Parity with the flat source gallery

**Level:** MUST
**Rule:** A skeuo preview card mirrors the corresponding flat preview's composition, content, and structure, substituting skeuo primitives for flat ones (and adapting styling only where skeuo rules require).
**Reason:** Reviewers compare the same composition in both visual languages.
**Applies to:** PRD, SPEC, TASKS, EXEC, REVIEW

### P-002: Skeuo components stay token-driven

**Level:** MUST
**Rule:** Skeuo previews and components use only `--skeuo-*` tokens/utilities; no shadcn semantic color classes, raw colors, ad-hoc shadow stacks, or `dark:` overrides.
**Reason:** Binding contract in `docs/skeuomorphism.md` §10.
**Applies to:** SPEC, TASKS, EXEC, REVIEW

### P-003: Flat primitives are read-only here

**Level:** MUST
**Rule:** Refactoring preview-03/04 does not modify `components/ui/` flat primitives.
**Reason:** Keeps the flat base-vega library untouched per AGENTS.md.
**Applies to:** PRD, SPEC, TASKS, EXEC, REVIEW

### P-004: Missing skeuo primitives surface as findings

**Level:** SHOULD
**Rule:** If a preview card needs a component that does not yet exist in `components/ui/skeuo/`, stop and report the gap (or propose creating it) rather than falling back to a flat component.
**Reason:** Falling back silently breaks the skeuo contract; creating new primitives expands scope.
**Applies to:** SPEC, TASKS, EXEC

## Decision Rules

1. Parity and skeuo compliance take priority over pixel-level tweaks.
2. Prefer mechanical, repeatable transformations over bespoke rewrites.
3. If a card has flat-only interactions (e.g. a primitive with no skeuo equivalent), ask the user.
4. If the trade-off is unclear, ask the user.

## Review Expectations

- [ ] Requirements respect `MUST` principles.
- [ ] Design justifies exceptions to `SHOULD` principles.
- [ ] Tasks include verification for principle-sensitive work.

## Change Policy

- Changes to `MUST` principles require explicit user approval.
- Changed principles do not silently rewrite approved SDD artifacts.

## Open Questions

- Which skeuo components lack a flat counterpart or vice versa, and how should unmapped cards be handled?
