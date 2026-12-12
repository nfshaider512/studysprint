import type { RecordAnswerActionResult } from "./actions";

// Runs the call that saves an answer and gives back its result.
export async function saveAnswer(
  save: () => Promise<RecordAnswerActionResult>,
): Promise<RecordAnswerActionResult> {
  return await save();
}
