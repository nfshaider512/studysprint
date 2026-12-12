"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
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
import { errorText, mutedText, primaryButton } from "@/app/ui/styles";
import { recordAnswerAction } from "./actions";

export function StudySession({ deckId, cards }: { deckId: string; cards: StudyCard[] }) {
  // The order is fixed here, once, for the whole session.
  const [session, setSession] = useState(() => newSessionState(cards));
  const [error, setError] = useState<string | null>(null);
  const [saving, startSaving] = useTransition();

  if (isComplete(session)) {
    return (
      <section className="flex flex-col items-start gap-4" aria-live="polite">
        <h2 className="text-2xl font-bold">Session complete</h2>
        <p className={mutedText}>
          You went through all {cards.length} {cards.length === 1 ? "card" : "cards"}.
        </p>
        <Link href={`/decks/${deckId}`} className={primaryButton}>
          Back to the deck
        </Link>
      </section>
    );
  }

  const card = currentCard(session)!;
  const { current, total } = position(session);

  function answer(result: AnswerResult) {
    setError(null);
    startSaving(async () => {
      const saved = await recordAnswerAction(card.id, result);
      if (saved.ok) {
        setSession(advance);
      } else {
        setError(saved.error); // same card stays on screen for a retry
      }
    });
  }

  return (
    <section className="flex flex-col gap-5" aria-live="polite">
      <p className={`${mutedText} font-bold`}>
        Card {current} of {total}
      </p>
      {/* Keyed by card so each new card starts face up instead of flipping back. */}
      <FlashCard key={card.id} front={card.front} back={card.back} revealed={session.revealed} />
      {!session.revealed ? (
        <button
          type="button"
          onClick={() => setSession(reveal)}
          className={`${primaryButton} min-h-12 text-lg sm:self-start`}
        >
          Show answer
        </button>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:flex">
          <button
            type="button"
            onClick={() => answer("correct")}
            disabled={saving}
            className={`${primaryButton} min-h-12 gap-2 text-lg sm:min-w-40`}
          >
            <span aria-hidden="true">✓</span>
            Got it
          </button>
          <button
            type="button"
            onClick={() => answer("incorrect")}
            disabled={saving}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md border-2 border-ink bg-card px-5 py-2 text-lg font-bold text-ink disabled:opacity-60 sm:min-w-40"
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
const face =
  "col-start-1 row-start-1 flex flex-col rounded-lg border-t-4 border-accent bg-card px-6 py-9 shadow-[0_1px_0_#d8d3c7,0_8px_24px_-12px_#5b574f66] backface-hidden " +
  "bg-[linear-gradient(transparent_calc(100%-1px),var(--color-accent-tint)_1px)] bg-size-[100%_2.25rem] sm:px-10";

function FlashCard({ front, back, revealed }: { front: string; back: string; revealed: boolean }) {
  return (
    <div className="perspective-distant">
      <div
        className={`grid grid-cols-[minmax(0,1fr)] transition-transform duration-500 ease-out transform-3d motion-reduce:transition-none ${
          revealed ? "rotate-y-180" : ""
        }`}
      >
        <div className={face} aria-hidden={revealed}>
          <p className="min-h-[6.75rem] text-2xl leading-9 font-bold break-words sm:min-h-[11.25rem] sm:text-3xl">
            {front}
          </p>
        </div>
        <div className={`${face} rotate-y-180`} aria-hidden={!revealed}>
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
