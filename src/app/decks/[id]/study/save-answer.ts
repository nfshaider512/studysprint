import type { RecordAnswerActionResult } from "./actions";

// Shown when an answer couldn't be saved, whether the server failed or the
// request never reached it. The same card stays on screen for a retry (FR6).
export const SAVE_FAILED_MESSAGE = "Could not save your answer. Please try again.";

// Runs the call that saves an answer. A call that throws (for example a
// dropped connection) becomes the retry message instead of an error page.
export async function saveAnswer(
  save: () => Promise<RecordAnswerActionResult>,
): Promise<RecordAnswerActionResult> {
  try {
    return await save();
  } catch (error) {
    console.error(error); // keep real bugs visible in the browser console
    return { ok: false, error: SAVE_FAILED_MESSAGE };
  }
}
