# Conventions Steering

> Last Updated: 2026-12-22

## Code Style

- Every component part sets `data-slot="<kebab-name>"` (roots directly, `useRender` components via `state.slot`); never rename existing slots.
- Variants use `cva` with `defaultVariants`; export variants only where external composition needs them (`buttonVariants`, `badgeVariants`, `toggleVariants`, `tabsListVariants`, `markerVariants`).
- `"use client"` only when state, effects, or handlers are needed.
- Next 16 global prop types for layouts/pages (`LayoutProps`, `PageProps`).
- Semantic tokens only in flat components; skeuo components use only `--skeuo-*` tokens (`bg-skeuo-background`, `text-skeuo-foreground`, ...). No raw palette colors, no manual `dark:` color overrides.
- `size-*` when width equals height; `gap-*` instead of `space-x/y-*`; `truncate`; no manual z-index on overlays.
- Icons inside components take `data-icon="inline-start" | "inline-end"` and no sizing classes.
- Never call `setState` synchronously in an effect body (`react-hooks/set-state-in-effect` is enforced).

## Architecture Patterns

- `app/page.tsx` → `components/preview/design-system-preview.tsx` → `preview-01..04/index.tsx` → `cards/*.tsx`.
- Flat primitives: `components/ui/`; skeuo primitives: `components/ui/skeuo/`.
- Shared skeuo utilities: `skeuo-raised`, `skeuo-raised-sm`, `skeuo-recessed`, `skeuo-engraved`, `skeuo-led-glow` from `app/globals.css` (and `shadow-skeuo-*` theme utilities).

## Testing Rules

- No test runner. Verify with typecheck, lint, build, and manual visual check.

## Accessibility / Security Rules

- Depth is decorative; state must be encoded in color, text, or `aria-*`.
- Focus always visible via `outline` with offset.
- Pressed state = 1px travel plus inset shadow change; works under reduced motion.

## Workflow Rules

- SDD flow: IDEA → (PLAN) → REQUIREMENTS → DESIGN → TASKS → EXEC → REVIEW.
- No code changes before `tasks:approved`.
- Do not overwrite or edit flat primitives when working on skeuo previews.
- Do not commit unless the user asks.
