import { z } from "zod";

// Single source of truth for the signup form, shared by frontend and backend.

export const GENDERS = ["Woman", "Man", "Non-binary", "Prefer not to say"] as const;
// Genders someone wants to be matched with, or "Anyone"
export const MATCH_PREFERENCES = ["Woman", "Man", "Non-binary", "Anyone"] as const;
export const GROUP_SIZES = [2, 4] as const;
export const MUSIC_GENRES = [
  "Pop", "Hip-Hop", "R&B", "Rock", "Indie",
  "Electronic", "House", "Techno",
  "Jazz", "Blues",
  "Classical",
  "K-Pop", "J-Pop",
  "Latin", "Reggaeton", "Afrobeats",
  "Country", "Folk",
  "Metal", "Punk",
  "Lo-fi", "Ambient",
] as const;

// Graduation year: from last year (recent grads) to eight years out.
// Evaluated when the module loads, so a long-running server picks up the new
// year on its next restart.
const THIS_YEAR = new Date().getFullYear();
export const GRAD_YEAR_MIN = THIS_YEAR - 1;
export const GRAD_YEAR_MAX = THIS_YEAR + 8;
export const GRAD_YEARS: readonly number[] = Array.from(
  { length: GRAD_YEAR_MAX - GRAD_YEAR_MIN + 1 },
  (_, i) => GRAD_YEAR_MIN + i,
);

export const LIMITS = {
  email: 254,
  name: 100,
  program: 100,
  diet: 100,
  bio: 1000,
  tag: 50, // length of one interest
  interests: 20,
  musicGenres: MUSIC_GENRES.length,
} as const;

// Bump this whenever the "How we use your info" note in the signup form
// changes. Each signup stores the version that was shown when it was made.
export const PRIVACY_NOTE_VERSION = 1;

// Name of the hidden bot-trap field. Deliberately not something an autofill
// profile or password manager would recognise (unlike "website" or "url").
export const HONEYPOT_FIELD = "dws_hp_field";

export type Gender = (typeof GENDERS)[number];
export type MatchPreference = (typeof MATCH_PREFERENCES)[number];
export type GroupSize = (typeof GROUP_SIZES)[number];
export type MusicGenre = (typeof MUSIC_GENRES)[number];

const requiredText = (max: number, emptyMessage: string) =>
  z
    .string({ required_error: emptyMessage })
    .trim()
    .min(1, emptyMessage)
    .max(max, `Keep this under ${max} characters`);

// Optional free-text field: trims, caps length, and stores "" as null.
const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max, `Keep this under ${max} characters`)
    .optional()
    .nullable()
    .transform((v) => v || null);

const tagList = (min: number, max: number, emptyMessage?: string) =>
  z
    .array(z.string().trim().min(1).max(LIMITS.tag, `Keep each one under ${LIMITS.tag} characters`), {
      required_error: emptyMessage,
    })
    .min(min, emptyMessage)
    .max(max, `Pick at most ${max}`)
    .transform((items) => [...new Set(items)]);

export const submissionSchema = z.object({
  email: z
    .string({ required_error: "Enter your email" })
    .trim()
    .toLowerCase()
    .min(1, "Enter your email")
    .email("Enter a valid email address")
    .max(LIMITS.email, `Keep this under ${LIMITS.email} characters`),
  name: requiredText(LIMITS.name, "Enter your name"),
  program: requiredText(LIMITS.program, "Enter your program or major"),
  gradYear: z
    .number({ required_error: "Choose your graduation year", invalid_type_error: "Choose your graduation year" })
    .int("Enter a whole year")
    .min(GRAD_YEAR_MIN, `Pick a year between ${GRAD_YEAR_MIN} and ${GRAD_YEAR_MAX}`)
    .max(GRAD_YEAR_MAX, `Pick a year between ${GRAD_YEAR_MIN} and ${GRAD_YEAR_MAX}`),
  interests: tagList(1, LIMITS.interests, "Add at least one interest"),
  diet: optionalText(LIMITS.diet),
  bio: requiredText(LIMITS.bio, "Write a sentence or two about yourself"),
  musicGenres: z
    .array(z.enum(MUSIC_GENRES, { errorMap: () => ({ message: "Pick genres from the list" }) }))
    .max(LIMITS.musicGenres)
    .default([])
    .transform((items) => [...new Set(items)]),
  gender: z.enum(GENDERS, { errorMap: () => ({ message: "Choose your gender" }) }),
  matchPreference: z
    .array(z.enum(MATCH_PREFERENCES), { required_error: "Pick at least one option" })
    .min(1, "Pick at least one option, or Anyone")
    // "Anyone" is exclusive
    .transform((prefs) => (prefs.includes("Anyone") ? ["Anyone" as const] : [...new Set(prefs)])),
  groupSize: z.union([z.literal(GROUP_SIZES[0]), z.literal(GROUP_SIZES[1])], {
    errorMap: () => ({ message: "Pick a group size" }),
  }),
  // Must tick the privacy note checkbox. The backend doesn't store it; createdAt records when.
  consent: z.literal(true, { errorMap: () => ({ message: "Tick this box to agree before signing up" }) }),
});

/** What the form sends (before trimming/normalizing). */
export type SubmissionInput = z.input<typeof submissionSchema>;
/** Validated, normalized submission. */
export type Submission = z.output<typeof submissionSchema>;
export type SubmissionFieldErrors = z.inferFlattenedErrors<typeof submissionSchema>["fieldErrors"];

/**
 * The seating rule organizers should follow when pairing people by hand
 * (there is no matching code yet). Two people may share a table only if each
 * one's preferences include the other:
 *
 * - "Anyone" includes everybody.
 * - A specific preference (e.g. ["Woman", "Non-binary"]) includes people of
 *   those genders.
 * - Someone who chose "Prefer not to say" is only included by "Anyone". Their
 *   own preferences still count, so they are seated only with people who
 *   picked "Anyone" AND whose gender they asked for.
 *
 * In a group of 4, every pair at the table must pass.
 */
export function canShareTable(
  a: Pick<Submission, "gender" | "matchPreference">,
  b: Pick<Submission, "gender" | "matchPreference">,
): boolean {
  const accepts = (prefs: readonly MatchPreference[], gender: Gender) =>
    prefs.includes("Anyone") || (gender !== "Prefer not to say" && prefs.includes(gender));
  return accepts(a.matchPreference, b.gender) && accepts(b.matchPreference, a.gender);
}
