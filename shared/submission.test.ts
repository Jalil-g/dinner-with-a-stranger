import { describe, expect, it } from "vitest";
import {
  canShareTable,
  GRAD_YEAR_MAX,
  GRAD_YEAR_MIN,
  GRAD_YEARS,
  LIMITS,
  MUSIC_GENRES,
  submissionSchema,
  type SubmissionInput,
} from "./submission.js";

const valid: SubmissionInput = {
  email: "ada@example.edu",
  name: "Ada Lovelace",
  program: "Mathematics",
  gradYear: GRAD_YEAR_MIN + 1,
  interests: ["chess"],
  bio: "I like long dinners.",
  gender: "Woman",
  matchPreference: ["Anyone"],
  groupSize: 2,
  consent: true,
};

function parse(overrides: Record<string, unknown> = {}) {
  return submissionSchema.safeParse({ ...valid, ...overrides });
}

function fieldErrors(overrides: Record<string, unknown>) {
  const result = parse(overrides);
  expect(result.success).toBe(false);
  return result.success ? {} : result.error.flatten().fieldErrors;
}

describe("submissionSchema", () => {
  it("accepts a valid minimal submission and fills defaults", () => {
    const result = parse();
    expect(result.success).toBe(true);
    if (!result.success) return;
    expect(result.data.diet).toBeNull();
    expect(result.data.musicGenres).toEqual([]);
  });

  it.each(["email", "name", "program", "gradYear", "interests", "bio", "gender", "matchPreference", "groupSize", "consent"])(
    "rejects a submission without %s",
    (field) => {
      const input: Record<string, unknown> = { ...valid };
      delete input[field];
      const result = submissionSchema.safeParse(input);
      expect(result.success).toBe(false);
      if (!result.success) expect(Object.keys(result.error.flatten().fieldErrors)).toEqual([field]);
    },
  );

  it("rejects blank required text after trimming", () => {
    expect(fieldErrors({ name: "   " }).name).toEqual(["Enter your name"]);
  });

  it("trims and lower-cases the email", () => {
    const result = parse({ email: "  Ada@Example.EDU " });
    expect(result.success && result.data.email).toBe("ada@example.edu");
  });

  it("rejects an invalid email", () => {
    expect(fieldErrors({ email: "not-an-email" }).email).toEqual(["Enter a valid email address"]);
  });

  it("trims and de-duplicates interests", () => {
    const result = parse({ interests: [" chess ", "chess", "hiking"] });
    expect(result.success && result.data.interests).toEqual(["chess", "hiking"]);
  });

  it("rejects too many interests and over-long ones", () => {
    expect(fieldErrors({ interests: Array.from({ length: LIMITS.interests + 1 }, (_, i) => `i${i}`) }).interests).toBeDefined();
    expect(fieldErrors({ interests: ["x".repeat(LIMITS.tag + 1)] }).interests).toBeDefined();
  });

  it("stores an empty diet as null and trims a real one", () => {
    const empty = parse({ diet: "" });
    expect(empty.success && empty.data.diet).toBeNull();
    const halal = parse({ diet: " halal " });
    expect(halal.success && halal.data.diet).toBe("halal");
  });

  it("makes Anyone exclusive", () => {
    const result = parse({ matchPreference: ["Woman", "Anyone"] });
    expect(result.success && result.data.matchPreference).toEqual(["Anyone"]);
  });

  it("de-duplicates specific preferences", () => {
    const result = parse({ matchPreference: ["Woman", "Woman", "Non-binary"] });
    expect(result.success && result.data.matchPreference).toEqual(["Woman", "Non-binary"]);
  });

  it("rejects an empty preference list and unknown options", () => {
    expect(fieldErrors({ matchPreference: [] }).matchPreference).toEqual(["Pick at least one option, or Anyone"]);
    expect(fieldErrors({ matchPreference: ["Same sex"] }).matchPreference).toBeDefined();
  });

  it("rejects an unknown gender", () => {
    expect(fieldErrors({ gender: "Male" }).gender).toEqual(["Choose your gender"]);
  });

  it("rejects group size 3", () => {
    expect(fieldErrors({ groupSize: 3 }).groupSize).toEqual(["Pick a group size"]);
  });

  it("rejects consent: false", () => {
    expect(fieldErrors({ consent: false }).consent).toEqual(["Tick this box to agree before signing up"]);
  });

  it("only accepts genres from the list, de-duplicated", () => {
    expect(fieldErrors({ musicGenres: ["Polka"] }).musicGenres).toBeDefined();
    const result = parse({ musicGenres: ["Jazz", "Jazz", "Pop"] });
    expect(result.success && result.data.musicGenres).toEqual(["Jazz", "Pop"]);
    expect(LIMITS.musicGenres).toBe(MUSIC_GENRES.length);
  });

  it("limits graduation year to last year through eight years ahead", () => {
    const thisYear = new Date().getFullYear();
    expect(GRAD_YEAR_MIN).toBe(thisYear - 1);
    expect(GRAD_YEAR_MAX).toBe(thisYear + 8);
    expect(GRAD_YEARS).toHaveLength(10);
    expect(parse({ gradYear: GRAD_YEAR_MIN }).success).toBe(true);
    expect(parse({ gradYear: GRAD_YEAR_MAX }).success).toBe(true);
    expect(fieldErrors({ gradYear: GRAD_YEAR_MIN - 1 }).gradYear).toBeDefined();
    expect(fieldErrors({ gradYear: GRAD_YEAR_MAX + 1 }).gradYear).toBeDefined();
    expect(fieldErrors({ gradYear: 1900 }).gradYear).toBeDefined();
    expect(fieldErrors({ gradYear: GRAD_YEAR_MIN + 0.5 }).gradYear).toBeDefined();
  });

  it("caps the bio length", () => {
    expect(fieldErrors({ bio: "x".repeat(LIMITS.bio + 1) }).bio).toBeDefined();
  });

  it("strips unknown keys such as id or createdAt", () => {
    const result = parse({ id: "x", createdAt: "2020-01-01", bioEmbedding: [1] });
    expect(result.success).toBe(true);
    if (result.success) expect(Object.keys(result.data)).not.toContain("id");
  });

  it("accepts Prefer not to say with a specific preference (the preference is honoured)", () => {
    const result = parse({ gender: "Prefer not to say", matchPreference: ["Man"] });
    expect(result.success && result.data.matchPreference).toEqual(["Man"]);
  });
});

