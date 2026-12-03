# Tasks: Industrial Soft Skeuomorphic UI Kit

**Input**: [spec.md](./spec.md) + [plan.md](./plan.md) · **Rule**: every task
traces to an FR/NFR; `[P]` marks tasks that touch independent files and can run
in parallel. Execute phase by phase and report at each boundary.

## Phase 1 — Setup (tokens and depth utilities)

- [x] T1 Add contract tokens to `app/globals.css`: surfaces and depth tokens in
      both `:root` and `.dark` — (OKLCH values from `docs/skeuomorphism.md` §3) —
      traces FR-1, NFR-2
- [x] T2 Map the tokens in `@theme inline`: `--color-panel`, `--color-raised`,
      `--color-inset` — traces FR-1
- [x] T3 Define the depth utilities in `app/globals.css`:
      `skeuo-raised` (3 layers), `skeuo-raised-sm` (3 layers),
      `skeuo-recessed` (2 layers), `skeuo-engraved` (text shadow) — traces FR-2, FR-5, NFR-2

## Phase 2 — Foundation (blocking)

- [x] T4 [P] Create `components/ui/skeuo/surface.tsx`: `SkeuoSurface` via
      `useRender` + `mergeProps` with `variant: raised | inset`, `data-slot`
      `skeuo-surface`; and `SkeuoReadout` (`skeuo-readout`) using the recessed
      recipe and `tabular-nums` — traces FR-2, FR-5, FR-6, NFR-2
- [x] T5 [P] Create `components/ui/skeuo/label.tsx`: `SkeuoLabel`
      (`skeuo-label`) with uppercase `tracking-widest`, muted foreground, and
      the `skeuo-engraved` utility — traces FR-2, NFR-1

## Phase 3 — Components

- [x] T7 [P] Create `components/ui/skeuo/button.tsx`: `SkeuoButton`
      (`skeuo-button`) wrapping `@base-ui/react/button`, cva `size` ladder
      `sm | default | lg | icon`, `skeuo-raised bg-raised`,
      `active:skeuo-recessed active:translate-y-px`, optional `pressed` prop
      setting `aria-pressed` + `data-pressed` (recessed + travel), `outline`
      focus, disabled no-motion — traces FR-3, NFR-1, NFR-2
- [x] T8 [P] Create `components/ui/skeuo/switch.tsx`: `SkeuoSwitch`
      (`skeuo-switch`, `skeuo-switch-thumb`) wrapping
      `@base-ui/react/switch`; recessed track, raised thumb with
      `data-checked:translate-x-*` and RTL counterpart, `outline` focus,
      disabled state — traces FR-3, NFR-1, NFR-2
- [x] T9 [P] Create `components/ui/skeuo/input.tsx`: `SkeuoInput`
      (`skeuo-input`) wrapping `@base-ui/react/input`; recessed well,
      placeholder contrast, `focus-visible`/`aria-invalid` outlines, disabled
      state — traces FR-2, NFR-1, NFR-2

## Phase 4 — Composition and polish

- [x] T10 [P] Create `components/preview/preview-03/foundations.tsx`: panel
      band with raised/inset swatches, the three depth utilities, radius
      ladder, and engraved-label vs printed-value specimen — traces FR-4
- [x] T11 [P] Create `components/preview/preview-03/components.tsx`: button
      size ladder + pressed example, switch off/on with LED, input
      rest/invalid/disabled, module card with readout — traces FR-4
- [x] T12 [P] Create `components/preview/preview-03/control-panel.tsx`:
      engraved title, status row, two switches, recessed readout, command
      button; no two raised elements touching — traces FR-4, FR-5
- [x] T13 Create `components/preview/preview-03/index.tsx` composing T10–T12 in
      foundations → components → compositions order, then register
      `{ label: "03", value: "preview-03" }` in
      `components/preview/design-system-preview.tsx` — traces FR-4
- [x] T14 Accessibility pass: keyboard reachability for button/switch/input,
      `aria-pressed` only on persistent buttons, visible outlines, reduced-motion
      check — traces FR-3, NFR-1

## Phase 5 — Gates

- [x] T15 `npx tsc --noEmit` clean
- [x] T16 `npx eslint components/ui/skeuo components/preview/preview-03` clean
- [x] T17 `npm run build` succeeds
- [x] T18 Audit `components/ui/skeuo/`: no `dark:` color overrides, no raw
      colors, no ad-hoc shadow stacks — traces NFR-2, FR-1, FR-5
- [x] T19 Light-direction and layer-count audit against the plan's depth table
      (≤ 3 layers; highlights on top edges, shadows straight down, no
      horizontal offsets; focus uses `outline`) — traces FR-2, FR-5
- [x] T20 `git diff --stat components/ui/` confirms the flat primitives are
      unchanged — traces FR-6
- [x] T21 Confirm `docs/skeuomorphism.md`, `.specify/memory/constitution.md`,
      and the shipped tokens/utilities match — traces NFR-2

## Phase 6 — Extended skeuo component set (full catalog)

For each remaining primitive in `components/ui/`, **copy its source into
`components/ui/skeuo/` and retheme it** rather than rewriting: keep the
structure, props, and `tw-animate-css` motion; replace fills with contract
tokens (`bg-raised`, `bg-inset`, `bg-panel`), box-shadow/ring treatments with
the `skeuo-*` depth utilities (focus/invalid via `outline`), and delete
`dark:` color overrides. Each part keeps `data-slot` and filled
`@remixicon/react` icons. Every task traces FR-1, FR-2, FR-3, FR-5, FR-6,
FR-7, NFR-1, NFR-2. Add showcase entries for each batch to
`components/preview/preview-03/components.tsx` (or a new file) in the same
change.

