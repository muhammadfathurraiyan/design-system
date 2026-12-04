# Implementation Plan: Rim & Fade Depth for All Skeuomorphic Components

**Spec**: [spec.md](./spec.md) · **Constitution check**: pass (extends the
depth system with per-fill fade shades; layer budget and token contract
unchanged)

## Research / decisions

1. **Fade end color is per-fill, not shared.** The current fade ends in one
   global black-alpha shade, which is wrong for colored fills. Each fill
   family gets its own shade token: a darker tone of that fill, defined in
   both themes. The fade overlay's gradient targets it via a custom property
   the shadow utility (or the element) sets.
2. **Black fills cannot darken.** The fade degrades to transparent on
   `--skeuo-primary`-filled caps (checkbox/radio checked, calendar selection,
   progress, badge) — the rim already carries their edge; the fade just
   doesn't render rather than rendering wrong.
3. **Wells never fade.** Inputs, tracks, readouts, table headers/footers,
   skeletons, separators are already the darkest tone — no fade, no rim.
4. **Rim stays as-is.** Plain `inset 0 1px 0 0 var(--highlight)` Tailwind
   shadow theme variables; the highlight already self-adapts per theme.
   Where a rim gradient was discussed and rejected, it stays rejected.
5. **The fade is additive at the call site.** `skeuo-fill-fade` is a standalone
   utility; the sweep pairs it with each raised-fill element. Elements using a
   fill-owning shadow class (card/popover/sidebar/button caps) get the shade
   property from that utility; elements with a plain raised shadow + explicit
   fill class get the matching shade from a fill-scoped utility.

## Design

### Shade tokens (darker tone of each fill, per theme)

| Fill family | Light shade | Dark shade |
|---|---|---|
| background (1 / 0.09) | `oklch(0.94 0 0)` | `oklch(0.05 0 0)` |
| surface (0.92 / 0.26) | `oklch(0.87 0 0)` | `oklch(0.21 0 0)` |
| secondary/white (1 / 1) | `oklch(0.93 0 0)` | `oklch(0.85 0 0)` |
| destructive | darker red, both themes | |
| foreground/inverted | darker both themes | |
| primary/black | none (degrades to transparent) | |

### Mechanics

- `skeuo-fill-fade` utility keeps its `::after` overlay
  (`transparent 35% → var(--skeuo-fade-shade)`), `position: relative`.
- The fill-owning shadow utilities (`--skeuo-card`, `-popover`, `-sidebar`,
  `-raised-primary`, `-raised-secondary`, `-raised-primary-sm`) are theme
  shadow variables and cannot set custom properties — so the pairing utility
  `skeuo-fade-<fill>` sets `--skeuo-fade-shade` and the fade; the sweep adds
  `skeuo-fill-fade skeuo-fade-<fill>` next to each raised-fill element
  according to its fill class.
- Elements with a plain `shadow-skeuo-raised`/`-raised-sm` and an explicit
  `bg-skeuo-*` fill get the matching `skeuo-fade-<fill>`.

## Verification strategy

- `npx tsc --noEmit`, eslint, `npm run build`
- Browser check (headless): computed `::after` gradient end = the fill's
  shade token on card/button/checkbox/badge/popover/sidebar samples
- Audit: no fade on wells/quiet elements; no raw colors; no 2-component oklch

## Constitution deviations

None beyond what FR-2 documents (black-fill degradation).
