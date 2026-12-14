"use server";

import { refresh } from "next/cache";
import { readTextField } from "@/server/form-data";
import { addCard, deleteDeck } from "@/server/service";
import { createSupabaseRepository } from "@/server/supabase-repository";
import { DECK_GONE_MESSAGE, DELETE_FAILED_MESSAGE } from "./delete-messages";

export type AddCardFormState = {
  errors: { front?: string; back?: string; form?: string };
  front: string; // what the user typed, kept so a rejected form isn't wiped
  back: string;
};

export async function addCardAction(
  deckId: string,
  _previous: AddCardFormState,
  formData: FormData,
): Promise<AddCardFormState> {
  const front = readTextField(formData, "front");
  const back = readTextField(formData, "back");

  try {
    const result = await addCard(createSupabaseRepository(), deckId, { front, back });
    if (!result.ok) {
      const errors =
        result.reason === "invalid" ? result.errors : { form: "This deck no longer exists." };
      return { errors, front, back };
    }
  } catch (error) {
    console.error(error);
    return { errors: { form: "Could not save the card. Please try again." }, front, back };
  }

  refresh();
  return { errors: {}, front: "", back: "" };
}

export type DeleteDeckActionResult = { ok: true } | { ok: false; error: string };

// Called after the student confirms. Only the deck id is sent; the server
// checks it and deletes the deck, and the database deletes its cards.
export async function deleteDeckAction(deckId: unknown): Promise<DeleteDeckActionResult> {
  if (typeof deckId !== "string") {
    return { ok: false, error: DECK_GONE_MESSAGE };
  }
  try {
    const outcome = await deleteDeck(createSupabaseRepository(), deckId);
    if (!outcome.ok) return { ok: false, error: DECK_GONE_MESSAGE };
    refresh(); // drop pages kept for Back, so the deck list is current
    return { ok: true };
  } catch (error) {
    console.error(error);
    return { ok: false, error: DELETE_FAILED_MESSAGE };
  }
}
