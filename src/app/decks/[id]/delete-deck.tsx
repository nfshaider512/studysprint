"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, useTransition } from "react";
import { dangerButton, errorText, studySecondaryButton } from "@/app/ui/styles";
import { deleteDeckAction } from "./actions";
import { DELETE_FAILED_MESSAGE } from "./delete-messages";

// Delete deck, with an in-page "Are you sure?" step first (FR9).
export function DeleteDeck({ deckId, deckName, cardCount }: { deckId: string; deckName: string; cardCount: number }) {
  const router = useRouter();
  const [confirming, setConfirming] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [deleting, startDeleting] = useTransition();
  const openButton = useRef<HTMLButtonElement>(null);
  const question = useRef<HTMLHeadingElement>(null);
  const step = useRef<HTMLDivElement>(null);
  const wasOpen = useRef(false);

  // Focus follows the step: into it when it opens, back to Delete deck when it closes.
  useEffect(() => {
    if (confirming) {
      question.current?.focus({ preventScroll: true });
      step.current?.scrollIntoView({ block: "nearest" }); // show both buttons, not just the question
    }
    else if (wasOpen.current) openButton.current?.focus();
    wasOpen.current = confirming;
  }, [confirming]);

  function cancel() {
    setError(null);
    setConfirming(false);
  }

  function confirmDelete() {
    setError(null);
    startDeleting(async () => {
      let result;
      try {
        result = await deleteDeckAction(deckId);
      } catch (cause) {
        console.error(cause); // e.g. a dropped connection
        result = { ok: false as const, error: DELETE_FAILED_MESSAGE };
      }
      if (result.ok) router.replace("/");
      else setError(result.error);
    });
  }

  if (!confirming) {
    return (
      <button ref={openButton} type="button" onClick={() => setConfirming(true)} className={`${studySecondaryButton} self-start`}>
        Delete deck
      </button>
    );
  }

  const cardsSentence = cardCount === 1 ? "Its 1 card" : `Its ${cardCount} cards`;
  return (
    <div ref={step} role="group" aria-labelledby="delete-question" className="flex flex-col gap-4 rounded-lg border-2 border-error bg-card p-5">
      <h2 id="delete-question" ref={question} tabIndex={-1} className="text-xl font-bold wrap-anywhere focus:outline-none">
        Delete “{deckName}”?
      </h2>
      <p>
        {cardCount === 0 ? "This deck has no cards." : `${cardsSentence} will be deleted too.`} This can’t be undone.
      </p>
      <div className="flex flex-col gap-3 sm:flex-row">
        <button type="button" onClick={confirmDelete} disabled={deleting} className={dangerButton}>
          Yes, delete deck
        </button>
        <button type="button" onClick={cancel} disabled={deleting} className={studySecondaryButton}>
          Cancel
        </button>
      </div>
      {error && (
        <p role="alert" className={errorText}>
          {error}
        </p>
      )}
    </div>
  );
}
