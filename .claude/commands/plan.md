---
description: Produce an implementation plan from an approved spec (SDD phase 2)
---
# /plan — technical design

Input: $ARGUMENTS (feature dir, e.g. `specs/001-industrial-ui-kit`, or blank for the latest)

1. Read `.specify/memory/constitution.md`, `docs/skeuomorphism.md`, and the feature's `spec.md`. The spec must be approved; otherwise stop and run `/specify` follow-up first.
2. Read `AGENTS.md` and, before writing Next-specific design, the relevant guides in `node_modules/next/dist/docs/`. For component work consult `.agents/skills/shadcn/SKILL.md` and `npx shadcn@latest docs <component>`.
3. Fill `.specify/templates/plan-template.md` → save as `plan.md` inside the feature dir. Include: decisions with rationale, tokens consumed (flag any constitution-token gaps as amendment needs), component architecture (`data-slot`s, cva variants), a depth-spec table per element, and a verification matrix.
4. Run the constitution check and list deviations explicitly.
5. Present the plan for approval before generating tasks.
