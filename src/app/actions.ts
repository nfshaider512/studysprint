"use server";

import { refresh } from "next/cache";
import { readTextField } from "@/server/form-data";
import { createDeck } from "@/server/service";
import { createSupabaseRepository } from "@/server/supabase-repository";

export type CreateDeckFormState = {
  error: string | null;
  name: string; // what the user typed, kept so a rejected form isn't wiped
};

export async function createDeckAction(
  _previous: CreateDeckFormState,
  formData: FormData,
): Promise<CreateDeckFormState> {
  const name = readTextField(formData, "name");

  try {
    const result = await createDeck(createSupabaseRepository(), name);
    if (!result.ok) {
      return { error: result.error, name };
    }
  } catch (error) {
    console.error(error);
    return { error: "Could not save the deck. Please try again.", name };
  }

  refresh();
  return { error: null, name: "" };
}
