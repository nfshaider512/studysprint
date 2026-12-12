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
  startStudySession,
} from "@/domain/session";
import type { StudyCard } from "@/server/service";
import { recordAnswerAction } from "./actions";

export function StudySession({ deckId, cards }: { deckId: string; cards: StudyCard[] }) {
  // The order is fixed here, once, for the whole session.
  const [session, setSession] = useState(() => startStudySession(cards));
  const [error, setError] = useState<string | null>(null);
  const [saving, startSaving] = useTransition();

  if (isComplete(session)) {
    return (
      <section className="flex flex-col gap-3">
        <h2 className="text-2xl font-semibold">Session complete</h2>
        <Link href={`/decks/${deckId}`} className="self-start underline">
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
    <section className="flex flex-col gap-4" aria-live="polite">
      <p className="text-gray-600">
        Card {current} of {total}
      </p>
      <div className="flex flex-col gap-3 rounded border border-gray-300 px-4 py-6">
        <p className="text-xl font-medium break-words">{card.front}</p>
        {session.revealed && <p className="text-xl break-words text-gray-700">{card.back}</p>}
      </div>
      {!session.revealed ? (
        <button
          type="button"
          onClick={() => setSession(reveal)}
          className="self-start rounded bg-gray-900 px-4 py-2 text-white"
        >
          Show answer
        </button>
      ) : (
        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => answer("correct")}
            disabled={saving}
            className="rounded bg-gray-900 px-4 py-2 text-white disabled:opacity-50"
          >
            Got it
          </button>
          <button
            type="button"
            onClick={() => answer("incorrect")}
            disabled={saving}
            className="rounded border border-gray-900 px-4 py-2 disabled:opacity-50"
          >
            Missed it
          </button>
        </div>
      )}
      {error && (
        <p role="alert" className="text-red-700">
          {error}
        </p>
      )}
    </section>
  );
}
