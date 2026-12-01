# Skeuomorphism & Industrial UI — Design Docs

A reference for building skeuomorphic / industrial-UI components in this design system (Tailwind v4 + CSS-variable tokens in `app/globals.css`).

---

## 1. What is skeuomorphism?

**Skeuomorphism** is a design style where digital UI elements mimic their real-world physical counterparts — materials, textures, depth, and lighting. Think of the early iOS era: leather-bound Calendar, linen textures, glossy buttons, a Notes app that looked like a legal pad.

**Industrial UI** is a skeuomorphic substyle inspired by *physical control panels and hardware*: machined metal, brushed aluminum, engraved labels, LED indicators, toggle switches, buttons that visibly "press" into a panel.

The style you're referencing (solid surfaces with shadow **and** highlight) sits between classic skeuomorphism and neumorphism:

| Style | Surface | Depth cue |
|---|---|---|
| Classic skeuomorphism | Textured, literal materials | Gloss, gradients, heavy drop shadows |
| **Industrial / soft skeuomorphism** | Solid, flat fill | **Dual shadows: dark shadow (bottom/right) + light highlight (top/left)** |
| Neumorphism | Same color as background | Very soft dual shadows, low contrast |
| Flat design | Solid fill | None — depth via color only |
| Glassmorphism | Translucent, blurred | Border highlight + backdrop blur |

---

## 2. Core visual anatomy

Every raised (outset) element is built from **three depth cues applied together**:

1. **Solid fill** — one flat color, no gradient (or an extremely subtle top-down light gradient).
2. **Drop shadow** — a dark, downward shadow that lifts the element off the panel.
3. **Top highlight** — a light inner edge along the top/left, as if a lamp above catches the rim.

Every recessed (inset) element (pressed button, input well, screen) inverts cue 3: a dark inner shadow at the top and a light inner edge at the bottom.

### Canonical CSS

```css
/* Raised: button, card, knob */
.raised {
  background: var(--surface-raised);
  border-radius: 10px;
  /* outer drop shadow + 1px top highlight rim */
  box-shadow:
    inset 0 1px 0 0 var(--highlight),        /* top rim catch-light */
    0 1px 0 0 var(--edge-light),             /* bottom edge light bounce */
    0 2px 4px 0 var(--shadow-soft),
    0 6px 16px -4px var(--shadow-strong);
}

/* Recessed: input, pressed state, screen */
.recessed {
  background: var(--surface-inset);
  box-shadow:
    inset 0 2px 4px 0 var(--shadow-soft),    /* inner top shadow */
    inset 0 -1px 0 0 var(--highlight);       /* inner bottom rim */
}

/* Pressed state = flip raised → recessed */
.raised:active {
  box-shadow:
    inset 0 2px 4px 0 var(--shadow-soft),
    inset 0 -1px 0 0 var(--highlight);
  transform: translateY(1px);
}
```

### The one rule

**Light comes from above.** All highlights on top/left, all shadows on bottom/right — consistently, everywhere. Mixed light directions are what makes fake-skeuomorphic UI look broken instead of physical.

---

## 3. Token set

Add to `app/globals.css` (`:root` and `.dark`):

```css
:root {
  /* panel the components sit on */
  --panel: hsl(220 14% 92%);

  /* surfaces */
  --surface-raised: hsl(220 14% 96%);
  --surface-inset: hsl(220 12% 88%);

  /* depth */
  --highlight: hsl(0 0% 100% / 0.85);      /* top rim catch-light */
  --edge-light: hsl(220 14% 100% / 0.6);   /* bottom light bounce */
  --shadow-soft: hsl(220 15% 60% / 0.35);
  --shadow-strong: hsl(220 20% 35% / 0.35);

  /* accents — industrial amber/red/green */
  --led-green: hsl(140 70% 42%);
  --led-red: hsl(4 72% 52%);
  --led-amber: hsl(38 92% 50%);
}

.dark {
  --panel: hsl(220 10% 14%);
  --surface-raised: hsl(220 10% 20%);
  --surface-inset: hsl(220 12% 10%);
  --highlight: hsl(0 0% 100% / 0.10);
  --edge-light: hsl(220 14% 100% / 0.06);
  --shadow-soft: hsl(220 30% 2% / 0.5);
  --shadow-strong: hsl(220 30% 2% / 0.6);
}
```

Then expose as Tailwind theme tokens via `@theme inline`:

```css
@theme inline {
  --color-panel: var(--panel);
  --color-raised: var(--surface-raised);
  --color-inset: var(--surface-inset);
}
```

---

## 4. Component recipes

