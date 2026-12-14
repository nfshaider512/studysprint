"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useTransition } from "react";
import type { AnswerResult } from "@/domain/leitner";
import {
  advance,
  currentCard,
  isComplete,
  position,
  reveal,
  newSessionState,
} from "@/domain/session";
import type { StudyCard } from "@/server/service";
import {
  errorText,
  mutedText,
  studyPrimaryButton,
  studySecondaryButton,
  textLink,
} from "@/app/ui/styles";
import { recordAnswerAction } from "./actions";
import { saveAnswer } from "./save-answer";

export function StudySession({ deckId, cards }: { deckId: string; cards: StudyCard[] }) {
  // The order is fixed here, once, for the whole session.
  const [session, setSession] = useState(() => newSessionState(cards));
  const [error, setError] = useState<string | null>(null);
  const [saving, startSaving] = useTransition();

  // Next.js keeps a visited page alive but hidden (cacheComponents uses
  // React's <Activity>), and shows that same instance when it is opened
  // again. Effects re-run each time the page becomes visible, so this starts
  // a new session with the cards the server just sent whenever the student
  // comes back, instead of showing the old, finished one (FR5, L9).
  // refresh() after an answer re-renders without hiding the page, so it
  // doesn't restart anything and the order stays fixed (L7).
  const shownBefore = useRef(false);
  // Counts restarts, so a save that finishes after one can't move the new session on.
  const sessionNumber = useRef(0);
  useEffect(() => {
    if (shownBefore.current) {
      sessionNumber.current += 1;
      setSession(newSessionState(cards));
      setError(null);
    }
    shownBefore.current = true;
    // Only on becoming visible: a new cards prop mid-session must not restart it.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (isComplete(session)) {
    return (
      <section className="flex flex-col items-start gap-4" aria-live="polite">
        <CompleteTick />
        <h2 className="text-2xl font-bold">Session complete</h2>
        <Link href={`/decks/${deckId}`} className={textLink}>
          Back to the deck
        </Link>
      </section>
    );
  }

  const card = currentCard(session)!;
  const { current, total } = position(session);

  function answer(result: AnswerResult) {
    setError(null);
    const answeredIn = sessionNumber.current;
    startSaving(async () => {
      const saved = await saveAnswer(() => recordAnswerAction(card.id, result));
      if (answeredIn !== sessionNumber.current) return; // the session restarted meanwhile (L6)
      if (saved.ok) {
        setSession(advance);
      } else {
        setError(saved.error); // same card stays on screen for a retry
      }
    });
  }

  return (
    <section className="flex flex-col gap-5" aria-live="polite">
      <div className="flex flex-col gap-2">
        <p className={`${mutedText} font-bold`}>
          Card {current} of {total}
        </p>
        {/* The same figure as the text above, so screen readers skip it. */}
        <div className="h-1 overflow-hidden rounded-full bg-accent-tint" aria-hidden="true">
          <div
            className="h-full rounded-full bg-accent transition-[width] duration-500 ease-out motion-reduce:transition-none"
            style={{ width: `${(current / total) * 100}%` }}
          />
        </div>
      </div>
      {/* Keyed by card so each new card starts face up instead of flipping back. */}
      <FlashCard key={card.id} front={card.front} back={card.back} revealed={session.revealed} />
      {!session.revealed ? (
        <button
          type="button"
          onClick={() => setSession(reveal)}
          className={`${studyPrimaryButton} sm:self-start`}
        >
          Show answer
        </button>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:flex">
          <button
            type="button"
            onClick={() => answer("correct")}
            disabled={saving}
            className={`${studyPrimaryButton} sm:min-w-40`}
          >
            <span aria-hidden="true">✓</span>
            Got it
          </button>
          <button
            type="button"
            onClick={() => answer("incorrect")}
            disabled={saving}
            className={`${studySecondaryButton} sm:min-w-40`}
          >
            <span aria-hidden="true">↺</span>
            Missed it
          </button>
        </div>
      )}
      {error && (
        <p role="alert" className={errorText}>
          {error}
        </p>
      )}
    </section>
  );
}

// An index card: accent header rule, faint ruled lines, flips on reveal.
// Both faces share one grid cell, so the card is as tall as its longer side.
const cardFaceClasses =
  "col-start-1 row-start-1 flex flex-col rounded-lg border-t-4 border-accent bg-card px-6 py-9 shadow-[0_1px_0_#d8d3c7,0_8px_24px_-12px_#5b574f66] backface-hidden " +
  "bg-[linear-gradient(transparent_calc(100%-1px),var(--color-accent-tint)_1px)] bg-size-[100%_2.25rem] sm:px-10";

function FlashCard({ front, back, revealed }: { front: string; back: string; revealed: boolean }) {
  return (
    <div className={`perspective-distant ${revealed ? "animate-card-lift motion-reduce:animate-none" : ""}`}>
      <div
        className={`grid grid-cols-[minmax(0,1fr)] transition-transform duration-650 ease-card transform-3d motion-reduce:transition-none ${
          revealed ? "rotate-y-180" : ""
        }`}
      >
        <div className={cardFaceClasses} aria-hidden={revealed}>
          <p className="min-h-[6.75rem] text-2xl leading-9 font-bold break-words sm:min-h-[11.25rem] sm:text-3xl">
            {front}
          </p>
        </div>
        <div className={`${cardFaceClasses} rotate-y-180`} aria-hidden={!revealed}>
          {revealed && (
            <>
              <p className={`${mutedText} leading-9 break-words`}>{front}</p>
              <p className="text-2xl leading-9 break-words sm:text-3xl">{back}</p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

// A cobalt tick that draws itself once; with reduced motion it is simply shown.
function CompleteTick() {
  return (
    <svg viewBox="0 0 48 48" className="size-12 text-accent" fill="none" aria-hidden="true">
      <circle cx="24" cy="24" r="21" stroke="currentColor" strokeWidth="3" className="opacity-25" />
      <path
        d="M14 25 l7 7 l13 -15"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength={1}
        strokeDasharray="1"
        className="animate-draw motion-reduce:animate-none"
      />
    </svg>
  );
}
