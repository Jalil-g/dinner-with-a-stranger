import { useId, useMemo, useRef, useState, type FormEvent, type ReactNode } from "react";
import {
  GENDERS,
  GRAD_YEARS,
  HONEYPOT_FIELD,
  LIMITS,
  MATCH_PREFERENCES,
  MUSIC_GENRES,
  submissionSchema,
  type Gender,
  type MatchPreference,
  type MusicGenre,
  type SubmissionFieldErrors,
} from "@dws/shared";
import { Banner } from "@astryxdesign/core/Banner";
import { Button } from "@astryxdesign/core/Button";
import { CheckboxInput } from "@astryxdesign/core/CheckboxInput";
import { Collapsible } from "@astryxdesign/core/Collapsible";
import { Dialog, DialogHeader } from "@astryxdesign/core/Dialog";
import { Field } from "@astryxdesign/core/Field";
import { Heading } from "@astryxdesign/core/Heading";
import { useMediaQuery } from "@astryxdesign/core/hooks";
import { RadioList, RadioListItem } from "@astryxdesign/core/RadioList";
import { SegmentedControl, SegmentedControlItem } from "@astryxdesign/core/SegmentedControl";
import { Selector } from "@astryxdesign/core/Selector";
import { Text } from "@astryxdesign/core/Text";
import { TextArea } from "@astryxdesign/core/TextArea";
import { TextInput } from "@astryxdesign/core/TextInput";
import { ToggleButton, ToggleButtonGroup } from "@astryxdesign/core/ToggleButton";
import { Tokenizer } from "@astryxdesign/core/Tokenizer";
import type { SearchableItem, SearchSource } from "@astryxdesign/core/Typeahead";
import { MATCH_PREFERENCE_LABELS } from "../constants";
import { ApiError, submitSignup } from "../lib/api";
import { CONTACT_EMAIL, ORGANIZERS, RETENTION } from "../privacy";
import {
  FIELD_LABELS,
  nextMatchPreference,
  toSubmissionInput,
  type FieldName,
  type SignupDraft,
} from "../signupForm";

// Suggestions only: anything typed can be added as an interest.
const INTEREST_SUGGESTIONS = [
  "Cooking", "Baking", "Board games", "Video games", "Films", "Books", "Hiking", "Running",
  "Climbing", "Cycling", "Yoga", "Dance", "Photography", "Drawing", "Travel", "Languages",
  "Coffee", "Live music", "Theatre", "Volunteering", "Startups", "Politics", "Science", "Anime",
].map((label) => ({ id: label.toLowerCase(), label }));

const interestSource: SearchSource<SearchableItem> = {
  search: (query) => {
    const q = query.trim().toLowerCase();
    return INTEREST_SUGGESTIONS.filter((item) => item.label.toLowerCase().includes(q));
  },
  bootstrap: () => INTEREST_SUGGESTIONS.slice(0, 8),
};

const GRAD_YEAR_OPTIONS = GRAD_YEARS.map((year) => String(year));

type Props = {
  isOpen: boolean;
  draft: SignupDraft;
  onDraftChange: (update: (draft: SignupDraft) => SignupDraft) => void;
  onClose: () => void;
  onSuccess: () => void;
};

