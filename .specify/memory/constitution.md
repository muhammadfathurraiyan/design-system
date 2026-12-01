# Project Constitution — Skeuomorphic UI Kit

## Principles

1. **Physical plausibility first.** Every component must look like it could exist as a physical object: consistent top-left light source, solid fills, layered shadows. If a depth cue contradicts the light direction, the component is wrong.
2. **Depth is decoration, never meaning.** State (on/off, active, disabled, error) must be encoded in color, text, or `aria-*` — not in shadow alone. Shadows amplify state; they don't carry it.
3. **Token-driven.** No raw colors or shadow literals inside components. All depth values come from the tokens in §3. Component classes may reference `var(--*)` only.
4. **Solid over textured.** No noise images, leather, or brushed-metal textures. The industrial look = solid fills + dual shadows.
5. **Accessible by construction.** Text contrast meets WCAG AA independent of chrome. Pressed-state changes are ≥ 2px and work under `prefers-reduced-motion`.
6. **Base UI composition.** Components wrap `@base-ui/react/*` with `render={<...>}`, use `cn` from `"cn"`, `data-slot` on every part, icons from `@remixicon/react` (filled variants), per AGENTS.md.

## Token contract (v1)

Every skeuomorphic component draws from exactly these tokens (defined in `app/globals.css`):

| Token | Role |
|---|---|
| `--panel` | Background the components sit on |
| `--surface-raised` | Fill for raised elements (buttons, cards, knobs) |
| `--surface-inset` | Fill for recessed wells (inputs, tracks, screens) |
| `--highlight` | Inner top rim catch-light |
| `--edge-light` | Bottom light bounce |
| `--shadow-soft` / `--shadow-strong` | Outer drop shadows |
| `--led-green` / `--led-amber` / `--led-red` | State indicators only |

Adding a token requires a constitution amendment (PR that updates this file + `docs/skeuomorphism.md` together).

## Quality gates

- [ ] `npx tsc --noEmit` passes
- [ ] `npx eslint components/ui/<new-file>` passes
- [ ] Works in light **and** dark without `dark:` overrides (tokens carry the theme)
- [ ] Light direction audit: all highlights top/left, all shadows bottom/right
- [ ] Keyboard focus visible + pressed state reachable via keyboard
