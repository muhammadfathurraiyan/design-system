# Tasks: Skeuomorphic Component Anomaly Audit & Fixes

**Input**: [spec.md](./spec.md) + [plan.md](./plan.md) · Fix rule: start from
the flat source, reapply only the skeuo skin (utilities, token fills, outline
focus). Execute phase by phase; `[P]` marks parallel-safe tasks.

## Phase 1 — Component fixes

- [x] T1 [P] Fix the label element: restore `<label>` semantics, `htmlFor`
      support, and peer-disabled classes from the flat label, keeping the
      engraved skin — fixes H1, L4 (label) — traces US1, US2, FR-6
- [x] T2 [P] Fix the slider thumb shape (round, per flat geometry) — fixes H2
      — traces US2b, FR-6
- [x] T3 [P] Fix the input: restore flat geometry (padding, radius, text
      sizes) and file-input styles, keep the recessed skin — fixes M4 —
      traces US2b, FR-6
- [x] T4 [P] Fix the button: restore flat size ladder (xs, icon-xs, icon-sm,
      icon-lg), padding/gap/radius geometry, button-group corner
      coordination, and `aria-invalid` styling — fixes M2, M3 — traces US2,
      US2b, FR-6
- [x] T5 [P] Fix the switch: restore flat footprint dimensions per `size`,
      add `aria-invalid` cue, restore the `"use client"` directive — fixes
      M1, M5, L4 (switch) — traces US1, US2b, US4, FR-6
- [x] T6 [P] Restore dropped `variant` props on ported composites
      (questionnaire, message-scroller, carousel, attachment, input-group),
      mapping each variant to skin classes internally; restore the pagination
      flat size contract — fixes M6, L2 — traces US2, FR-6

## Phase 2 — Ported-card fixes

- [x] T7 [P] Restore the inner ghost button wrapper in the collapsible card;
      fix footer-button size drift in the two flagged overview/history cards
      — fixes M7 — traces US5
- [x] T8 [P] Restore heading semantics (real headings instead of spans) in the
      five de-chromed cards — fixes L3 — traces US5
- [x] T9 [P] Sweep all ported cards in both skeuo previews: ensure `htmlFor`
      is present and matching on all labeled controls now that the label
      element supports it; fix any remaining label drift — traces US1, US5

## Phase 3 — Gates

- [x] T10 `npx tsc --noEmit`, eslint over the touched folders,
      `npm run build` — traces FR-3
- [x] T11 Audit re-run: zero raw colors / `dark:` overrides / ad-hoc shadow
      stacks / ring-focus in the skeuo set; `git diff --stat components/ui/`
      empty — traces FR-4, FR-5
- [x] T12 Record any accepted deviations (engraved-label typography) in the
      plan and confirm docs still match — traces FR-1, L1

## Phase 4 — Button API alignment (follow-up)

- [x] T13 Rename the skeuo button's export to `Button` (with `buttonVariants`),
      update every consumer, keep `variantSkin` for ported composites —
      traces US2
- [x] T14 Add the full flat `variant` API (default, outline, secondary, ghost,
      destructive, link) with hover/active behavior mirroring the flat
      button, skinned skeuomorphically — traces US2, US2b, US4
- [x] T15 Gates for the button change: tsc, eslint, build — traces FR-3

## Phase 5 — Per-component fill & shadow audit (follow-up)

- [x] T16 Scan every skeuo component's background fill (caps vs wells vs
      inverted vs transparent) and ensure each has an appropriate custom
      `shadow-skeuo-*` recipe for that fill; add dedicated tokens/recipes
      where the generic ones read wrong (e.g. black/white/primary caps) —
      traces US2b, US3
- [x] T17 Report and fix anomalies found during the scan; gates re-run —
      traces FR-1, FR-3
