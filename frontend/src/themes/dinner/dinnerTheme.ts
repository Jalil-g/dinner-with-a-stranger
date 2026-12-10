// Dinner With a Stranger: the app's Astryx theme.
//
// Extends the neutral theme and states only what makes this product look like
// itself: candle-lit rose on cream, a warm ink, soft round shapes, and a soft
// serif (Fraunces) for headings. Light only.
//
// After editing, rebuild:  npm run theme:build -w frontend
// (writes dinner.js / dinner.css / dinner.d.ts beside this file).
import { defineTheme } from "@astryxdesign/core/theme";
import { neutralTheme } from "@astryxdesign/theme-neutral";

// Type tokens are repeated in the coarse-pointer adaptation below: neutral's
// touch typography block (width < 1024px and pointer: coarse) re-declares the
// heading family and display sizes, which would otherwise undo these on phones.
const typeTokens = {
  "--font-family-heading": '"Fraunces Variable", Georgia, "Times New Roman", serif',
  // One display size, used once: the landing headline. Fluid between phone and desktop.
  "--text-display-1-size": "clamp(2.5rem, 1.55rem + 3.8vw, 4.25rem)",
  "--text-display-1-leading": "1.04",
  "--text-display-1-weight": "560",
} as const;

// The page is designed for one mode; see DESIGN.md.
export const colorModes = ["light"];

const same = (value: string): [string, string] => [value, value];

// Palette. Contrast is measured against white (#fff) and the cream body.
const rose = "#e11d48"; // action fill: 4.7:1 with white text
const roseInk = "#be123c"; // rose text on white/blush: 6.3:1 / 5.2:1
const blush = "#ffe4e6"; // selected chip fill
const roseLine = "#fda4af"; // selected chip edge
const cream = "#fff8ef"; // page
const ink = "#2b211c"; // warm near-black text: 15.7:1
const inkSoft = "#5e524b"; // secondary text: 7.5:1
const hairline = "#ebe1d8"; // decorative dividers and card edges
const controlEdge = "#8c7b70"; // input edges must reach 3:1: 4.0:1
const chipEdge = "#dccbbd"; // resting chip edge (the label carries the control)
const brick = "#b42318"; // errors, deliberately not brand rose: 6.6:1
const brickMist = "#fdeeec"; // error message fill: brick text on it is 6.0:1

export const dinnerTheme = defineTheme({
  name: "dinner",
  extends: neutralTheme,
  tokens: {
    "--color-accent": same(rose),
    "--color-on-accent": same("#ffffff"),
    "--color-accent-muted": same(blush),
    "--color-text-accent": same(roseInk),
    "--color-icon-accent": same(rose),
    "--focus-outline-color": roseInk,

    "--color-background-body": same(cream),
    "--color-background-surface": same("#ffffff"),
    "--color-background-card": same("#ffffff"),
    "--color-background-popover": same("#ffffff"),
    "--color-background-muted": same("#fbf3ea"),

    "--color-text-primary": same(ink),
    "--color-text-secondary": same(inkSoft),
    "--color-icon-primary": same(ink),
    "--color-icon-secondary": same(inkSoft),

    "--color-border": same(hairline),
    "--color-border-control": same(controlEdge),
    "--color-border-emphasized": same(controlEdge),

    "--color-error": same(brick),
    "--color-text-error": same(brick),
    "--color-icon-error": same(brick),
    "--color-border-error": same(brick),
    "--color-error-muted": same(brickMist),
    "--color-on-error-muted": same(brick),

    "--radius-inner": "0.5rem",
    "--radius-element": "0.75rem",
    "--radius-container": "1.25rem",

    ...typeTokens,

    "--shadow-high": "0 24px 48px -12px rgb(92 64 51 / 0.25), 0 2px 6px rgb(92 64 51 / 0.08)",
  },
  // Finger-sized controls (44px) on touch screens and narrow viewports.
  adaptations: {
    rules: [
      {
        when: { pointer: "coarse" },
        value: { tokens: { ...typeTokens, "--size-element-sm": "40px", "--size-element-md": "44px", "--size-element-lg": "52px" } },
      },
      {
        when: { width: { below: "sm" } },
        value: { tokens: { "--size-element-sm": "40px", "--size-element-md": "44px", "--size-element-lg": "52px" } },
      },
    ],
  },
  components: {
    // Headings: the soft optical axis of Fraunces reads warm, not bookish.
    heading: {
      base: { fontVariationSettings: '"SOFT" 100, "WONK" 0', letterSpacing: "-0.01em" },
    },
    // Choice chips (match preference, music): pills that wrap, tinted when picked.
    "toggle-button-group": {
      base: { flexWrap: "wrap", gap: "0.5rem" },
    },
    // (The state key is written 'isPressed:true': in 0.7.22 a bare 'isPressed'
    // compiles to [data-is-pressed="isPressed"], which never matches.)
    "toggle-button": {
      base: {
        borderRadius: "var(--radius-full)",
        minHeight: "44px",
        paddingInline: "1rem",
        backgroundColor: "#ffffff",
        borderWidth: "1px",
        borderStyle: "solid",
        borderColor: chipEdge,
      },
      "isPressed:true": {
        backgroundColor: blush,
        color: roseInk,
        borderColor: roseLine,
        fontWeight: "var(--font-weight-semibold)",
      },
    },
    // Whole rows are the tap target for radios and the music disclosure.
    "radio-list-item": {
      base: { minHeight: "44px" },
    },
    "collapsible-trigger": {
      base: { minHeight: "44px" },
    },
    button: {
      base: { minHeight: "44px" },
      "size:lg": { minHeight: "52px", paddingInline: "1.75rem" },
    },
  },
});
