export type AnswerResult = "correct" | "incorrect";

// Answers arrive from the browser, so check them before trusting them.
export function isAnswerResult(value: unknown): value is AnswerResult {
  return value === "correct" || value === "incorrect";
}

export const FIRST_BOX = 1;
export const TOP_BOX = 5;

// The Box a card moves to after an answer: Got it moves it up one Box
// (Box 5 is the top); Missed it sends it back to Box 1.
export function nextBox(box: number, result: AnswerResult): number {
  if (result === "incorrect") return FIRST_BOX;
  return Math.min(box + 1, TOP_BOX);
}
