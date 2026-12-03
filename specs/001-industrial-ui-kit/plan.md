# Implementation Plan: Industrial Soft Skeuomorphic UI Kit

**Spec**: [spec.md](./spec.md) · **Constitution check**: pass (no deviations;
this change also aligns `docs/skeuomorphism.md` and the constitution on the
3-layer cap, top light, and token-backed depth utilities)

## Research / decisions

1. **Separate skeuo components, Base UI underneath.** New files live in
   `components/ui/skeuo/` and wrap `@base-ui/react/button`, `/switch`, and
   `/input`. The flat base-vega primitives in `components/ui/` stay untouched.
   *Rejected:* `variant="skeuo"` on existing cva sets (couples every primitive
   to the style and bloats the flat API) and a hybrid (inconsistent API).
   Approved by the product owner on 2026-12-02.
2. **No LED tokens.** The LED color set (and the `SkeuoLed` component) was
   dropped by the product owner on 2026-12-03; state is carried by text,
   `aria-*`, and the control's own checked state.
3. **Top light, no horizontal bias.** Raised: `inset 0 1px 0` rim, ambient
   shadow cast straight down. Recessed: `inset 0 2px 4px` shade plus
   `inset 0 -1px 0` bounce. *Why:* the light source is fixed directly above;
   horizontal offsets read as a top-left source, which was superseded on
   2026-12-03.
4. **Depth recipes are shared `@utility` classes, not inline shadows.**
   `skeuo-raised`, `skeuo-raised-sm`, `skeuo-recessed`, `skeuo-engraved`
   live in `app/globals.css`. *Why:* enforces the token
   contract and the 3-layer budget in one place, keeps component files free of
   shadow literals, and lets variants compose them (`active:skeuo-recessed`).
5. **Three-layer budget.** Raised = inner rim + contact + ambient.
   Recessed = inner shade + inner bounce (2). Focus/invalid use `outline`, not
   a fourth `box-shadow`. *Why:* the previous canonical raised recipe had four
   layers and contradicted FR-5/NFR-3.
6. **Pressed = same fill, inset depth, 1px travel.** The cap keeps its material
   fill (`bg-raised`) and sinks; inputs/readouts use `bg-inset` because they are
   holes. *Why:* changing a pressed cap to the inset fill makes it read as a
   hole rather than a depressed button.
8. **New third preview.** Add `components/preview/preview-03/` and register
   `"03"` in `DesignSystemPreview`. *Why:* the existing gallery is two bento
   previews, not a foundations→components→compositions document; a dedicated
   preview adds the required section without rewriting the gallery. Approved
   scope: docs + SDD through tasks only in this pass.
9. **No global `preview-states.css` in this feature.** Pressed is shown through
   the component's `pressed` prop; invalid through `aria-invalid`; hover/focus
   are verified manually. *Why:* adding global `@custom-variant` overrides would
   affect the whole app for a single preview. Revisit if the gallery adopts
   pinned-state matrices.
10. **Radius, spacing, nesting.** `rounded-lg`/`rounded-xl` (8–12px), `rounded-full`
    only for LEDs and switch tracks. 8–16px gaps. One elevation per nesting
    level. No textures, gradients, or blur.
11. **Extended set (Phase 6) is a port, not a rewrite.** For the remaining
    primitives, copy the source from `components/ui/`, keep its structure,
    props, and `tw-animate-css` motion (`animate-in`/`animate-out`,
    `fade-in-0`, `zoom-in-95`, `slide-in-from-*`), and retheme: semantic
    fills/`shadow-*` classes become the contract tokens (`bg-raised`,
    `bg-inset`, `bg-panel`) and `skeuo-*` depth utilities; `dark:` color
    overrides drop out (tokens carry the theme); focus/invalid rings become
    `outline`. Component names, exports, and `data-slot` values stay identical
    to the flat set so cross-component CSS and call sites keep working; the
    skeuo identity is the folder + retheme. Chat primitives
    (`message-scroller`, `questionnaire`, `message*`, `bubble`, `trace`) keep
    their `@shadcn/react/*` wrappers and `tw-animate-css` motion; only fills
    and depth treatments are restyled. Approved by the product owner on
    2026-12-03.

12. **Showcase cards are 1:1 ports, not redesigns.** The `preview-04` gallery is
    built by copying each `preview-02` card from
    `components/preview/preview-02/cards/` to
    `components/preview/preview-04/cards/` under the same filename and export
    name, with identical structure, content, state, handlers, and motion.
    The only changes are the retheme: every `components/ui/*` import becomes
    its `components/ui/skeuo/*` counterpart (same export names), `Button`
    becomes `SkeuoButton` — which has no `variant` prop, so `ghost` is
    expressed as `bg-transparent shadow-none hover:bg-accent`, `outline` as
    `border border-input`, `secondary` as a plain default button, and
    `icon-xs`/`icon-sm` as `size="icon"` + `size-8` — card chrome keeps the
    skeuo Card's own `skeuo-raised bg-raised`, inner wells/tracks become
    `skeuo-recessed bg-inset`, and no `dark:` color overrides or raw colors
    are introduced (chart color vars and semantic accents like
    `text-destructive` stay). The work is split into parallel chunks of
    source files; each chunk overwrites any existing preview-04 card of the
    same name. Approved by the product owner on 2026-12-03.

