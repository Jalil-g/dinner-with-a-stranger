---
name: Dinner With a Stranger
description: A warm, one-page sign-up for students who want to meet someone new over dinner.
colors:
  rose: "#e11d48"
  rose-ink: "#be123c"
  rose-blush: "#ffe4e6"
  rose-line: "#fda4af"
  cream: "#fff8ef"
  cream-muted: "#fbf3ea"
  apricot-glow: "#fff0dc"
  surface: "#ffffff"
  ink: "#2b211c"
  ink-soft: "#5e524b"
  hairline: "#ebe1d8"
  control-edge: "#8c7b70"
  chip-edge: "#dccbbd"
  brick: "#b42318"
  brick-mist: "#fdeeec"
  linen: "#f9e6d6"
  wood: "#e2c2a8"
  cushion: "#ffe4d6"
  chair-back: "#f7caa7"
  candle: "#fbbf24"
  amber: "#f59e0b"
typography:
  display:
    fontFamily: "Fraunces Variable, Georgia, Times New Roman, serif"
    fontSize: "clamp(2.5rem, 1.55rem + 3.8vw, 4.25rem)"
    fontWeight: 560
    lineHeight: 1.04
    letterSpacing: "-0.01em"
    fontVariation: "\"SOFT\" 100, \"WONK\" 0"
  headline:
    fontFamily: "Fraunces Variable, Georgia, Times New Roman, serif"
    fontSize: "1.5rem"
    fontWeight: 600
    letterSpacing: "-0.01em"
    fontVariation: "\"SOFT\" 100, \"WONK\" 0"
  title:
    fontFamily: "Fraunces Variable, Georgia, Times New Roman, serif"
    fontSize: "1.1875rem"
    fontWeight: 700
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Figtree, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Figtree, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "1rem"
    fontWeight: 500
    lineHeight: 1.5
  supporting:
    fontFamily: "Figtree, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.4286
rounded:
  inner: "0.5rem"
  element: "0.75rem"
  container: "1.25rem"
  pill: "9999px"
spacing:
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
components:
  button-primary:
    backgroundColor: "{colors.rose}"
    textColor: "{colors.surface}"
    rounded: "{rounded.element}"
    height: "44px"
  button-primary-lg:
    backgroundColor: "{colors.rose}"
    textColor: "{colors.surface}"
    rounded: "{rounded.element}"
    height: "52px"
    padding: "0 1.75rem"
  button-ghost:
    textColor: "{colors.ink}"
    rounded: "{rounded.element}"
    height: "44px"
  chip:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    height: "44px"
    padding: "0 1rem"
  chip-selected:
    backgroundColor: "{colors.rose-blush}"
    textColor: "{colors.rose-ink}"
    rounded: "{rounded.pill}"
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.element}"
    height: "44px"
  dialog:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.container}"
    width: "640px"
  error-message:
    backgroundColor: "{colors.brick-mist}"
    textColor: "{colors.brick}"
    rounded: "{rounded.element}"
---

# Design System: Dinner With a Stranger

The system is implemented as an Astryx theme (`frontend/src/themes/dinner/dinnerTheme.ts`, extending `@astryxdesign/theme-neutral` 0.7.22). That file is the source of truth; this document explains it. After editing the theme, run `npm run theme:build -w frontend`.

## Overview

**Creative North Star: "A Table Set by Candlelight"**

The page should feel like being invited to a small, well-laid table: warm cream light, one candle-rose accent, soft round shapes and a friendly serif voice. It is a single landing page and one sign-up form, so density is low and every screen has one obvious next step.

Brand expression lives in a few places: the Fraunces headline with its italic rose *dinner*, the top-down table illustration, the apricot-to-blush page wash and the thank-you confetti. Everything interactive is a stock Astryx component, tinted by tokens and left alone otherwise. The form is calm and plain on purpose. People are sharing personal details, and the interface should read as careful, not playful.

**Key Characteristics:**
- Cream page (`cream`) with white surfaces; one accent, candle rose.
- Fraunces (soft optical axis) for headings, Figtree for everything else.
- Soft corners: 12px controls, 20px containers, pill chips.
- Every control is at least 44px tall on touch screens and narrow viewports.
- Light mode only.

## Colors

Warm neutrals with a single saturated rose; errors use a separate brick red so they never read as branding.

### Primary
- **Candle Rose** (`rose`): fills of the primary buttons ("Save me a seat", "Sign me up", "Done") and checked radios and checkboxes. White text on it is 4.7:1.
- **Rose Ink** (`rose-ink`): rose used as text: the italic *dinner*, selected chip labels, focus outlines. 6.0:1 on cream, 5.2:1 on blush.
- **Blush** (`rose-blush`) and **Rose Line** (`rose-line`): fill and edge of a selected chip.

### Neutral
- **Cream** (`cream`): the page body. **Cream Muted** (`cream-muted`) is the muted surface, such as segmented-control tracks.
- **Surface** (`surface`): dialogs, inputs and resting chips.
- **Warm Ink** (`ink`): primary text, 14.9:1 on cream. **Ink Soft** (`ink-soft`): secondary and supporting text, 7.2:1 on cream.
- **Hairline** (`hairline`): decorative dividers only (section rule, dialog header and footer edges).
- **Control Edge** (`control-edge`): input and radio borders, 4.05:1 on white so fields meet the 3:1 non-text minimum.
- **Chip Edge** (`chip-edge`): the resting chip outline. It is decorative; the label identifies the chip.

### Error
- **Brick** (`brick`) on **Brick Mist** (`brick-mist`): field messages and the error summary banner. Brick on white is 6.6:1.

