# Product Steering

> Last Updated: 2026-12-22

## Product Vision

`design-system` is a Next.js 16 App Router showcase for a vendored shadcn/ui component library. It has one route (`app/page.tsx`) that renders a switchable gallery of previews: flat base-vega previews (`preview-01`, `preview-02`) and their industrial soft-skeuomorphic counterparts (`preview-03`, `preview-04`).

## Target Users / Personas

- **Component author / maintainer:** needs both flat and skeuo variants of every component to stay visually comparable and structurally going concerns.
- **Designer / reviewer:** browses the preview galleries to approve styles and interactions.

## Value Proposition

Every component in the library is demonstrated in realistic card compositions. Keeping the flat and skeuo galleries in lockstep means a reviewer can compare the same composition in both visual languages.

## Product Boundaries

### In Scope

- Showcase galleries under `components/preview/preview-01..04/`.
- Flat primitives in `components/ui/` and skeuo primitives in `components/ui/skeuo/`.
- The visual contract in `docs/skeuomorphism.md`.

### Out of Scope

- Product/application features beyond the showcase.
- Testing frameworks (none configured).
- Changing flat base-vega primitives when working on skeuo previews.

## Success Metrics

- `npx tsc --noEmit`, `npm run lint`, and `npm run build` pass.
- Skeuo previews mirror the structure and content of flat previews while using only skeuo primitives/tokens.

## Domain Glossary

- **Preview:** a gallery of card compositions; `01`/`02` are flat, `03`/`04` are skeuo mirrors of `01`/`02`.
- **Skeuo:** industrial soft skeuomorphism — solid fills, one light source above, dual shadows, engraved labels; see `docs/skeuomorphism.md`.
- **Card:** a self-contained showcase file under `components/preview/preview-NN/cards/`.
