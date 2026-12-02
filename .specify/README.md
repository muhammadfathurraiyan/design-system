# Spec-Driven Development (SDD)

Workflow: **spec → plan → tasks → build**. Each phase produces a reviewed
artifact before the next starts.

## Structure

```
.specify/
  memory/constitution.md     # non-negotiable principles + token contract (amend via PR)
  templates/                 # spec / plan / tasks templates
specs/
  001-industrial-ui-kit/     # one dir per feature, zero-padded
    spec.md  plan.md  tasks.md
.claude/commands/            # /specify · /plan · /tasks slash commands
docs/skeuomorphism.md        # style guide the constitution points to
```

## Workflow

1. `/specify <idea>` — writes `specs/NNN-name/spec.md` (WHAT, no
   implementation). Clarify open questions with the user, get approval.
2. `/plan [feature-dir]` — writes `plan.md` (HOW: decisions, tokens,
   depth-spec table, verification). Constitution check. Get approval.
3. `/tasks [feature-dir]` — writes `tasks.md` (executable, FR/NFR-traced,
   phase-gated). Get approval, then build phase by phase.

Feature branches follow `NNN-kebab-name`, created at `/specify` when the working
tree is clean.

## Source of truth

- `.specify/memory/constitution.md` — binding principles, token contract, and
  quality gates.
- `docs/skeuomorphism.md` — the visual contract and reference recipes. It must
  stay in sync with the constitution; token or recipe changes update both in the
  same change.
- `specs/<feature>/` — the approved WHAT/HOW/tasks for each feature. Plan
  decisions are recorded once and linked from the spec's open-questions section.

## Reference docs

- [github/spec-kit](https://github.com/github/spec-kit) — the upstream toolkit
  this structure mirrors (CLI: `uvx --from git+https://github.com/github/spec-kit.git specify init --here`)