### Illustration and wash (not tokens)
`apricot-glow`, `linen`, `wood`, `cushion`, `chair-back`, `candle` and `amber` appear only in the table illustration, the page wash and the confetti. They are literal colours in `TableIllustration.tsx`, `ThankYouDialog.tsx` and `.page-wash` in `index.css`.

### Named Rules
**The One Candle Rule.** Rose is the only accent. Use it for the single primary action on a screen, the chosen state and the headline's one emphasised word. Nothing else is rose.

**The Errors Are Not Brand Rule.** Validation uses brick, never rose, so a red field cannot be mistaken for a selected one.

## Typography

**Display Font:** Fraunces Variable (with Georgia), self-hosted via `@fontsource-variable/fraunces`, with the SOFT axis at 100 and WONK at 0.
**Body Font:** Figtree (with the system sans stack), shipped by the neutral theme.

**Character:** a soft, slightly old-fashioned serif sets the dinner-party tone. A clear geometric sans keeps the form easy to read.

### Hierarchy
- **Display** (560, fluid 40–68px, 1.04): the landing headline only, with one italic rose word.
- **Headline** (Astryx heading 2): the "How it works" title and the dialog titles ("Save me a seat", "You're on the list").
- **Title** (Astryx heading 3): form section titles and the three "How it works" steps.
- **Body** (400, 16px, 1.5): paragraphs; hero lead at the `large` size. Keep lines under about 70ch.
- **Label** (500, 16px): field labels, followed by a "· Required" or "· Optional" marker in supporting text.
- **Supporting** (400, 14px): hints, the trust line and footer text.

### Named Rules
**The Serif Speaks, the Sans Works Rule.** Fraunces is for headings only. Labels, inputs, buttons and body copy are Figtree.

## Layout

- The landing page uses a `max-w-6xl` container with 16px gutters on phones and 24px from `sm` up.
- The hero has two columns from `lg` (copy left, illustration right) and stacks below that, with the CTA above the fold at 390px.
- "How it works" is a three-column ordered list from `sm` up and stacks with icons on the left on phones.
- The sign-up dialog is 640px wide, max height `min(92dvh, 56rem)`. It has a fixed header, a scrolling body and a sticky footer holding "Not now" and "Sign me up".
- Below 640px the dialog goes fullscreen, and the interests picker opens as a bottom sheet on touch screens.
- Form fields pair into two columns on desktop and stack on phones.
- Spacing follows the neutral theme's 4px-based scale. Sections are separated by 32px and fields by 24px.

## Elevation & Depth

The page is mostly flat. Depth comes from the cream-to-white step between page and surfaces and from the warm radial wash.

### Shadow Vocabulary
- **High** (`0 24px 48px -12px rgb(92 64 51 / 0.25), 0 2px 6px rgb(92 64 51 / 0.08)`): dialogs only. It uses warm brown, never grey.
- **Glow**: a soft radial halo under the table illustration and at the top of the thank-you dialog. It is drawn, not a token.

## Shapes

- Corners use three radii: inner 8px, element 12px for buttons and inputs, and container 20px for dialogs.
- Choice chips are full pills. Icon badges in "How it works" are circles.
- The table illustration is built from circles and rounded rectangles, the same soft geometry as the controls.

## Components

### Buttons
- **Primary:** rose fill, white label, 12px corners, 44px tall. The hero CTA uses the large size (52px tall, 28px inline padding).
- **Ghost:** "Not now" in the dialog footer, with ink text and no fill.
- **Focus:** Astryx focus ring in rose ink.
- **Loading:** "Sign me up" shows a spinner (`isLoading`) while the request is in flight.

### Chips
- **Style:** Astryx ToggleButton as a pill: white, 1px chip edge, 44px tall, wrapping with an 8px gap.
- **Selected:** blush fill, rose-line edge, rose-ink semibold label, with `aria-pressed` set. Used for "I'd like to have dinner with" and "Music you like".

### Inputs / Fields
- **Style:** Astryx TextInput, Selector, TextArea and Tokenizer: white, 1px control edge, 12px corners, 44px tall.
- **Focus:** a rose border with a soft ring.
- **Error:** brick border and icon, with the message on brick mist below the field. An error summary banner at the top of the form lists every field that needs attention, and focus moves to the first one.

### Dialog
- A native `<dialog>` via Astryx Dialog (purpose "form") with a 20px radius and the high shadow. It traps focus, locks page scroll and returns focus to the CTA when closed.

### Table Illustration (signature)
- A top-down round table with four plates, four chairs and a lit candle, in linen, wood and cushion tones.
- It floats gently (7s ease-in-out) only when `prefers-reduced-motion: no-preference`. It is `aria-hidden`.

### Confetti (signature)
- A handful of drawn pieces in rose, amber and blush rise once (1600ms, `cubic-bezier(0.16, 1, 0.3, 1)`) when the thank-you dialog opens. They are hidden under reduced motion.

## Do's and Don'ts

### Do:
- **Do** take colours, radii and type from the theme tokens (`var(--color-*)`, Astryx props). Change the look in `dinnerTheme.ts`, not in components.
- **Do** keep every interactive target at least 44px tall on touch screens and narrow viewports.
- **Do** keep a single rose primary action per screen.
- **Do** gate any looping or decorative motion behind `prefers-reduced-motion: no-preference`.

### Don't:
- **Don't** use rose for errors or brick for anything except errors.
- **Don't** fill text with a gradient. The emphasised word is italic rose-ink.
- **Don't** use Fraunces for labels, inputs or buttons.
- **Don't** add a dark mode without designing it. The theme declares light only.
