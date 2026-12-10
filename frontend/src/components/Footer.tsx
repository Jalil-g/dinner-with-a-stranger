import { Text } from "@astryxdesign/core/Text";
import { CONTACT_EMAIL } from "../privacy";

export function Footer() {
  return (
    <footer className="border-t border-[var(--color-border)]">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-8 sm:flex-row sm:items-baseline sm:justify-between sm:px-6">
        <Text type="supporting" color="secondary">
          Built by students, for students who like good food and good conversation. Be kind, be curious.
        </Text>
        <Text type="supporting" color="secondary">
          Questions, or want your answers deleted? Email {CONTACT_EMAIL}.
        </Text>
      </div>
    </footer>
  );
}
