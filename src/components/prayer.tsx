"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import { nextStepUrl, prayerText } from "@/content/site";

type PrayerContextValue = {
  open: boolean;
  prayed: boolean;
  openPrayer: () => void;
  closePrayer: () => void;
  confirmPrayer: () => void;
};

const PrayerContext = createContext<PrayerContextValue | null>(null);

export function usePrayer() {
  const value = useContext(PrayerContext);
  if (!value) {
    throw new Error("usePrayer must be used within PrayerProvider");
  }
  return value;
}

export function PrayerProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [prayed, setPrayed] = useState(false);

  useEffect(() => {
    if (window.sessionStorage.getItem("whats666-prayed") === "1") {
      setPrayed(true);
    }
  }, []);

  const openPrayer = useCallback(() => setOpen(true), []);
  const closePrayer = useCallback(() => setOpen(false), []);
  const confirmPrayer = useCallback(() => {
    window.sessionStorage.setItem("whats666-prayed", "1");
    setPrayed(true);
  }, []);

  return (
    <PrayerContext.Provider
      value={{ open, prayed, openPrayer, closePrayer, confirmPrayer }}
    >
      {children}
    </PrayerContext.Provider>
  );
}

export function DecideButton({
  children,
  className = "angle-btn",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const { openPrayer } = usePrayer();
  return (
    <button type="button" className={className} onClick={openPrayer}>
      <span>{children}</span>
    </button>
  );
}

export function PrayerModal() {
  const { open, prayed, closePrayer, confirmPrayer } = usePrayer();
  const titleId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const openedAt = useRef(0);

  useEffect(() => {
    if (!open) return;
    openedAt.current = Date.now();
    const previous = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") closePrayer();
      if (event.key !== "Tab" || !panelRef.current) return;
      const focusable = panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])',
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    document.documentElement.classList.add("lock-scroll");
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.classList.remove("lock-scroll");
      previous?.focus();
    };
  }, [open, closePrayer]);

  if (!open) return null;

  return (
    <div className="modal-root">
      <button
        type="button"
        className="modal-backdrop"
        aria-label="Close prayer"
        onClick={closePrayer}
      />
      <div
        ref={panelRef}
        className="modal-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
      >
        <button
          ref={closeRef}
          type="button"
          className="modal-close"
          onClick={closePrayer}
        >
          Close
        </button>
        <p className="kicker">Your decision</p>
        {prayed ? (
          <>
            <h2 id={titleId}>Welcome to the family of God.</h2>
            <p className="modal-lead">
              You told Jesus you believe him. You asked him to forgive you and
              to lead you. He keeps his word. Tell someone you trust, open a
              Bible, and take a next step with people who will walk with you.
            </p>
            <a
              className="angle-btn"
              href={nextStepUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Continue at 1Billion.org</span>
            </a>
          </>
        ) : (
          <>
            <h2 id={titleId}>Today, I choose Jesus.</h2>
            <p className="modal-lead">
              Pray this aloud if you can. These words do not save you by
              themselves. Jesus does, when you mean them.
            </p>
            <blockquote className="prayer-block">
              <p>{prayerText}</p>
            </blockquote>
            <button
              type="button"
              className="angle-btn"
              onClick={() => {
                if (Date.now() - openedAt.current < 400) return;
                confirmPrayer();
              }}
            >
              <span>I prayed to follow Jesus</span>
            </button>
          </>
        )}
      </div>
    </div>
  );
}
