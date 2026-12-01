---
description: Generate an executable task list from the plan (SDD phase 3)
---
# /tasks — break down into tasks

Input: $ARGUMENTS (feature dir, or blank for the latest in `specs/`)

1. Read the feature's `spec.md` and `plan.md`.
2. Fill `.specify/templates/tasks-template.md` → save as `tasks.md` in the feature dir. Order phases: setup (tokens) → foundation → components → composition → gates. Mark `[P]` on tasks touching independent files. Every task cites the FR/NFR it traces to.
3. Tasks must be concrete enough to execute in one pass: name exact files, and for components the variant axes and `data-slot`s from plan.md.
4. Show the task list to the user; on approval, begin executing phase 1 and stop at each phase boundary to report.