describe("canShareTable", () => {
  type P = Parameters<typeof canShareTable>[0];
  const person = (gender: P["gender"], ...matchPreference: P["matchPreference"]): P => ({ gender, matchPreference });

  it("seats two people who both picked Anyone", () => {
    expect(canShareTable(person("Woman", "Anyone"), person("Man", "Anyone"))).toBe(true);
  });

  it("requires the preference to be mutual", () => {
    const a = person("Woman", "Man");
    expect(canShareTable(a, person("Man", "Woman"))).toBe(true);
    expect(canShareTable(a, person("Man", "Man"))).toBe(false);
    expect(canShareTable(person("Man", "Man"), a)).toBe(false);
  });

  it("supports several specific preferences", () => {
    expect(canShareTable(person("Non-binary", "Woman", "Non-binary"), person("Woman", "Non-binary"))).toBe(true);
  });

  it("seats Prefer not to say only with people who picked Anyone", () => {
    const quiet = person("Prefer not to say", "Anyone");
    expect(canShareTable(quiet, person("Man", "Anyone"))).toBe(true);
    expect(canShareTable(quiet, person("Man", "Man", "Woman", "Non-binary"))).toBe(false);
  });

  it("still honours the preference of someone who chose Prefer not to say", () => {
    const quiet = person("Prefer not to say", "Woman");
    expect(canShareTable(quiet, person("Woman", "Anyone"))).toBe(true);
    expect(canShareTable(quiet, person("Man", "Anyone"))).toBe(false);
  });

  it("is symmetric", () => {
    const people = [
      person("Woman", "Anyone"),
      person("Man", "Woman"),
      person("Non-binary", "Non-binary", "Woman"),
      person("Prefer not to say", "Anyone"),
      person("Prefer not to say", "Man"),
    ];
    for (const a of people) for (const b of people) expect(canShareTable(a, b)).toBe(canShareTable(b, a));
  });
});
