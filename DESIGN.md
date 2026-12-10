---
name: Dinner With a Stranger
description: A warm, one-page sign-up for students who want to meet someone new over dinner.
colors:
  rose: "oklch(64.5% 0.246 16.439)"
  rose-deep: "oklch(58.6% 0.253 17.585)"
  rose-ink: "oklch(51.4% 0.222 16.935)"
  rose-blush: "oklch(94.1% 0.03 12.58)"
  rose-mist: "oklch(96.9% 0.015 12.422)"
  rose-line: "oklch(81% 0.117 11.638)"
  amber: "oklch(76.9% 0.188 70.08)"
  cream: "oklch(98.7% 0.022 95.277)"
  linen: "#f9e6d6"
  wood: "#e2c2a8"
  cushion: "#ffe4d6"
  chair-back: "#f7caa7"
  walnut-ink: "#5c4033"
  ink: "#000000"
  slate: "oklch(43.9% 0 0)"
  pebble: "oklch(55.6% 0 0)"
  hairline: "oklch(92.2% 0 0)"
  surface: "#ffffff"
typography:
  display:
    fontFamily: "ui-sans-serif, system-ui, sans-serif"
    fontSize: "3rem"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
  body:
    fontFamily: "ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
rounded:
  inner: "6px"
  element: "12px"
  container: "16px"
  pill: "9999px"
spacing:
  sm: "8px"
  md: "16px"
  lg: "24px"
components:
  button-primary:
    backgroundColor: "{colors.rose}"
    textColor: "{colors.surface}"
    rounded: "{rounded.element}"
    padding: "10px 20px"
  button-primary-hover:
    backgroundColor: "{colors.rose-deep}"
  chip:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.slate}"
    rounded: "{rounded.pill}"
    padding: "6px 12px"
  chip-selected:
    backgroundColor: "{colors.rose-blush}"
    textColor: "{colors.rose-ink}"
  card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.container}"
    padding: "16px"
  input:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.inner}"
    padding: "8px 12px"
---

<!-- Captured from the code at commit 788b153, before the move to Astryx. Regenerate after the migration. -->

# Design System: Dinner With a Stranger

## Overview

**Creative North Star: "The Set Table"** *(named by the documenting pass; not confirmed by the owner)*

A single warm page: a cream-to-blush wash, one big extra-bold headline with the word "dinner" in a rose-to-amber gradient, three small step cards, and a top-down illustration of a round table with four plates and four chairs that floats gently. The form lives in a white rounded dialog; success ends in a small glow and a burst of floating emojis.

The system is built entirely from Tailwind v4 utility classes with no theme of its own. The palette is Tailwind's rose, amber and neutral; the type is the system sans stack.

**Key Characteristics:**
- Warm rose and amber on cream; the table illustration in linen and peach.
- Rounded everything: 16px containers, 12px buttons, pill chips.
- One accent (rose) carries action, selection, focus and error alike.
- Light only.

## Colors

Warm and soft: a cream-to-blush ground, one saturated rose for action, an amber partner used only in gradients, and a peach-and-linen family reserved for the illustration.

### Primary
- **Dinner Rose** (`rose`): primary buttons, focus rings, selected chips, the icon discs on step cards, and error text and borders. Deepens to `rose-deep` on hover; `rose-ink` for text on the blush fill.

### Secondary
- **Candle Amber** (`amber`): appears only as the end stop of the "dinner" gradient and in the thank-you glow.

### Tertiary
- **Table linen family** (`linen`, `wood`, `cushion`, `chair-back`, `walnut-ink`): hard-coded in the SVG illustration only.

### Neutral
- **Cream** (`cream`) to white to `rose-mist`: the vertical page wash.
- **Slate** (`slate`): body copy. **Pebble** (`pebble`): hints and footer. **Hairline** (`hairline`): chip borders.
- **Ink** (`ink`): headings, and (by accident) every bare `border` in the app, because Tailwind v4 defaults borders to `currentColor`.

### Named Rules
**The Accidental Ink Rule.** Today, cards, inputs, the dialog, the footer rule and the Cancel button draw 1px black borders. This is a Tailwind v3 to v4 migration artefact, not a decision; do not carry it forward.

## Typography

**Display Font:** system sans (`ui-sans-serif, system-ui`)
**Body Font:** the same.

**Character:** Plain and friendly; personality comes from the weight contrast of an extra-bold, tightly tracked headline against light grey body copy.

### Hierarchy
- **Display** (800, 2.25rem phone / 3rem desktop, tight tracking): the one page headline.
- **Headline** (700, 1.5rem): dialog titles.
- **Title** (600, 1rem): step card titles.
- **Body** (400, 1.125rem lead / 0.875rem cards): subcopy and card text.
- **Label** (500, 0.875rem): form labels, with a trailing `*` for required fields. Errors and hints are 0.75rem.

## Layout

Centred single column, max width 64rem, 80px vertical padding. Step cards sit in a three-column grid from 640px up and stack below it. The table illustration is up to 640px wide and scales down with the viewport (about 250px at 390px). The form is a two-column grid from 768px, one column below, inside a dialog capped at 576px wide and 90vh tall that scrolls internally.

## Elevation & Depth

Mostly flat. Depth comes from two places: `shadow-xl` on the dialog over a 30% black, blurred backdrop, and `drop-shadow-xl` under the table illustration, which also floats 6px up and down on a 6s loop.

## Shapes

Soft rounded rectangles everywhere: 16px for cards and dialogs, 12px for buttons, 6px for inputs, full pills for chips. The illustration repeats the language: a circle table, round plates, rounded-rectangle chairs.

## Components

### Buttons
- **Shape:** gently rounded (12px).
- **Primary:** rose fill, white semibold text, 10px by 20px. Hover deepens. Disabled at 60% opacity.
- **Secondary:** transparent with a black 1px border (accidental, see above).
- There is no button on the landing page; the table illustration is the only entry point.

### Chips
- **Style:** white with a hairline border, slate text, pill shape, 34px tall.
- **State:** selected chips turn blush with a rose-line border and rose-ink text. Used for match preference, group size (rounded rather than pill) and music genres.

### Cards / Containers
- **Corner Style:** 16px.
- **Background:** white.
- **Border:** 1px black (accidental).
- **Internal Padding:** 16px (step cards), 24px (dialogs).

### Inputs / Fields
- **Style:** white, 1px black border (accidental), 6px radius, 8px by 12px padding.
- **Focus:** 2px rose-line ring, no outline.
- **Error:** rose-400 border and a 12px rose message underneath.

### Signature: the round table
A top-down SVG: a linen radial-gradient table with a wood rim, four white plates and four peach chairs at the compass points. Today it also carries the "Tap to start" label and acts as the button.

## Do's and Don'ts

### Do:
- **Do** keep rose as the single action colour and amber as its warm partner.
- **Do** keep the round-table illustration and the rounded shape language.

### Don't:
- **Don't** use bare `border` classes under Tailwind v4; they paint black.
- **Don't** use the illustration as the only way into the form.