export default function SignupDialog({ isOpen, draft, onDraftChange, onClose, onSuccess }: Props) {
  const isPhone = useMediaQuery("(max-width: 639px)");
  const formRef = useRef<HTMLFormElement>(null);
  const summaryRef = useRef<HTMLDivElement>(null);
  const [fieldErrors, setFieldErrors] = useState<SubmissionFieldErrors>({});
  const [requestError, setRequestError] = useState<string | null>(null);
  const [isSubmitting, setSubmitting] = useState(false);
  // Text typed into Interests but not yet turned into a token with Enter.
  const [pendingInterest, setPendingInterest] = useState("");
  const ids = { matchPref: useId(), groupSize: useId(), music: useId() };

  const errorFor = (name: FieldName) => fieldErrors[name]?.[0];
  const status = (name: FieldName) => {
    const message = errorFor(name);
    return message ? { type: "error" as const, message } : undefined;
  };
  const invalidFields = (Object.keys(FIELD_LABELS) as FieldName[]).filter((name) => errorFor(name));

  function set<K extends keyof SignupDraft>(key: K, value: SignupDraft[K]) {
    onDraftChange((prev) => ({ ...prev, [key]: value }));
    if (key in fieldErrors) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[key as FieldName];
        return next;
      });
    }
  }

  function showFieldErrors(errors: SubmissionFieldErrors) {
    setFieldErrors(errors);
    // After render, take focus to the first field that needs attention.
    requestAnimationFrame(() => {
      const target = formRef.current?.querySelector<HTMLElement>(
        '[aria-invalid="true"], [data-invalid="true"] input, [data-invalid="true"] button',
      );
      target?.focus();
      target?.scrollIntoView({ block: "center" });
    });
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (isSubmitting) return;
    setRequestError(null);

    // Someone who typed an interest and went straight to "Sign me up" meant it.
    let current = draft;
    const pending = pendingInterest.trim();
    if (pending && !draft.interests.some((i) => i.toLowerCase() === pending.toLowerCase())) {
      current = { ...draft, interests: [...draft.interests, pending] };
      onDraftChange(() => current);
    }

    // The same schema the API uses, so problems show up before anything is sent.
    const result = submissionSchema.safeParse(toSubmissionInput(current));
    if (!result.success) return showFieldErrors(result.error.flatten().fieldErrors);

    setFieldErrors({});
    setSubmitting(true);
    try {
      await submitSignup(result.data, current.honeypot);
      onSuccess();
    } catch (err) {
      if (err instanceof ApiError && Object.keys(err.fieldErrors).length > 0) {
        showFieldErrors(err.fieldErrors);
      } else {
        setRequestError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
        requestAnimationFrame(() => summaryRef.current?.scrollIntoView({ block: "nearest" }));
      }
    } finally {
      setSubmitting(false);
    }
  }

  const seatingHint =
    draft.gender === "Prefer not to say"
      ? "We'll respect who you'd like to meet. Because you'd rather not share your gender, you can only be seated with people who picked Anyone."
      : "You'll only be seated with people whose answer here includes you too.";

  const tokens = useMemo(
    () => draft.interests.map((label) => ({ id: label.toLowerCase(), label })),
    [draft.interests],
  );

  return (
    <Dialog
      isOpen={isOpen}
      onOpenChange={(open) => !open && onClose()}
      purpose="form"
      width={640}
      maxHeight="min(92dvh, 56rem)"
      variant={isPhone ? "fullscreen" : "standard"}
      padding={0}
    >
      <form ref={formRef} onSubmit={handleSubmit} noValidate className="flex max-h-[inherit] min-h-0 flex-col">
        <div className="shrink-0 border-b border-[var(--color-border)] px-5 pt-5 pb-4 sm:px-8 sm:pt-7">
          <DialogHeader
            title="Save me a seat"
            subtitle="Only the organizers see your answers."
            onOpenChange={(open) => !open && onClose()}
            hasDivider={false}
          />
        </div>

        <div className="flex min-h-0 flex-1 flex-col gap-8 overflow-y-auto overscroll-contain px-5 pt-6 pb-8 sm:px-8">
          <div ref={summaryRef} aria-live="polite" className="empty:hidden">
            {requestError ? (
              <Banner status="error" title={requestError} collapsible={false} />
            ) : invalidFields.length > 0 ? (
              <Banner
                status="error"
                title={
                  invalidFields.length === 1
                    ? "One answer needs a look"
                    : `${invalidFields.length} answers need a look`
                }
                description={`Check ${formatList(invalidFields.map((name) => FIELD_LABELS[name]))}.`}
                collapsible={false}
              />
            ) : null}
          </div>

          <FormSection title="About you">
            <div className="grid gap-x-4 gap-y-5 sm:grid-cols-2">
              <TextInput
                label="School email"
                type="email"
                value={draft.email}
                onChange={(v) => set("email", v)}
                htmlName="email"
                autoComplete="email"
                inputMode="email"
                autoCapitalize="none"
                isRequired
                status={status("email")}
              />
              <TextInput
                label="Your name"
                value={draft.name}
                onChange={(v) => set("name", v)}
                htmlName="name"
                autoComplete="name"
                isRequired
                status={status("name")}
              />
              <TextInput
                label="Program or major"
                value={draft.program}
                onChange={(v) => set("program", v)}
                htmlName="program"
                isRequired
                status={status("program")}
              />
              <Selector
                label="Graduation year"
                options={GRAD_YEAR_OPTIONS}
                value={draft.gradYear ?? undefined}
                onChange={(v) => set("gradYear", v)}
                placeholder="Choose a year"
                presentation="adaptive"
                isRequired
                status={status("gradYear")}
              />
            </div>
          </FormSection>

          <FormSection
            title="Who you'd like to meet"
            note="Your gender and this answer are only used to respect everyone's seating preferences. Nobody else sees them."
          >
            <RadioList
              label="Your gender"
              value={draft.gender}
              onChange={(v) => set("gender", v as Gender)}
              orientation={isPhone ? "vertical" : "horizontal"}
              isRequired
              status={status("gender")}
            >
              {GENDERS.map((g) => (
                <RadioListItem key={g} value={g} label={g} />
              ))}
            </RadioList>

            <Field
              label="I'd like to have dinner with"
              inputID={ids.matchPref}
              isGroupLabel
              labelID={`${ids.matchPref}-label`}
              description="Pick everyone you'd be happy to sit with."
              isRequired
              status={status("matchPreference")}
              data-invalid={errorFor("matchPreference") ? "true" : undefined}
            >
              <ToggleButtonGroup
                label="I'd like to have dinner with"
                type="multiple"
                value={draft.matchPreference}
                onChange={(v) =>
                  set("matchPreference", nextMatchPreference(draft.matchPreference, (v ?? []) as MatchPreference[]))
                }
              >
                {MATCH_PREFERENCES.map((opt) => (
                  <ToggleButton key={opt} value={opt} label={MATCH_PREFERENCE_LABELS[opt]} />
                ))}
              </ToggleButtonGroup>
            </Field>
            <Text type="supporting" color="secondary" as="p" textWrap="pretty">
              {seatingHint}
            </Text>

            <Field label="Table size" inputID={ids.groupSize} isGroupLabel isRequired status={status("groupSize")}>
              <SegmentedControl
                label="Table size"
                value={draft.groupSize}
                onChange={(v) => set("groupSize", v as SignupDraft["groupSize"])}
                layout="fill"
                size="lg"
              >
                <SegmentedControlItem value="2" label="Just the two of us" />
                <SegmentedControlItem value="4" label="A table of four" />
              </SegmentedControl>
            </Field>
          </FormSection>

          <FormSection title="Conversation starters">
            <Tokenizer
              label="Interests"
              description="Pick from the list or type your own and press Enter."
              searchSource={interestSource}
              value={tokens}
              onChange={(items) => set("interests", items.map((item) => item.label))}
              onChangeQuery={setPendingInterest}
              hasCreate
              hasEntriesOnFocus
              maxEntries={LIMITS.interests}
              placeholder={draft.interests.length ? "" : "e.g. cooking, chess, live music"}
              isRequired
              status={status("interests")}
            />
            <TextArea
              label="A little about you"
              description="What could you happily talk about for an hour?"
              value={draft.bio}
              onChange={(v) => set("bio", v)}
              htmlName="bio"
              rows={4}
              maxLength={LIMITS.bio}
              isRequired
              status={status("bio")}
            />
            <TextInput
              label="Dietary needs"
              description="Vegetarian, halal, allergies: anything the table should know."
              value={draft.diet}
              onChange={(v) => set("diet", v)}
              htmlName="diet"
              isOptional
              status={status("diet")}
            />
            <Collapsible
              trigger={
                <Text type="label">
                  Music you like{" "}
                  <Text color="secondary" weight="normal">
                    (optional{draft.musicGenres.length ? `, ${draft.musicGenres.length} picked` : ""})
                  </Text>
                </Text>
              }
              defaultIsOpen={false}
            >
              <div className="pt-3">
                <ToggleButtonGroup
                  label="Music you like"
                  type="multiple"
                  value={draft.musicGenres}
                  onChange={(v) => set("musicGenres", (v ?? []) as MusicGenre[])}
                  size="sm"
                >
                  {MUSIC_GENRES.map((genre) => (
                    <ToggleButton key={genre} value={genre} label={genre} />
                  ))}
                </ToggleButtonGroup>
              </div>
            </Collapsible>
          </FormSection>

          <FormSection title="How we use your answers">
            <ul className="flex list-disc flex-col gap-1.5 pl-5 text-[var(--color-text-secondary)] marker:text-[var(--color-border-control)]">
              <PrivacyPoint>
                Only the organizers ({ORGANIZERS}) see your answers, and only to seat you at a dinner.
              </PrivacyPoint>
              <PrivacyPoint>
                Once you're seated, your dinner group gets your name and email so you can plan together.
              </PrivacyPoint>
              <PrivacyPoint>Your gender is only used to respect everyone's seating preferences.</PrivacyPoint>
              <PrivacyPoint>
                We keep your answers {RETENTION}, then delete them. To have them deleted sooner, email{" "}
                {CONTACT_EMAIL}.
              </PrivacyPoint>
              <PrivacyPoint>We never sell your answers or share them with anyone else.</PrivacyPoint>
            </ul>
            <CheckboxInput
              label="I agree to my answers being used as described above."
              value={draft.consent}
              onChange={(checked) => set("consent", checked)}
              htmlName="consent"
              isRequired
              status={errorFor("consent") ? { type: "error", message: errorFor("consent")! } : undefined}
            />
          </FormSection>

          {/* Honeypot: hidden from people (and from assistive tech), but bots
              tend to fill in every field. Deliberately not an Astryx component. */}
          <div aria-hidden="true" className="sr-only">
            <label htmlFor="dws-hp">Leave this empty</label>
            <input
              id="dws-hp"
              name={HONEYPOT_FIELD}
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={draft.honeypot}
              onChange={(e) => set("honeypot", e.target.value)}
            />
          </div>
        </div>

        <div className="flex shrink-0 items-center justify-end gap-3 border-t border-[var(--color-border)] bg-[var(--color-background-surface)] px-5 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:px-8 sm:py-4">
          <Button variant="ghost" label="Not now" onClick={onClose} />
          <span className="flex-1 sm:flex-none">
            <Button variant="primary" type="submit" label="Sign me up" isLoading={isSubmitting} width="100%" />
          </span>
        </div>
      </form>
    </Dialog>
  );
}

function FormSection({ title, note, children }: { title: string; note?: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-5">
      <div className="flex flex-col gap-1">
        <Heading level={3}>{title}</Heading>
        {note && (
          <Text type="supporting" color="secondary" as="p" textWrap="pretty">
            {note}
          </Text>
        )}
      </div>
      {children}
    </section>
  );
}

function PrivacyPoint({ children }: { children: ReactNode }) {
  return (
    <li>
      <Text color="secondary">{children}</Text>
    </li>
  );
}

function formatList(items: string[]) {
  if (items.length <= 1) return items.join("");
  return `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}
