"use client";

import { useEffect, useRef, useState } from "react";
import { TOUR_STEPS, TOUR_STEP_COUNT, back, next, skip, startTour, type TourState } from "@/domain/tour";
import { markTourDone, shouldAutoOpen } from "./tour-storage";
import { mutedText, primaryButton, secondaryButton } from "./styles";

// Reading window.localStorage can itself throw (some private modes).
function browserStorage() {
  try {
    return window.localStorage;
  } catch {
    return undefined;
  }
}

const closed: TourState = { step: 1, open: false };

// The guided tour (FR11): a Tour button for every page, and the dialog it opens.
// The native <dialog> gives Escape, an inert page behind it and focus kept inside.
export function GuidedTour() {
  // First visit: open at step 1. The server has no storage and renders it
  // closed. The markup is the same either way (step 1) and only the effect
  // below opens the dialog, so hydration still matches. Nothing may render
  // from tour.open, because it can differ between server and browser.
  const [tour, setTour] = useState<TourState>(() =>
    typeof window !== "undefined" && shouldAutoOpen(browserStorage()) ? startTour() : closed,
  );
  const dialog = useRef<HTMLDialogElement>(null);
  const primary = useRef<HTMLButtonElement>(null);
  const tourButton = useRef<HTMLButtonElement>(null);

  // Keep the dialog in step with the state, and keep focus on the main button.
  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    if (tour.open && !el.open) el.showModal();
    if (!tour.open && el.open) el.close();
    if (tour.open) primary.current?.focus();
  }, [tour]);

  // Done, Skip tour and Escape all end here: the tour won't open by itself again.
  function finish(state: TourState) {
    markTourDone(browserStorage());
    setTour(state);
  }

  const step = TOUR_STEPS[tour.step - 1];
  const last = tour.step === TOUR_STEP_COUNT;

  return (
    <>
      <button
        ref={tourButton}
        type="button"
        aria-haspopup="dialog"
        onClick={() => setTour(startTour())}
        className="inline-flex min-h-11 items-center gap-1.5 rounded-md px-2 text-sm font-bold text-muted hover:text-accent"
      >
        <span
          aria-hidden="true"
          className="inline-flex size-5 items-center justify-center rounded-full border-2 border-current text-xs leading-none"
        >
          ?
        </span>
        Tour
      </button>

      <dialog
        ref={dialog}
        aria-labelledby="tour-title"
        aria-describedby="tour-body"
        // Fires however the dialog closed. Escape closes it natively (a
        // repeated Escape can't be cancelled), so the state follows here and
        // counts it as Skip tour. After Done or Skip the state is already closed.
        onClose={() => {
          if (tour.open) finish(skip(tour));
          tourButton.current?.focus();
        }}
        className="m-auto w-[calc(100%-2.5rem)] max-w-md rounded-md border-t-2 border-accent bg-card p-0 text-ink shadow-deck backdrop:bg-ink/40"
      >
        <div className="flex flex-col gap-5 px-6 pt-5 pb-6">
          <div className="flex flex-col gap-2">
            <p className={`${mutedText} text-sm font-bold`}>
              Step {tour.step} of {TOUR_STEP_COUNT}
            </p>
            <div className="flex gap-1.5" aria-hidden="true">
              {TOUR_STEPS.map((s, i) => (
                <span
                  key={s.title}
                  className={`h-1 flex-1 rounded-full ${i < tour.step ? "bg-accent" : "bg-accent-tint"}`}
                />
              ))}
            </div>
          </div>

          <h2 id="tour-title" className="text-2xl font-bold">
            {step.title}
          </h2>
          <div id="tour-body" className="flex flex-col gap-2">
            {step.body.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>

          <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={() => finish(skip(tour))}
              className={`${mutedText} min-h-11 font-bold underline underline-offset-4 hover:text-accent sm:mr-auto`}
            >
              Skip tour
            </button>
            {tour.step > 1 && (
              <button type="button" onClick={() => setTour(back(tour))} className={secondaryButton}>
                Back
              </button>
            )}
            <button
              ref={primary}
              type="button"
              onClick={() => (last ? finish(next(tour)) : setTour(next(tour)))}
              className={primaryButton}
            >
              {last ? "Done" : "Next"}
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}
