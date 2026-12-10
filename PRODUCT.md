# Product

<!-- impeccable:product-schema 1 -->

> Written by `/impeccable init` without an interview: no question tool was available in the session that wrote it. Facts marked *(inferred)* come from the repository and an audit of it, not from the owner. Confirm or correct them, especially the open decisions at the end.

## Platform

web

## Users

- **Students who might want to meet someone new over dinner.** They arrive on a phone or laptop, decide in seconds whether this feels safe and worth it, and fill in a form of about ten questions. *(inferred: from the copy "Built by students for students" and the fields programme / graduation year)*
- Likely arrival routes: a link in a group chat or a poster QR code, so phone-first. *(inferred; open question for the owner)*
- **Organizers** (a small group of students) read the signups and pair people by hand. They are not users of this site's UI; they use the database directly (Prisma Studio).

## Product Purpose

Collect signups from students who want to be seated with a stranger for dinner, with enough information (interests, diet, music, gender and who they would like to meet, group size of 2 or 4) for organizers to pair people by hand and email each group.

Success: a student who lands on the page understands what happens, trusts it with their answers, and finishes the form in one sitting on a phone.

## Positioning

Small, human, student-run. People are paired by organizers who read every signup, not by an algorithm or an app with profiles and swiping. Nothing is public; nobody browses anybody.

## Operating Context

- One landing page with a single action (sign up), a form in a dialog, and a thank-you state.
- After signing up nothing else happens on the site. Organizers pair people offline and email the group.
- Sign-ups are likely to come in rushes (after a poster goes up or a message is shared), often from campus Wi-Fi.

## Capabilities and Constraints

- Works: collecting one signup per email, with validation in the browser and on the server from one shared schema.
- Does not exist: matching code, email sending, accounts, editing or withdrawing a signup through the site, an admin view. Copy must never imply any of these.
- A duplicate email gets the same success response as a new signup, so the thank-you message has to cover both cases.
- Removal requests are handled by an organizer running a script.
- Seating rule (the promise the form makes): two people share a table only if each one's preferences include the other; "Prefer not to say" is included only by "Anyone"; in a group of 4 every pair must pass.
- Not deployed yet.

## Brand Commitments

- Name: "Dinner With a Stranger".
- Identity in the current build: warm rose and amber on cream, a top-down illustration of a round table with four chairs, rounded friendly shapes, a small celebration on success. *(inferred as worth keeping; the owner has not confirmed which parts are fixed)*
- Voice: warm, plain, a little playful, never salesy. "Be kind, be curious."

## Evidence on Hand

- No testimonials, numbers of past dinners, photos, partner logos or press. Do not invent any.
- No live site and no real signup counts.

## Product Principles

1. **Say only what is true.** Describe what organizers actually do; no "smart matching".
2. **Earn trust before asking for sensitive answers.** Gender and who someone wants to meet can reveal orientation; say plainly who sees the answers, how long they are kept and how to get them removed.
3. **One clear action.** The page exists to get a student into the form; everything else supports that decision.
4. **Finishable on a phone in one go.** Short, forgiving, no data lost on a mistake.
5. **Warm, not cute.** Personality in details, not decoration that gets in the way.

## Accessibility & Inclusion

- Keyboard and screen-reader users must be able to open, complete and close the form (dialog focus management, labelled fields and groups, errors announced).
- Respect `prefers-reduced-motion`.
- Touch targets at least 44 px; legible at 390 px width.
- Gender options include Non-binary and Prefer not to say; keep the language neutral.

## Open decisions (owner)

- Who the organizers are, the contact address, and how long signups are kept (placeholders in the privacy note).
- Which school(s), and whether signups should be limited to school email domains.
- Whether real signups were ever collected.
- Hosting, and whether an email provider will be added (verification, intro emails).
