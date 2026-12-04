# Project Constitution — Industrial Soft Skeuomorphic UI Kit

## Principles

1. **Physical plausibility first.** Every component must look like it could exist
   as a physical object: solid fills, one light source fixed directly above,
   layered shadows. Highlights sit on top edges; shadows fall straight down.
   Horizontal shadow offsets stay at 0. A depth cue that contradicts the light
   direction makes the component wrong.
2. **Depth is decoration, never meaning.** State (on/off, active, disabled,
   error) must be encoded in color, text, or `aria-*` — not in shadow alone.
   Shadows amplify state; they do not carry it.
3. **Token-driven depth.** Colors and shadows come only from the tokens in §3.
   Depth recipes are Tailwind theme shadow variables in `app/globals.css`
   (`--shadow-skeuo-raised`, `--shadow-skeuo-raised-sm`,
   `--shadow-skeuo-raised-inverted`, plus the fill-specific card/popover/
   sidebar/button recipes) yielding the shared classes `shadow-skeuo-*`. No raw color values, no ad-hoc `box-shadow`
   stacks, no `dark:` color overrides inside components.
4. **Solid over textured.** No noise images, leather, brushed-metal textures,
   gradients, or glass blur. The industrial soft look is solid fills + dual
   shadows.
5. **Accessible by construction.** Text contrast meets WCAG AA independent of
   chrome. Pressed state = 1px travel plus an inset-shadow change of at least
   2px, and works under `prefers-reduced-motion`. Focus is visible via `outline`
   with an offset, never a fourth box-shadow layer.
6. **Separate skeuo set, Base UI composition.** Skeuomorphic components live in
   `components/ui/skeuo/` and wrap `@base-ui/react/*` (with `render={<...>}` or
   `useRender` where polymorphic). The flat base-vega primitives in
   `components/ui/` stay untouched. Use `cn` from `"cn"`, `data-slot` on every
   part, and filled icons from `@remixicon/react`, per AGENTS.md.
7. **Docs stay in sync.** A change to a token, depth recipe, or visual rule
   updates this file and `docs/skeuomorphism.md` in the same change. The SDD
   artifacts in `specs/` trace the feature that motivated it.

## Token contract (v1)

Every skeuomorphic component draws from exactly these tokens, defined in
`app/globals.css` and exposed through `@theme inline` where a utility is needed:

| Token | Role | Tailwind utility |
|---|---|---|
| `--highlight` | Top rim catch-light | via `skeuo-*` utilities |
| `--highlight-inverted` | Rim for theme-inverted caps | via `shadow-skeuo-raised-inverted` |
| `--edge-light` | Inner bottom-right light bounce | (reserved) |
| `--shadow-soft` / `--shadow-strong` | Contact and ambient drop shadows | via `skeuo-*` utilities |

**Shadow budget:** at most 3 layers per element. A 3-layer raised element is
inner rim + contact shadow + ambient shadow; a recessed element uses 2 layers.

Adding or renaming a token requires an amendment: a PR that updates this file
and `docs/skeuomorphism.md` together.

## Skeuo color namespace (v2)

The skeuomorphic set is color-independent from the shadcn theme: every text,
fill, border, and accent color a skeuo component uses comes from dedicated
`--skeuo-*` variables — raised caps and page bands use `bg-skeuo-background`,
recessed wells use `bg-skeuo-muted`, theme-inverted caps use
`bg-skeuo-foreground`; there are no separate surface tokens (prefixed `skeuo`), even when a value matches a shadcn
token. They are exposed through `@theme inline` as `--color-skeuo-*`, yielding
`text-skeuo-foreground`, `bg-skeuo-accent`, `border-skeuo-input`, etc.
The bottom fade (`skeuo-fill-fade` + `skeuo-fade-<fill>`) darkens toward a
darker tone of the element's own fill via `--skeuo-fade-shade`; black fills
and wells never fade.

Skeuomorphic components MUST NOT use shadcn semantic color classes
(`text-muted-foreground`, `bg-primary`, …). The depth tokens (`--panel`,
`--surface-*`, `--highlight*`, `--edge-light`, `--shadow-*`) and the skeuo
utilities above are unchanged by this namespace.

## Quality gates

- [ ] `npx tsc --noEmit` passes
- [ ] `npx eslint components/ui/skeuo components/preview/preview-03` passes
- [ ] Works in light **and** dark without `dark:` color overrides (tokens carry
      the theme)
- [ ] Light direction audit: highlights top/left, shadows bottom/right, 1px
      horizontal bias
- [ ] Shadow-layer audit: no element exceeds 3 layers; focus uses `outline`
- [ ] No raw colors or ad-hoc shadow stacks in `components/ui/skeuo/`
- [ ] Keyboard focus visible; pressed state reachable via keyboard
- [ ] Base flat primitives in `components/ui/` unchanged
- [ ] `docs/skeuomorphism.md` matches the shipped tokens and utilities
