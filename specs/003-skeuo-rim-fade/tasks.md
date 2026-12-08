# Tasks: Rim & Fade Depth for All Skeuomorphic Components

**Input**: [spec.md](./spec.md) + [plan.md](./plan.md)

## Phase 1 — Tokens and utilities

- [x] T1 Add the per-fill fade shade tokens to `app/globals.css` (both
      themes, full 3-component oklch) — traces FR-2, NFR-2
- [x] T2 Rework `skeuo-fill-fade` to target `--skeuo-fade-shade` and add the
      `skeuo-fade-<fill>` pairing utilities that set the shade per fill —
      traces FR-2, FR-3

## Phase 2 — Sweep

- [x] T3 Sweep all skeuo components: add `skeuo-fill-fade` (+ matching
      `skeuo-fade-<fill>`) to every raised-fill element; never on wells,
      transparent/quiet elements, or `primary`-filled caps — traces FR-1,
      FR-2

## Phase 3 — Gates

- [x] T4 tsc / eslint / build; verify computed `::after` gradients per fill
      in the browser; no raw colors, no 2-component oklch — traces FR-4
- [x] T5 Sync `docs/skeuomorphism.md` and the constitution (per-fill fade
      shades, black-fill degradation) — traces FR-4

## Phase 4 — Color-role correctness (follow-up)

- [x] T6 Inspect every skeuo component's fill against its flat original's
      color role; wells/inputs use the input token (not muted), everything
      else keeps its correct role — traces FR-2
- [x] T7 Gates re-run — traces FR-4

## Phase 5 — Preview composition hygiene (follow-up)

- [x] T8 Sweep preview-03/preview-04 cards: styled skeuo components use their
      variant/size props, never className styling overrides — traces FR-3
- [x] T9 Gates — traces FR-4
