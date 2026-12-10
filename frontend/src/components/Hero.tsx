import type { Ref } from "react";
import { Mail, PenLine, UsersRound } from "lucide-react";
import { Button } from "@astryxdesign/core/Button";
import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { TableIllustration } from "./TableIllustration";

const STEPS = [
  {
    icon: PenLine,
    title: "Tell us about you",
    text: "A short form: what you're into, what you eat, and who you'd like to meet.",
  },
  {
    icon: UsersRound,
    title: "The organizers pair you up",
    text: "They read every signup and seat people by hand, respecting everyone's preferences.",
  },
  {
    icon: Mail,
    title: "Meet for dinner",
    text: "Your group gets an email introducing you, so you can pick a time and place together.",
  },
] as const;

export function Hero({
  ctaRef,
  onStart,
  onPreload,
}: {
  ctaRef: Ref<HTMLButtonElement>;
  onStart: () => void;
  onPreload: () => void;
}) {
  return (
    <>
      <section
        aria-labelledby="hero-title"
        className="mx-auto grid max-w-6xl items-center gap-x-12 gap-y-6 px-4 pt-10 pb-12 sm:px-6 sm:pt-16 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:pt-24 lg:pb-20"
      >
        <div className="hero-copy flex flex-col items-start gap-5 sm:gap-6">
          <Heading level={1} type="display-1" id="hero-title" textWrap="balance">
            Meet someone new over <em className="hero-accent">dinner</em>.
          </Heading>
          <Text type="large" as="p" color="secondary" weight="normal" textWrap="pretty" className="max-w-[34rem]">
            Sign up, tell us a little about yourself, and the organizers will seat you with fellow students
            you haven't met yet: just the two of you, or a table of four.
          </Text>
          <div className="flex flex-col items-start gap-3 pt-1" onPointerEnter={onPreload} onFocus={onPreload}>
            <Button ref={ctaRef} variant="primary" size="lg" label="Save me a seat" onClick={onStart} />
            <Text type="supporting" color="secondary">
              Only the organizers see your answers.
            </Text>
          </div>
        </div>

        <TableIllustration />
      </section>

      <section aria-labelledby="how-title" className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 lg:pb-24">
        <div className="border-t border-[var(--color-border)] pt-8 sm:pt-10">
          <Heading level={2} id="how-title">
            How it works
          </Heading>
          <ol className="mt-6 grid gap-6 sm:grid-cols-3 sm:gap-8">
            {STEPS.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex gap-4 sm:flex-col sm:gap-3">
                <span
                  aria-hidden="true"
                  className="grid size-10 shrink-0 place-items-center rounded-full bg-[var(--color-accent-muted)] text-[var(--color-text-accent)]"
                >
                  <Icon size={18} strokeWidth={2} />
                </span>
                <span className="flex flex-col gap-1">
                  <Heading level={3}>{title}</Heading>
                  <Text as="p" color="secondary" textWrap="pretty">
                    {text}
                  </Text>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