## Design

### Tokens used

Consumes the full v1 contract: `--panel`, `--surface-raised`,
`--surface-inset`, `--highlight`, `--edge-light`, `--shadow-soft`,
`--shadow-strong`.

No token gaps. This change needs no amendment beyond the documentation sync
already made (utilities, layer cap, above-left wording). `@theme inline` gains
`--color-panel`, `--color-raised`, and `--color-inset`.

### Component architecture

| File | Export | Parts / `data-slot` | Variant axes |
|---|---|---|---|
| `components/ui/skeuo/surface.tsx` | `SkeuoSurface`, `SkeuoReadout` | `skeuo-surface` (root via `useRender`), `skeuo-readout` | `variant: raised \| inset` (default `raised`);  `render` prop |
| `components/ui/skeuo/label.tsx` | `SkeuoLabel` | `skeuo-label` | — |
| `components/ui/skeuo/button.tsx` | `SkeuoButton` | `skeuo-button` | `size: sm \| default \| lg \| icon`; `pressed?: boolean` |
| `components/ui/skeuo/switch.tsx` | `SkeuoSwitch` | `skeuo-switch`, `skeuo-switch-thumb` | `size: sm \| default` |
| `components/ui/skeuo/input.tsx` | `SkeuoInput` | `skeuo-input` | — |

Conventions:

- `SkeuoSurface` uses `useRender` + `mergeProps` so it can render as `div`,
  `section`, or `fieldset`; `state.slot` supplies `data-slot`.
- `SkeuoButton` wraps `ButtonPrimitive`; `pressed` sets `aria-pressed` and
  `data-pressed`, and the `data-pressed` style reuses `skeuo-recessed` +
  `translate-y-px`. Momentary presses rely on `:active` and need no ARIA state.
- `SkeuoSwitch` wraps `SwitchPrimitive.Root`/`Thumb`; thumb travels with
  `data-checked:translate-x-*` and `rtl:` counterpart.
- `SkeuoInput` wraps `InputPrimitive`.
- Icons (if any) are filled `@remixicon/react` and take `data-icon`; no sizing
  classes, per AGENTS.md.

### Depth spec per element

| Element | Elevation | Layers (top → bottom) | Count |
|---|---|---|---|
| Push button rest | raised | `inset 0 1px 0 highlight`, `0 1px 2px soft`, `0 4px 12px -2px strong` | 3 |
| Push button pressed | recessed | `inset 0 2px 4px soft`, `inset 0 -1px 0 edge-light` | 2 |
| Switch track | recessed | `inset 0 2px 4px soft`, `inset 0 -1px 0 edge-light` | 2 |
| Switch thumb | raised small | `inset 0 1px 0 highlight`, `0 1px 2px soft`, `0 2px 4px -1px strong` | 3 |
| Module card | raised | same recipe as button rest | 3 |
| Input / readout | recessed | same recipe as switch track | 2 |
| Engraved label | flat | `text-shadow 0 1px 0 highlight` (not a box shadow) | 1 |

Focus/invalid: `outline-2 outline-offset-2` in `ring` / `destructive`; no box
shadow added.

### Showcase integration

`components/preview/preview-03/` renders one scrollable band inside the existing
preview frame:

1. **Foundations** — `bg-panel` band: raised/inset/LED swatches, the three
   depth recipes, radius, and engraved-label vs printed-value specimen.
2. **Components** — `SkeuoButton` size ladder + pressed example, `SkeuoSwitch`
   off/on with LED, `SkeuoInput` rest/invalid/disabled, a module card with
   readout.
3. **Composition** — a control panel: engraved title, LED status row, two
   switches, recessed readout (`tabular-nums`), command button.

Register `{ label: "03", value: "preview-03" }` in
`components/preview/design-system-preview.tsx`.

## Verification strategy

- `npx tsc --noEmit`
- `npx eslint components/ui/skeuo components/preview/preview-03`
- `npm run build`
- Manual matrix:

| Element | Light rest | Light pressed | Dark rest | Dark pressed | Focus | Invalid | Disabled |
|---|---|---|---|---|---|---|---|
| Button | raised, 3 layers | inset, 1px travel | shadows dim, same direction | same | outline visible | n/a | no motion |
| Switch | track recessed, thumb raised | — | same | — | outline on track | n/a | opacity + no pointer |
| Input | recessed | — | same | — | outline independent | destructive outline | opacity |
| LED | lit/off distinct | — | hue unchanged | — | n/a | n/a | n/a |

- Keyboard: Tab reaches button/switch/input; Space/Enter presses the button;
  Space toggles the switch; focus ring visible at every stop.
- Light-direction and layer audits by inspection of the generated CSS.
- `rg "dark:|#[0-9a-fA-F]{3,8}|hsl\\(|oklch\\(|rgb\\(" components/ui/skeuo`
  returns no color overrides/literals.
- `git diff --stat components/ui/` shows no changes to flat primitives.

## Constitution deviations

None. The constitution and style guide were updated in this same change so the
3-layer budget, above-left light, and token-backed utilities are the written
rules the implementation will follow.
