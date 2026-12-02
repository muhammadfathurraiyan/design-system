# Tasks: Industrial Soft Skeuomorphic UI Kit

**Input**: [spec.md](./spec.md) + [plan.md](./plan.md) · **Rule**: every task
traces to an FR/NFR; `[P]` marks tasks that touch independent files and can run
in parallel. Execute phase by phase and report at each boundary.

## Phase 1 — Setup (tokens and depth utilities)

- [ ] T1 Add contract tokens to `app/globals.css`: surfaces and depth tokens in
      both `:root` and `.dark`; `--led-green`, `--led-amber`, `--led-red` in
      `:root` only (hues are theme-independent) — (OKLCH values from
      `docs/skeuomorphism.md` §3) — traces FR-1, FR-7, NFR-2
- [ ] T2 Map the tokens in `@theme inline`: `--color-panel`, `--color-raised`,
      `--color-inset`, `--color-led-green`, `--color-led-amber`,
      `--color-led-red` — traces FR-1, FR-7
- [ ] T3 Define the depth utilities in `app/globals.css`:
      `skeuo-raised` (3 layers), `skeuo-raised-sm` (3 layers),
      `skeuo-recessed` (2 layers), `skeuo-engraved` (text shadow),
      `skeuo-led-glow` (currentColor glow) — traces FR-2, FR-5, NFR-2

## Phase 2 — Foundation (blocking)

- [ ] T4 [P] Create `components/ui/skeuo/surface.tsx`: `SkeuoSurface` via
      `useRender` + `mergeProps` with `variant: raised | inset`, `data-slot`
      `skeuo-surface`; and `SkeuoReadout` (`skeuo-readout`) using the recessed
      recipe and `tabular-nums` — traces FR-2, FR-5, FR-6, NFR-2
- [ ] T5 [P] Create `components/ui/skeuo/label.tsx`: `SkeuoLabel`
      (`skeuo-label`) with uppercase `tracking-widest`, muted foreground, and
      the `skeuo-engraved` utility — traces FR-2, NFR-1
- [ ] T6 [P] Create `components/ui/skeuo/led.tsx`: `SkeuoLed` (`skeuo-led`)
      with `tone: green | amber | red`, `state: on | off`, `size: sm | default`;
      `aria-hidden`; off renders an unlit recessed dot — traces FR-7, NFR-1

## Phase 3 — Components

- [ ] T7 [P] Create `components/ui/skeuo/button.tsx`: `SkeuoButton`
      (`skeuo-button`) wrapping `@base-ui/react/button`, cva `size` ladder
      `sm | default | lg | icon`, `skeuo-raised bg-raised`,
      `active:skeuo-recessed active:translate-y-px`, optional `pressed` prop
      setting `aria-pressed` + `data-pressed` (recessed + travel), `outline`
      focus, disabled no-motion — traces FR-3, NFR-1, NFR-2
- [ ] T8 [P] Create `components/ui/skeuo/switch.tsx`: `SkeuoSwitch`
      (`skeuo-switch`, `skeuo-switch-thumb`) wrapping
      `@base-ui/react/switch`; recessed track, raised thumb with
      `data-checked:translate-x-*` and RTL counterpart, `outline` focus,
      disabled state — traces FR-3, NFR-1, NFR-2
- [ ] T9 [P] Create `components/ui/skeuo/input.tsx`: `SkeuoInput`
      (`skeuo-input`) wrapping `@base-ui/react/input`; recessed well,
      placeholder contrast, `focus-visible`/`aria-invalid` outlines, disabled
      state — traces FR-2, NFR-1, NFR-2

## Phase 4 — Composition and polish

- [ ] T10 [P] Create `components/preview/preview-03/foundations.tsx`: panel
      band with raised/inset/LED swatches, the three depth utilities, radius
      ladder, and engraved-label vs printed-value specimen — traces FR-4
- [ ] T11 [P] Create `components/preview/preview-03/components.tsx`: button
      size ladder + pressed example, switch off/on with LED, input
      rest/invalid/disabled, module card with readout — traces FR-4
- [ ] T12 [P] Create `components/preview/preview-03/control-panel.tsx`:
      engraved title, LED status row, two switches, recessed readout, command
      button; no two raised elements touching — traces FR-4, FR-5
- [ ] T13 Create `components/preview/preview-03/index.tsx` composing T10–T12 in
      foundations → components → compositions order, then register
      `{ label: "03", value: "preview-03" }` in
      `components/preview/design-system-preview.tsx` — traces FR-4
- [ ] T14 Accessibility pass: keyboard reachability for button/switch/input,
      `aria-pressed` only on persistent buttons, visible outlines, LED never
      sole state carrier, reduced-motion check — traces FR-3, FR-7, NFR-1

## Phase 5 — Gates

- [ ] T15 `npx tsc --noEmit` clean
- [ ] T16 `npx eslint components/ui/skeuo components/preview/preview-03` clean
- [ ] T17 `npm run build` succeeds
- [ ] T18 Audit `components/ui/skeuo/`: no `dark:` color overrides, no raw
      colors, no ad-hoc shadow stacks — traces NFR-2, FR-1, FR-5
- [ ] T19 Light-direction and layer-count audit against the plan's depth table
      (≤ 3 layers; focus uses `outline`) — traces FR-2, FR-5
- [ ] T20 `git diff --stat components/ui/` confirms the flat primitives are
      unchanged — traces FR-6
- [ ] T21 Confirm `docs/skeuomorphism.md`, `.specify/memory/constitution.md`,
      and the shipped tokens/utilities match — traces NFR-2
