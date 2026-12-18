# Design System

A Next.js 16 App Router gallery for a vendored shadcn/ui component library
(Base UI primitives, Tailwind v4, CSS-variable theming). The only route is
`app/page.tsx`, which renders the showcase previews from
`components/preview/`.

The system is being extended with an **industrial soft skeuomorphic** component
set: solid fills, an above-left light source, dual shadows, engraved labels, and
dedicated LED indicators. The visual contract, binding rules, and quality gates
are in [`docs/skeuomorphism.md`](./docs/skeuomorphism.md).

## Getting started

```bash
npm run dev      # next dev
npm run build    # next build
npm run start    # next start
npm run lint     # eslint, whole repo
```

Open [http://localhost:3000](http://localhost:3000).

## Checks

```bash
npx tsc --noEmit                       # typecheck
npx eslint components/ui/button.tsx    # lint one file
npx prettier --check <file>            # format check
```

There is no test runner configured (no Vitest/Jest/Playwright).

## Structure

```
app/                     # one route; globals.css holds all theme tokens
components/ui/           # vendored shadcn primitives (flat, base-vega)
components/ui/skeuo/     # industrial soft-skeuomorphic component set
components/preview/      # showcase previews rendered by the design-system page
docs/skeuomorphism.md    # style guide, depth recipes, binding rules
```

## Theming and components

- Tokens live in `app/globals.css` (`:root`, `.dark`, `@theme inline`). There is
  no `tailwind.config`; add or change tokens there.
- Use semantic tokens (`bg-primary`, `text-muted-foreground`), not raw palette
  colors or `dark:` overrides. The skeuo set adds `bg-panel`, `bg-raised`,
  `bg-inset`, `bg-led-*`, and the shared `skeuo-*` depth utilities.
- Icons come from `@remixicon/react`; composition uses Base UI's
  `render={<...>}` (never Radix `asChild`).
- Prefer the shadcn CLI for component changes:
  `npx shadcn@latest info --json`, `npx shadcn@latest docs <component>`.

See [`AGENTS.md`](./AGENTS.md) for the full repo conventions, and
[`.agents/skills/shadcn/`](./.agents/skills/shadcn/) for the component skills and
the design-system page guidance.
