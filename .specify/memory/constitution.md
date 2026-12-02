# Project Constitution — Industrial Soft Skeuomorphic UI Kit

## Principles

1. **Physical plausibility first.** Every component must look like it could exist
   as a physical object: solid fills, one light source fixed above-left, layered
   shadows. Highlights sit on top/left edges; shadows fall bottom/right. A depth
   cue that contradicts the light direction makes the component wrong.
2. **Depth is decoration, never meaning.** State (on/off, active, disabled,
   error) must be encoded in color, text, or `aria-*` — not in shadow alone.
   Shadows amplify state; they do not carry it.
3. **Token-driven depth.** Colors and shadows come only from the tokens in §3.
   Components use the shared `skeuo-raised`, `skeuo-raised-sm`, `skeuo-recessed`,
   `skeuo-engraved`, and `skeuo-led-glow` utilities defined in `app/globals.css`.
   No raw color values, no ad-hoc `box-shadow` stacks, no `dark:` color
   overrides inside components.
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
| `--panel` | Background the components sit on | `bg-panel` |
| `--surface-raised` | Fill for raised elements (buttons, cards, knobs) | `bg-raised` |
| `--surface-inset` | Fill for recessed wells (inputs, tracks, screens) | `bg-inset` |
| `--highlight` | Top-left rim catch-light | via `skeuo-*` utilities |
| `--edge-light` | Inner bottom-right light bounce | via `skeuo-recessed` |
| `--shadow-soft` / `--shadow-strong` | Contact and ambient drop shadows | via `skeuo-*` utilities |
| `--led-green` / `--led-amber` / `--led-red` | State indicator lamps only | `bg-led-*`, `text-led-*` |

**Shadow budget:** at most 3 layers per element. A 3-layer raised element is
inner rim + contact shadow + ambient shadow; a recessed element uses 2 layers.

**LED colors are dedicated hardware colors.** They must not alias `primary`,
`destructive`, or any other shadcn semantic token, and their hues do not change
between light and dark.

Adding or renaming a token requires an amendment: a PR that updates this file
and `docs/skeuomorphism.md` together.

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
