// Remembers in the browser that the guided tour was finished or skipped (FR11).
// Takes the storage as an argument so it can be tested without a browser.

const TOUR_KEY = "studysprint.tour";

export type TourStorage = Pick<Storage, "getItem" | "setItem">;

export function shouldAutoOpen(storage: TourStorage): boolean {
  return storage.getItem(TOUR_KEY) !== "done";
}

export function markTourDone(storage: TourStorage): void {
  storage.setItem(TOUR_KEY, "done");
}
