import { lazy, Suspense, useRef, useState } from "react";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { EMPTY_DRAFT, type SignupDraft } from "./signupForm";

// The dialogs carry most of the form code; load them only when needed so the
// landing page stays light. Hovering or focusing the button starts the
// download early, so the dialog usually opens instantly.
const loadSignupDialog = () => import("./components/SignupDialog");
const SignupDialog = lazy(loadSignupDialog);
const ThankYouDialog = lazy(() => import("./components/ThankYouDialog"));

export default function App() {
  const [isSignupOpen, setSignupOpen] = useState(false);
  const [isThanksOpen, setThanksOpen] = useState(false);
  const [hasOpened, setHasOpened] = useState(false);
  const [draft, setDraft] = useState<SignupDraft>(EMPTY_DRAFT);
  const ctaRef = useRef<HTMLButtonElement>(null);

  function openSignup() {
    setHasOpened(true);
    setSignupOpen(true);
  }

  function returnFocusToCta() {
    // Native <dialog> restores focus to whatever opened it, which after the
    // thank-you is a button inside the closed signup dialog. Send it back to
    // the page's own button unless another dialog has taken it.
    requestAnimationFrame(() => {
      if (!document.activeElement?.closest("dialog[open]")) ctaRef.current?.focus();
    });
  }

  return (
    <div className="page-wash flex min-h-dvh flex-col">
      <main className="flex-1">
        <Hero ctaRef={ctaRef} onStart={openSignup} onPreload={loadSignupDialog} />
      </main>
      <Footer />

      <Suspense fallback={null}>
        {hasOpened && (
          <SignupDialog
            isOpen={isSignupOpen}
            draft={draft}
            onDraftChange={setDraft}
            onClose={() => {
              setSignupOpen(false);
              returnFocusToCta();
            }}
            onSuccess={() => {
              setSignupOpen(false);
              setDraft(EMPTY_DRAFT);
              setThanksOpen(true);
            }}
          />
        )}
        {isThanksOpen && (
          <ThankYouDialog
            onClose={() => {
              setThanksOpen(false);
              returnFocusToCta();
            }}
          />
        )}
      </Suspense>
    </div>
  );
}
