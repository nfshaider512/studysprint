"use server";

import { refresh } from "next/cache";
import { recordAnswer } from "@/server/service";
import { createSupabaseRepository } from "@/server/supabase-repository";
import { SAVE_FAILED_MESSAGE } from "./save-answer";

export type RecordAnswerActionResult = { ok: true } | { ok: false; error: string };

const CARD_NOT_FOUND = "This card no longer exists.";

// Called from the study session with only the card id and the result; the
// server reads the stored Box and works out the new one.
export async function recordAnswerAction(
  cardId: unknown,
  result: unknown,
): Promise<RecordAnswerActionResult> {
  if (typeof cardId !== "string") {
    return { ok: false, error: CARD_NOT_FOUND };
  }
  try {
    const outcome = await recordAnswer(createSupabaseRepository(), cardId, result);
    if (outcome.ok) {
      // Drop the pages kept for back/forward navigation, so pressing Back
      // to the Deck page shows the new Boxes instead of the old ones.
      refresh();
      return { ok: true };
    }
    return {
      ok: false,
      error:
        outcome.reason === "card-not-found"
          ? CARD_NOT_FOUND
          : "That answer wasn't recognised.",
    };
  } catch (error) {
    console.error(error);
    return { ok: false, error: SAVE_FAILED_MESSAGE };
  }
}