### 4.1 Push button (industrial)

```tsx
<button className={cn(
  "rounded-lg bg-raised px-4 py-2 font-medium text-foreground",
  "shadow-[inset_0_1px_0_0_var(--highlight),0_2px_4px_var(--shadow-soft),0_6px_16px_-4px_var(--shadow-strong)]",
  "transition-shadow active:shadow-[inset_0_2px_4px_var(--shadow-soft),inset_0_-1px_0_0_var(--highlight)]",
  "active:translate-y-px"
)}>
  Engage
</button>
```

Key details:
- `translate-y-px` on `:active` — the button physically moves *into* the panel.
- Never animate the fill color on press; animate the shadow.
- Prefer `box-shadow` over `border` for depth — a real border flattens the effect.

### 4.2 Toggle switch (panel-style)

```tsx
/* track = recessed well, thumb = raised knob */
<div className="h-7 w-12 rounded-full bg-inset p-1 shadow-[inset_0_2px_4px_var(--shadow-soft)]">
  <div data-state="on" className="h-5 w-5 translate-x-5 rounded-full bg-raised
       shadow-[inset_0_1px_0_0_var(--highlight),0_2px_4px_var(--shadow-strong)]" />
</div>
```

- Thumb has its own drop shadow — it must look like it floats above the track.
- Add an LED dot beside the track: `bg-led-green shadow-[0_0_6px_var(--led-green)]` when on.

### 4.3 Card / module

```tsx
<div className="rounded-xl bg-raised p-4
     shadow-[inset_0_1px_0_0_var(--highlight),0_2px_4px_var(--shadow-soft),0_8px_24px_-8px_var(--shadow-strong)]">
  <h3 className="text-xs uppercase tracking-widest text-muted-foreground">System</h3>
  {/* content */}
</div>
```

- Industrial cards read better with **engraved labels**: small uppercase text in `text-muted-foreground`, optionally with a 1px light `text-shadow: 0 1px 0 var(--highlight)` below the glyphs — that's the "stamped into metal" effect.

### 4.4 Input well

```tsx
<input className="rounded-lg bg-inset px-3 py-2
       shadow-[inset_0_2px_4px_var(--shadow-soft),inset_0_-1px_0_0_var(--highlight)]" />
```

---

## 5. Typography & iconography conventions

- **Labels are engraved, not printed.** Uppercase, wide tracking (`tracking-widest`), small size, muted color, faint bottom text-shadow.
- **Values are printed.** Normal case, full `foreground` color, `tabular-nums` for numbers.
- Icons: monochrome, solid, slightly embossed — `drop-shadow` with 1px offset works. This project uses `@remixicon/react`; pick filled variants over line variants for this style.

---

## 6. Scale & spacing rules

- Corner radius: small (8–12px). Industrial hardware has machined, not pill-shaped, edges. Reserve `rounded-full` for LEDs and switch tracks.
- Resting gap between raised elements: 8–16px — shadows need room or they visually merge.
- One elevation per nesting level: raised card → recessed well → raised control. Never two raised elements directly touching.

---

## 7. Do / Don't

**Do**
- Keep light direction consistent (top-left source).
- Use one accent (amber/green/red LED) per functional state.
- Match dark mode by *reducing contrast* of the shadows, not inverting them.
- Use inset shadows to communicate state (pressed, focused, disabled).

**Don't**
- Don't add textures (noise, leather, brushed metal images) unless you mean classic skeuomorphism — the modern industrial look is solid fills only.
- Don't combine with glassmorphism blur — the two depth languages conflict.
- Don't put drop shadows on text.
- Don't exceed ~3 shadow layers per element; more reads as blur, not depth.

---

## 8. Accessibility notes

- Depth cues are decorative — **never** encode meaning in shadow alone. State must also be visible via color, text, or `aria-*`.
- Pressed states: keep the inset shadow change ≥ 2px so it's perceivable; pair with color shift.
- Contrast: `--highlight` at 85% white over a 96% lightness surface is invisible to low-vision users — fine (decorative), but ensure the text inside meets WCAG AA regardless of the chrome around it.
- `prefers-reduced-motion`: the `translate-y-px` press is fine (1px, not an animation); avoid springy transitions.

---

## 9. Where this fits in the showcase page

Per `.agents/skills/shadcn/design-system-page.md`, an industrial-skeuomorphic section would slot under **compositions** (after foundations and components):

1. Foundation demo — panel with raised / recessed / LED chips side by side
2. Components — push button (default + pressed), toggle, input well, engraved card
3. Composition — a small "control panel" module: toggle group + LED status row + recessed readout screen
