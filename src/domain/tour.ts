// The guided tour (FR11): which step is showing and whether it is open.
// Pure, so the dialog only renders what this says.

export type TourStep = { title: string; body: string[] };

// In the order a new student uses the app. The box rules follow L3–L5.
export const TOUR_STEPS: readonly TourStep[] = [
  {
    title: "Create a deck",
    body: [
      "A deck holds the cards for one subject.",
      "Type a name on the home page and choose Create deck.",
    ],
  },
  {
    title: "Add cards",
    body: [
      "Open a deck and add cards: a question on the front and the answer on the back.",
      "Both are required, up to 200 characters each. New cards start in Box 1.",
    ],
  },
  {
    title: "How the boxes work",
    body: [
      "Every card sits in one of five boxes.",
      "Got it moves a card up one box, stopping at Box 5. Missed it sends it back to Box 1.",
      "Each session shows the lowest box first, so the cards you know least come up first.",
    ],
  },
  {
    title: "Study a deck",
    body: [
      "Choose Study on a deck. Read the front, choose Show answer, then mark Got it or Missed it.",
      "Each answer is saved straight away.",
    ],
  },
];

export const TOUR_STEP_COUNT = TOUR_STEPS.length;

export type TourState = { step: number; open: boolean };

export function startTour(): TourState {
  return { step: 1, open: true };
}

// Next on the last step is Done: the tour closes.
export function next(state: TourState): TourState {
  if (state.step >= TOUR_STEP_COUNT) return { ...state, open: false };
  return { ...state, step: state.step + 1 };
}

export function back(state: TourState): TourState {
  return { ...state, step: Math.max(1, state.step - 1) };
}

export function skip(state: TourState): TourState {
  return { ...state, open: false };
}
