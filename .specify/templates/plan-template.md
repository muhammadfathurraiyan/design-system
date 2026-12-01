# Implementation Plan: [FEATURE]

**Spec**: [link to spec.md] · **Constitution check**: pass | deviations noted below

## Research / decisions

- Decision 1: … (why; alternatives rejected)

## Design

### Tokens used

Which constitution tokens this feature consumes; any token gaps → amendment needed?

### Component architecture

- Files to create/modify (`components/ui/*.tsx`, `app/globals.css`)
- `data-slot` names for each part
- Variant axes (`cva`) and default variants

### Depth spec per element

| Element | Elevation | Shadows (top → bottom) |
|---|---|---|
| e.g. button | raised | highlight rim, soft, strong |
| e.g. input | recessed | inset top shadow, bottom rim |

## Verification strategy

- Typecheck + lint commands
- Manual visual check matrix: light/dark × raised/recessed × rest/pressed/focus

## Constitution deviations

None | list with justification
