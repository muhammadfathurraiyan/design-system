# Industrial Soft Skeuomorphism — Design Docs

The visual contract for the industrial soft-skeuomorphic UI in this design system
(Tailwind v4 + CSS-variable tokens in `app/globals.css`).

Binding rules live in `.specify/memory/constitution.md`. This document explains
them and provides the reference recipes. Read both before adding a skeuo component.

---

## 1. What is industrial soft skeuomorphism?

**Skeuomorphism** makes digital UI elements resemble physical objects — materials,
depth, and lighting. **Industrial UI** is the hardware-panel variant: machined
plates, engraved labels, toggle switches, buttons that visibly
press into a panel.

**Industrial soft skeuomorphism** keeps the hardware metaphor but drops literal
textures and gloss. Surfaces are solid fills; depth comes from a dark shadow on
the bottom/right and a light highlight on the top/left.

| Style | Surface | Depth cue |
|---|---|---|
| Classic skeuomorphism | Textured, literal materials | Gloss, gradients, heavy drop shadows |
| **Industrial soft skeuomorphism** | **Solid, flat fill** | **Dual shadows: dark bottom/right + light top/left** |
| Neumorphism | Same color as background | Very soft dual shadows, low contrast |
| Flat design | Solid fill | None — depth via color only |
| Glassmorphism | Translucent, blurred | Border highlight + backdrop blur |

**Not this style:** neon/cyberpunk, glass blur, gradient chrome, paper textures.

---

## 2. Core visual anatomy

### Raised (outset) elements — buttons, modules, knobs

Three depth cues applied together:

1. **Solid fill** — one flat color, no gradient.
2. **Top rim** — a 1px light inner edge where the light catches the bevel.
3. **Drop shadows** — a tight contact shadow plus a wider ambient shadow,
   both cast straight down.

### Recessed (inset) elements — inputs, switch tracks, readouts, pressed buttons

The inverse: a dark inner shadow at the top (the near wall is in shade) and
a light inner rim at the bottom (the far wall catches the light).

### The one rule

**Light comes from directly above, everywhere.** Highlights sit on top edges;
shadows fall straight down with no horizontal offset. A component that mixes
directions reads as broken rather than physical.

### Canonical CSS

The recipes are centralized as Tailwind v4 shadow theme variables in
`app/globals.css` (inside `@theme inline`) so the layer cap and token contract
are enforced in one place, yielding plain `shadow-skeuo-*` classes:

```css
@theme inline {
  /* Raised: button, module card, knob */
  --shadow-skeuo-raised:
    inset 0 1px 0 0 var(--highlight),       /* top rim catch-light */
    0 1px 2px 0 var(--skeuo-shadow-soft),         /* contact shadow */
    0 4px 12px -2px var(--skeuo-shadow-strong);   /* ambient shadow, straight down */

  /* Smaller raised parts: switch thumb */
  --shadow-skeuo-raised-sm:
    inset 0 1px 0 0 var(--highlight),
    0 1px 2px 0 var(--skeuo-shadow-soft),
    0 2px 4px -1px var(--skeuo-shadow-strong);

  /* Raised cap on a theme-inverted fill — inverted rim */
  --shadow-skeuo-raised-inverted:
    inset 0 1px 0 0 var(--highlight-inverted),
    0 1px 2px 0 var(--skeuo-shadow-soft),
    0 4px 12px -2px var(--skeuo-shadow-strong);

  /* Recessed: input, pressed button, switch track, readout */
  --shadow-skeuo-recessed:
    inset 0 2px 4px 0 var(--shadow-soft),   /* inner top shade */
    inset 0 -1px 0 0 var(--edge-light);     /* inner bottom bounce */

  /* Engraved label — the only sanctioned text shadow */
  --text-shadow-skeuo-engraved: 0 1px 0 var(--highlight);
}
```

Use them as `shadow-skeuo-raised`, `shadow-skeuo-raised-sm`,
`shadow-skeuo-raised-inverted`, `shadow-skeuo-recessed`, and
`text-shadow-skeuo-engraved` (they compose with variants:
`active:shadow-skeuo-recessed`).

**Shadow budget: 3 layers maximum per element.** More reads as blur, not depth.
No component may add a fourth shadow; focus rings use `outline`, not `box-shadow`.

---

## 3. Token set

Add to `app/globals.css` (`:root` and `.dark`). Values are OKLCH, matching the
rest of the theme:

