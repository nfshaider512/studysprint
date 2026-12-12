export type AnswerResult = "correct" | "incorrect";

// The Box a card moves to after an answer.
export function nextBox(box: number, result: AnswerResult): number {
  return box + 1;
}