- [x] T22 [P] Form controls: `checkbox.tsx` (raised bezel cap that reads inset
      when checked, engraved checkmark), `radio-group.tsx` (recessed track,
      raised knob), `slider.tsx` (recessed track, raised thumb), `textarea.tsx` (recessed well, same recipe as SkeuoInput),
      `native-select.tsx` / `select.tsx` (recessed well + raised trigger cap),
      `combobox.tsx`, `input-otp.tsx`, `input-group.tsx`
- [x] T23 [P] Buttons & toggles: `toggle.tsx` (pressed = recessed via
      `data-pressed`/`aria-pressed`), `toggle-group.tsx` (raised group on a
      recessed rail), `button-group.tsx` (raised module with engraved
      dividers)
- [x] T24 [P] Containers & surfaces: `card.tsx` (raised module, engraved
      header), `accordion.tsx` (raised rows over recessed well),
      `collapsible.tsx`, `tabs.tsx` (recessed track, raised active tab),
      `separator.tsx` (engraved hairline), `aspect-ratio.tsx`, `resizable.tsx`,
      `scroll-area.tsx` (recessed gutter, raised thumb)
- [x] T25 [P] Overlays: `popover.tsx`, `tooltip.tsx`, `dialog.tsx`,
      `alert-dialog.tsx`, `sheet.tsx`, `drawer.tsx`, `dropdown-menu.tsx`,
      `context-menu.tsx`, `menubar.tsx`, `navigation-menu.tsx`,
      `hover-card.tsx`, `command.tsx` — raised panels with stronger ambient
      shadow, recessed wells inside; focus via `outline`
- [x] T26 [P] Feedback: `alert.tsx` (raised module + status row),
      `skeleton.tsx` (recessed well), `spinner.tsx` (engraved arc),
      `progress.tsx` (recessed track, raised bar), `toast.tsx` (raised module), `empty.tsx`
- [x] T27 [P] Data & navigation: `table.tsx` (raised module, recessed cells,
      engraved headers), `pagination.tsx` (raised caps on recessed rail),
      `breadcrumb.tsx` (engraved trail), `calendar.tsx`, `chart.tsx` (recessed readout frame), `avatar.tsx` (raised bezel),
      `badge.tsx` (via `useRender`+`mergeProps`, raised/inset variants),
      `kbd.tsx` (raised cap, presses with `:active`)
- [x] T28 [P] Composite/field: `field.tsx` (engraved labels + recessed wells),
      `sidebar.tsx` (raised rail + recessed wells), `label.tsx` (use existing
      `SkeuoLabel`)
- [x] T28b [P] Chat & misc: `attachment.tsx`, `bubble.tsx`, `marker.tsx`,
      `message.tsx`, `message-animated.tsx`, `message-scroller.tsx`,
      `questionnaire.tsx`, `trace.tsx` (these wrap `@shadcn/react/*` — keep the
      wrapper structure and motion, retheme fills/depth only), plus
      `code-block.tsx`, `carousel.tsx` (recessed gutters, raised controls),
      `direction.tsx` (theme-agnostic; copy unchanged except tokens if any)
- [x] T29 Extended showcase: the skeuo style gets two previews in the gallery —
      `preview-03` (foundations, core controls, control-panel composition) and
      `preview-04` (extended component catalog: containers, overlays, menus,
      feedback, data, chat), both registered in
      `components/preview/design-system-preview.tsx`, keeping foundations →
      components → compositions order and the no-two-raised-elements-touching
      rule
- [x] T30 Gates for the extended set: re-run T15–T21, plus `git diff --stat
      components/ui/` still clean

## Phase 7 — 1:1 showcase card ports (preview-02 → preview-04)

Per plan decision 12: each `components/preview/preview-02/cards/*.tsx` is
copied to `components/preview/preview-04/cards/<same filename>` with the same
export name and identical structure/content/state/handlers/motion, rethemeed
to the skeuo set (skeuo imports, `SkeuoButton` variant mapping, `skeuo-raised`
chrome, `skeuo-recessed bg-inset` wells, no `dark:` overrides or raw colors).
An existing preview-04 card of the same name is overwritten. Work is split
into parallel chunks; each task lists the source files of one chunk. Every
task traces FR-1, FR-2, FR-4, FR-6, NFR-1, NFR-2.

- [x] T31 [P] Chunk: `activate-agent-dialog.tsx`, `analytics-card.tsx`,
      `anomaly-alert.tsx`, `assign-issue.tsx`, `attachment-card.tsx`,
      `bar-chart-card.tsx`, `bar-visualizer.tsx`, `book-appointment.tsx`,
      `bubble-card.tsx`, `code-block-card.tsx`, `codespaces-card.tsx`,
      `command-menu-card.tsx`, `contributions-activity.tsx`,
      `contributors.tsx`, `direction-card.tsx`, `environment-variables.tsx`
      — ported and `npx tsc --noEmit` clean for the chunk. Deviations:
      `SkeuoButton` has no `variant`/`icon-xs` props, so ghost/outline are
      className mappings and icon buttons are `size="icon" size-8`; skeuo
      `FieldLabel` is a `span` with no `htmlFor`, so `htmlFor` was dropped in
      `codespaces-card.tsx` and `contributions-activity.tsx`.
- [x] T32 [P] Remaining chunks of `components/preview/preview-02/cards/` are
      ported the same way by parallel workers; `npx tsc --noEmit` clean for
      each chunk, and `components/preview/preview-04/index.tsx` resolves once
      all referenced card modules exist
- [x] T33 Gates for the card ports: full `npx tsc --noEmit` clean, lint the
      chunk directories, and audit the ported cards for `dark:` color
      overrides and raw colors
