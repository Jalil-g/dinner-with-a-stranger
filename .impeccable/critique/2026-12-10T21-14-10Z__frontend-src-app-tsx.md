---
target: frontend/src/App.tsx
total_score: 23
max_score: 40
na_heuristics: 
p0_count: 0
p1_count: 4
target_identity: "file:/Users/jaliljabbarli/Code_Repos/dinner-with-a-stranger/frontend/src/App.tsx"
target_fingerprint: "sha256:b9fb48b3e9451dee402564a6bc62257ecf5e7b46e43d0e2d1d5c8f33143960e8"
target_path: /Users/jaliljabbarli/Code_Repos/dinner-with-a-stranger/frontend/src/App.tsx
timestamp: 2026-12-10T21-14-10Z
slug: frontend-src-app-tsx
---
Method: dual-agent (A: design-review subagent · B: detector + browser subagent)

## Design Health Score

| # | Heuristic | Score | Key Issue |
|---|-----------|-------|-----------|
| 1 | Visibility of System Status | 2 | No sense of form length (2.4 phone screens in a box); "Submitting…" only feedback |
| 2 | Match System / Real World | 3 | Plain, honest copy; "Tap to start" on desktop; "Group size 2/4" unexplained; organisers/organizers mixed |
| 3 | User Control and Freedom | 2 | Escape/backdrop discard all answers; no top close; Cancel 1800px down |
| 4 | Consistency and Standards | 2 | Accidental black borders vs hairline chips; rose = action, selection and error; h1 then h3 |
| 5 | Error Prevention | 2 | Free-typed year despite GRAD_YEARS; comma-syntax interests |
| 6 | Recognition Rather Than Recall | 3 | Chips visible; seating hint adapts; interests need recall + syntax |
| 7 | Flexibility and Efficiency | 2 | Slow 22-genre picker on phone |
| 8 | Aesthetic and Minimalist Design | 2 | Black borders, boxed icon cards, wall of genre chips, heavy privacy box |
| 9 | Error Recovery | 3 | Specific inline messages, focus to first invalid; summary at bottom names nothing; raw "Failed to fetch" |
| 10 | Help and Documentation | 2 | No retention, removal route, organiser identity or timeline |
| **Total** | | **23/40** | **Acceptable** |

## Design Specificity Verdict

LLM: half-authored. The top-down round table is the one ownable element, and it is misused as a disguised, endlessly floating button. Gradient word, three icon cards (with a meaningless clock icon), cream wash and a flat 13-field modal form are category-interchangeable. Accidental black borders make it look unfinished.

Detector (CLI, 3 findings): gradient-text Hero.tsx:16; gray-on-color ToggleChip.tsx:25 (false positive: rose-50 is hover-only); design-system-font-size ThankYouModal.tsx:48 (advisory, emoji size). In-page (all 4 views): gradient-text, shape-assembled-illustration (partial false positive: the table is deliberate brand art), 26 gray-on-color (false positives, hover only), low-contrast Submit (white on #ff2056, 3.8:1, real), nested-cards (privacy box in modal, real), skipped-heading h1 to h3 (real). Agreement: both flag the gradient word, the black borders/boxy cards and the contrast/hierarchy problems; the detector alone caught the 3.8:1 Submit contrast.

Measured: 0 buttons/links on landing; focus stays on the SVG after opening; Tab 40 escapes the dialog; body scroll not locked; all borders rgb(0,0,0); chips 34px, checkbox 13x16px.

## Overall Impression

Warm intent, honest copy, solid validation; let down by a hidden CTA, a long ungrouped form, trust arriving after the sensitive questions, and an inaccessible dialog. Biggest opportunity: one obvious button, a short three-part form with privacy at the point of asking, and the table as art rather than control.

## What's Working
- The round-table illustration: specific, warm, maps onto the 2-or-4 choice.
- Honest copy and an excellent adaptive seating hint.
- One shared schema: specific inline errors, focus to first invalid field, answers kept on error.

## Priority Issues
- **[P1] No real call to action.** Fix: primary Button under the subhead, above the fold at 390x844, plus a one-line trust note; table decorative, float off under reduced motion. Command: layout, clarify.
- **[P1] Form too long, wrong order.** Fix: three labelled sections (About you / Who you'd like to meet / Conversation starters); year as a select from GRAD_YEARS; interests as a token input; group size with meaning; music optional and collapsed; sticky footer with Submit; full-height on phone. Command: distill, layout, adapt.
- **[P1] Trust after the sensitive ask; incomplete privacy note.** Fix: privacy line inside the gender/preference group; full note above consent as quiet text with contact, removal and retention placeholders; trust line on landing; one spelling. Command: clarify.
- **[P1] Dialog control and accessibility.** Fix: Astryx Dialog (initial focus, trap, return focus), header close button, keep answers when closed, 44px targets. Command: harden, adapt.
- **[P2] Generic visual language; meanings conflated.** Fix: drop gradient text (weight/italic instead); steps as a compact sequence without boxes; hairline borders; distinct error colour; no emoji in heading; on-brand drawn celebration skipped under reduced motion; error summary that counts and names fields. Command: quieter, polish.

## Persona Red Flags
- Casey (phone, distracted): CTA below the fold and moving; Submit at the very end; backdrop tap wipes answers; numeric keypad for year; commas for interests; 34px chips.
- Jordan (first-timer): illustration not read as a button; "Group size" of what; empty bio box; no timeline after success.
- Sam (keyboard/screen reader): SVG g as entry; focus outside dialog; Tab escapes; 12px red-on-red errors; motion ignores reduced-motion.
- Noor (cautious queer student): asked gender and preferences before learning who sees them; no retention or deletion; organisers unnamed.

## Minor Observations
- Dead band under the table on desktop; heavy black footer rule; Cancel outweighs its role; two chip radii; emoji burst can cover Done.

## Questions to Consider
- Could the table become the group-size control (2 or 4 chairs)?
- Which fields do organisers actually use when pairing by hand?
- Above the fold: one sentence of what happens, one of who sees your answers, one button. Do the step cards still earn their space?
