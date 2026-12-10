import { Button } from "@astryxdesign/core/Button";
import { Dialog, DialogHeader } from "@astryxdesign/core/Dialog";
import { Text } from "@astryxdesign/core/Text";

// A small celebration in the table's palette: drawn shapes, not emoji.
// Only rendered when the visitor hasn't asked for reduced motion.
const PIECES = [
  { left: "8%", delay: 0, color: "#e11d48", shape: "dot", drift: -18, spin: 160 },
  { left: "18%", delay: 140, color: "#f59e0b", shape: "bar", drift: 22, spin: 240 },
  { left: "29%", delay: 60, color: "#fda4af", shape: "plate", drift: -10, spin: 90 },
  { left: "41%", delay: 220, color: "#f7caa7", shape: "dot", drift: 16, spin: 200 },
  { left: "53%", delay: 100, color: "#e11d48", shape: "bar", drift: -24, spin: 300 },
  { left: "64%", delay: 260, color: "#fbbf24", shape: "plate", drift: 12, spin: 120 },
  { left: "75%", delay: 30, color: "#fda4af", shape: "bar", drift: -14, spin: 220 },
  { left: "86%", delay: 180, color: "#f59e0b", shape: "dot", drift: 20, spin: 180 },
  { left: "93%", delay: 300, color: "#e11d48", shape: "plate", drift: -8, spin: 140 },
] as const;

export default function ThankYouDialog({ onClose }: { onClose: () => void }) {
  return (
    <Dialog isOpen onOpenChange={(open) => !open && onClose()} purpose="info" width={440} padding={0}>
      <div className="relative overflow-hidden px-6 pt-7 pb-6 sm:px-8">
        {/* candle glow behind the text */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-[radial-gradient(70%_100%_at_50%_0%,#ffe4e6_0%,#fff0dc_45%,transparent_100%)]"
        />
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-full motion-reduce:hidden">
          {PIECES.map((p, i) => (
            <span
              key={i}
              className="absolute bottom-0 block"
              style={
                {
                  left: p.left,
                  width: p.shape === "bar" ? 6 : 10,
                  height: p.shape === "bar" ? 14 : 10,
                  borderRadius: p.shape === "bar" ? 3 : 999,
                  background: p.shape === "plate" ? "transparent" : p.color,
                  border: p.shape === "plate" ? `2.5px solid ${p.color}` : undefined,
                  opacity: 0,
                  animation: `confetti-rise 1600ms cubic-bezier(0.16, 1, 0.3, 1) ${p.delay}ms forwards`,
                  "--drift": `${p.drift}px`,
                  "--spin": `${p.spin}deg`,
                } as React.CSSProperties
              }
            />
          ))}
        </div>

        <div className="relative flex flex-col gap-4">
          <DialogHeader title="You're on the list" hasDivider={false} />
          <Text as="p" color="secondary" textWrap="pretty">
            The organizers pair people by hand. When you're seated, you'll get an email introducing you to your
            dinner group.
          </Text>
          <Text as="p" type="supporting" color="secondary" textWrap="pretty">
            Signed up before with this email? Then we've kept your first answers.
          </Text>
          <div className="flex justify-end pt-2">
            <Button variant="primary" label="Done" onClick={onClose} />
          </div>
        </div>
      </div>
    </Dialog>
  );
}