```css
:root {
  /* depth */
  --highlight: oklch(1 0 0 / 0.85);          /* top rim catch-light */
  --highlight-accent: oklch(1 0 0 / 0.14);   /* rim on theme-inverted caps */
  --edge-light: oklch(1 0 0 / 0.6);          /* inner bottom bounce */
  --shadow-soft: oklch(0.665 0.033 264.3 / 0.35);
  --shadow-strong: oklch(0.443 0.042 264 / 0.35);

  /* raised-element shadows — tuned darker in light, lighter in dark */
  --skeuo-shadow-soft: oklch(0.55 0.033 264.3 / 0.5);
  --skeuo-shadow-strong: oklch(0.35 0.042 264 / 0.5);
}

.dark {
  --highlight: oklch(1 0 0 / 0.14);
  --highlight-accent: oklch(1 0 0 / 0.85);
  --edge-light: oklch(1 0 0 / 0.08);
  --shadow-soft: oklch(0.111 0.007 260.6 / 0.5);
  --shadow-strong: oklch(0.111 0.007 260.6 / 0.6);
  --skeuo-shadow-soft: oklch(0 0 / 0.25);
  --skeuo-shadow-strong: oklch(0 0 / 0.3);
}
```

Expose the tokens as Tailwind colors in `@theme inline`:

```css
@theme inline {
}
```

Raised caps, panels, and wells draw their fills from the skeuo color palette itself: `bg-skeuo-background` for raised caps and page bands, `bg-skeuo-muted` for recessed wells, and `bg-skeuo-foreground` for theme-inverted caps (the secondary button).

### Skeuo color namespace

Skeuo components are color-independent from the shadcn palette: every text,
fill, border, and accent color comes from dedicated `--skeuo-*` variables
(even where a value matches a shadcn token), exposed in `@theme inline` as
`--color-skeuo-*` — yielding `text-skeuo-foreground`, `bg-skeuo-accent`,
`border-skeuo-input`, `text-skeuo-destructive`, `text-skeuo-sidebar-*`, etc.
The set mirrors the roles the components use: `background`, `foreground`,
`muted(-foreground)`, `accent(-foreground)`, `primary(-foreground)`,
`secondary(-foreground)`, `destructive`, `border`, `input`,
`popover-foreground`, `card-foreground`, and `sidebar*`. Do not use shadcn
semantic classes inside `components/ui/skeuo/`.

---

## 4. Component recipes

These are the shapes the components under `components/ui/skeuo/` follow.

### 4.1 Push button

```tsx
<button
  type="button"
  className={cn(
    "shadow-skeuo-raised bg-skeuo-background text-skeuo-foreground rounded-lg px-4 py-2 text-sm font-medium",
    "transition-[color,background-color,box-shadow,transform] duration-75",
    "active:translate-y-px active:shadow-skeuo-recessed",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
    "disabled:pointer-events-none disabled:opacity-50",
  )}
>
  Engage
</button>
```

Key details:

- `translate-y-px` on `:active` — the button physically moves *into* the panel.
- The fill does **not** change on press. The cap keeps its material color and
  simply sits lower; the inset shadow does the work. Inputs and readouts use
  `bg-skeuo-muted` because they are holes, not pressed caps.
- Never animate gradients or colors on press; the depth change is the feedback.
- If the button is a persistent toggle, set `aria-pressed` and a matching
  `data-pressed` style that reuses `shadow-skeuo-recessed` plus `translate-y-px`.
  A momentary push button needs no `aria-pressed`.

### 4.2 Toggle switch

```tsx
<div className="flex items-center gap-2">
  <SwitchPrimitive.Root
    className={cn(
      "shadow-skeuo-recessed bg-skeuo-muted group/switch relative inline-flex h-7 w-12 shrink-0",
      "items-center rounded-full p-1 outline-none",
      "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
      "data-disabled:cursor-not-allowed data-disabled:opacity-50",
    )}
  >
    <SwitchPrimitive.Thumb
      className={cn(
        "shadow-skeuo-raised-sm bg-skeuo-background block size-5 rounded-full",
        "transition-transform duration-75 data-checked:translate-x-5",
      )}
    />
  </SwitchPrimitive.Root>
</div>
```

- Track = recessed well; thumb = raised knob with its own contact and ambient
  shadow, so it visibly floats above the track.
- The switch's own `data-checked` state and label carry the meaning.

### 4.3 Module card / panel

