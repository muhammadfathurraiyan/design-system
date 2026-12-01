---
description: Create a feature spec from an idea (SDD phase 1)
---
# /specify — write the spec

Feature idea: $ARGUMENTS

1. Read `.specify/templates/spec-template.md` and `.specify/memory/constitution.md`.
2. Determine the next feature number from `specs/` (zero-padded, e.g. `002`), create `specs/<NNN>-<kebab-name>/spec.md` from the template, and fill it for the idea. Check out branch `<NNN>-<kebab-name>` first if the working tree is clean.
3. Follow the constitution's principles and token contract; the spec must not contain implementation details (component file names, class strings, shadow CSS).
4. Resolve `[NEEDS CLARIFICATION]` markers with the user via targeted questions before finishing — mark any you had to guess.
5. Run the template's review checklist and show the user the spec for approval before any planning.
