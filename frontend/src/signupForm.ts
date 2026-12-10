import type { Gender, GroupSize, MatchPreference, MusicGenre, SubmissionFieldErrors, SubmissionInput } from "@dws/shared";

// The form's answers. Held by App (not the dialog) so closing the dialog by
// accident never throws anything away.
export type SignupDraft = {
  email: string;
  name: string;
  program: string;
  gradYear: string | null;
  gender: Gender | "";
  matchPreference: MatchPreference[];
  groupSize: `${GroupSize}`;
  interests: string[];
  diet: string;
  musicGenres: MusicGenre[];
  bio: string;
  consent: boolean;
  honeypot: string;
};

export const EMPTY_DRAFT: SignupDraft = {
  email: "",
  name: "",
  program: "",
  gradYear: null,
  gender: "",
  matchPreference: ["Anyone"],
  groupSize: "2",
  interests: [],
  diet: "",
  musicGenres: [],
  bio: "",
  consent: false,
  honeypot: "",
};

export type FieldName = keyof SubmissionFieldErrors;

/** Labels used when listing what needs attention, in form order. */
export const FIELD_LABELS: Record<FieldName, string> = {
  email: "school email",
  name: "name",
  program: "program",
  gradYear: "graduation year",
  gender: "gender",
  matchPreference: "who you'd like to meet",
  groupSize: "table size",
  interests: "interests",
  diet: "dietary needs",
  musicGenres: "music",
  bio: "a little about you",
  consent: "the privacy agreement",
};

/** Shapes the draft into what the shared schema validates. */
export function toSubmissionInput(draft: SignupDraft): Omit<SubmissionInput, "gender"> & { gender: string } {
  return {
    email: draft.email,
    name: draft.name,
    program: draft.program,
    gradYear: draft.gradYear === null ? (undefined as unknown as number) : Number(draft.gradYear),
    gender: draft.gender,
    matchPreference: draft.matchPreference,
    groupSize: Number(draft.groupSize) as GroupSize,
    interests: draft.interests,
    diet: draft.diet,
    musicGenres: draft.musicGenres,
    bio: draft.bio,
    consent: draft.consent as true,
  };
}

/** "Anyone" is exclusive: picking it clears the rest, picking anything else clears it. */
export function nextMatchPreference(previous: MatchPreference[], next: MatchPreference[]): MatchPreference[] {
  const added = next.find((value) => !previous.includes(value));
  if (added === "Anyone") return ["Anyone"];
  return next.filter((value) => value !== "Anyone");
}