```tsx
<div className="shadow-skeuo-raised bg-skeuo-background rounded-xl p-4">
  <h3 className="text-shadow-skeuo-engraved text-xs font-medium tracking-widest text-skeuo-muted-foreground uppercase">
    System
  </h3>
  <p className="text-2xl font-semibold tabular-nums">98.6</p>
</div>
```

- One elevation per nesting level: raised module → recessed well → raised
  control. Never place two raised elements directly against each other.
- Engraved labels are the exception to the no-text-shadow rule: a single
  downward light line, not a dark drop shadow.

### 4.4 Input well

```tsx
<input
  className={cn(
    "shadow-skeuo-recessed bg-skeuo-muted text-skeuo-foreground w-full rounded-lg px-3 py-2 text-sm",
    "placeholder:text-muted-foreground outline-none",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
    "aria-invalid:outline-2 aria-invalid:outline-destructive",
    "disabled:pointer-events-none disabled:opacity-50",
  )}
/>
```

- Focus and invalid states use `outline`, so they remain visible without
  touching the inset depth treatment or the shadow budget.

---

## 5. Typography & iconography

- **Labels are engraved, not printed.** Uppercase, wide tracking
  (`tracking-widest`), small size, `text-skeuo-muted-foreground`, and the
  `text-shadow-skeuo-engraved` utility.
- **Values are printed.** Normal case, full `text-foreground`, `tabular-nums`
  for numbers.
- **Icons:** monochrome, solid, slightly embossed. Use filled `@remixicon/react`
  variants. A 1px `drop-shadow` is acceptable on an icon glyph, never on body
  text.
- **Animation:** use `tw-animate-css` utilities (`animate-in`/`animate-out`,
  `fade-in-0`, `zoom-in-95`, `slide-in-from-*`) as the flat components in
  `components/ui/` do, for enter/exit motion on overlays and state changes.
  Depth feedback (the 1px press) stays a transform/box-shadow transition.

---

## 6. Scale & spacing

- **Radius:** 8–12px (`rounded-lg` / `rounded-xl`). Industrial hardware is
  machined, not pill-shaped. Reserve `rounded-full` for switch tracks and
  circular knobs.
- **Gap:** 8–16px between raised elements; shadows need room or they merge.
- **Elevation:** one per nesting level (raised module → recessed well → raised
  control).
- **Shadow layers:** 3 max per element, enforced by the shared utilities.

---

## 7. Do / Don't

**Do**

- Keep the top light direction consistent in every component.
- Match dark mode by reducing shadow contrast through tokens, not by inverting
  the direction.
- Use inset shadows to communicate pressed, focused, or disabled depth.
- Reach for the shared `skeuo-*` utilities instead of writing new shadow stacks.

**Don't**

- Don't add textures (noise, leather, brushed metal images) — that is classic
  skeuomorphism, not this style.
- Don't combine with glassmorphism blur or gradient chrome.
- Don't put dark drop shadows on text. Engraved labels use the one light
  `text-shadow-skeuo-engraved` line.
- Don't exceed 3 shadow layers per element.
- Don't add a focus ring with `box-shadow`; use `outline`.

---

## 8. Accessibility

- Depth is decorative — **never** encode state in shadow alone. State must also
  be visible via color, text, or `aria-*`.
- Pressed state = 1px travel plus an inset-shadow change of at least 2px; pair
  with a text/`aria-*` cue when the press is persistent.
- Text inside any chrome meets WCAG AA; the highlight is decorative and may be
  invisible on some displays.
- `prefers-reduced-motion`: the 1px press is fine; avoid springy transitions.
  Keep transitions short (`duration-75`) and limited to depth/transform.
- Focus is always visible via `outline` with an offset, independent of the fill.

---

## 9. Showcase page placement

Per `.agents/skills/shadcn/design-system-page.md`, the section follows
**foundations → components → compositions**. In this repo it is the third
preview (`components/preview/preview-03/`) selected from
`DesignSystemPreview`:

1. **Foundations** — panel band with raised / recessed chips, the depth
   ladder, radius, and an engraved-label vs printed-value type specimen.
2. **Components** — push button (rest + pressed), switch (off/on + LED), input
   (rest/focus/invalid), module card with readout.
3. **Composition** — a small control-panel module: engraved title, status
   row, two switches, recessed readout, and a command button.

The component files live in `components/ui/skeuo/`; the flat base-vega
primitives in `components/ui/` stay untouched.
