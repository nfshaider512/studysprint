"use server";

import { refresh } from "next/cache";
import { readTextField } from "@/server/form-data";
import { addCard } from "@/server/service";
import { createSupabaseRepository } from "@/server/supabase-repository";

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
