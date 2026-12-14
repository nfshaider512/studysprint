// Remembers in the browser that the guided tour was finished or skipped (FR11).
// Takes the storage as an argument so it can be tested without a browser.
// Storage can be missing or throw (some private modes): the tour then still
// works, it just isn't remembered (AC50).

const TOUR_KEY = "studysprint.tour";

export type TourStorage = Pick<Storage, "getItem" | "setItem">;

export function shouldAutoOpen(storage: TourStorage | undefined): boolean {
  try {
    return storage?.getItem(TOUR_KEY) !== "done";
  } catch {
    return true;
  }
}

export function markTourDone(storage: TourStorage | undefined): void {
  try {
    storage?.setItem(TOUR_KEY, "done");
  } catch {
    // Not remembered; nothing else to do.
  }
}
