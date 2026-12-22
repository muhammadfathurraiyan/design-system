# Tech Stack Steering

> Last Updated: 2026-12-22

## Runtime / Platform

- Next.js 16 App Router (16.4.6), React 19.3, TypeScript 5, Turbopack.
- `cacheComponents`, `partialPrefetching`, `experimental.agentFeedback` enabled in `next.config.ts`.
- Read `node_modules/next/dist/docs/` before writing Next-specific code.

## Frontend

- Base UI primitives (`@base-ui/react`), not Radix. Composition uses `render={<...>}`, never `asChild`.
- Tailwind v4 with CSS-variable tokens in `app/globals.css`; no `tailwind.config`.
- Class merging: `import { cn } from "cn"`.
- Icons: `@remixicon/react` (filled variants for skeuo).
- Variants: `class-variance-authority`.
- Charts: `recharts`; motion: `motion`; carousel: `embla-carousel-react`.
- Chat primitives wrap `@shadcn/react/message-scroller` and `@shadcn/react/questionnaire`.

## Backend

- Not applicable (single-route showcase app).

## Testing / Verification

- Typecheck: `npx tsc --noEmit`
- Lint: `npm run lint` or `npx eslint <paths>`
- Build: `npm run build`
- Format: `npx prettier --check <file>` (not enforced repo-wide)
- No test runner configured; do not invent test commands.

## Constraints

- `components/ui/` flat primitives stay untouched when doing skeuo work.
- Skeuo components use only `--skeuo-*` tokens and shared `skeuo-*` utilities, no raw colors, no `dark:` overrides, max 3 shadow layers, focus via `outline`.
- Do not run `prettier --write` across `components/ui/`.

## Architectural Decisions

- **Dual galleries:** `preview-01`/`preview-02` are flat; `preview-03` mirrors `preview-01`; `preview-04` mirrors `preview-02` using skeuo components.
- **Skeuo token namespace:** dedicated `--skeuo-*` variables mirror shadcn color roles; skeuo components must not use shadcn semantic classes.
- **Elevation model:** one elevation per nesting level (raised module → recessed well → raised control).
