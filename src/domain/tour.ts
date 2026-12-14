// The guided tour (FR11): which step is showing and whether it is open.
// Pure, so the dialog only renders what this says.

export const TOUR_STEP_COUNT = 4;

export type TourState = { step: number; open: boolean };

export function startTour(): TourState {
  return { step: 1, open: true };
}

export function next(state: TourState): TourState {
  return { ...state, step: state.step + 1 };
}

export function back(state: TourState): TourState {
  return { ...state, step: Math.max(1, state.step - 1) };
}
