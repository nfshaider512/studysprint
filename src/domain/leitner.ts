export type AnswerResult = "correct" | "incorrect";

export const TOP_BOX = 5;

// The Box a card moves to after an answer.
export function nextBox(box: number, result: AnswerResult): number {
  return Math.min(box + 1, TOP_BOX);
}
