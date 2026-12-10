import type { MatchPreference } from "@dws/shared";

// Form options (genres, genders, ...) and validation rules live in
// shared/submission.ts. This file only holds frontend display labels.

export const MATCH_PREFERENCE_LABELS: Record<MatchPreference, string> = {
  Woman: "Women",
  Man: "Men",
  "Non-binary": "Non-binary people",
  Anyone: "Anyone",
};
