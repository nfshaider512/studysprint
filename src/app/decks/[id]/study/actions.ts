"use server";

import { recordAnswer } from "@/server/service";
import { createSupabaseRepository } from "@/server/supabase-repository";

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
    if (outcome.ok) return { ok: true };
    return {
      ok: false,
      error:
        outcome.reason === "card-not-found"
          ? CARD_NOT_FOUND
          : "That answer wasn't recognised.",
    };
  } catch (error) {
    console.error(error);
    return { ok: false, error: "Could not save your answer. Please try again." };
  }
}
