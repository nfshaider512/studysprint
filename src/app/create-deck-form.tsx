"use client";

import { useActionState } from "react";
import { createDeckAction, type CreateDeckFormState } from "./actions";
import { errorText, field, primaryButton } from "./ui/styles";

const initialState: CreateDeckFormState = { error: null, name: "" };

export function CreateDeckForm() {
  const [state, formAction, pending] = useActionState(createDeckAction, initialState);

  return (
    <form action={formAction} className="flex flex-col gap-2">
      <label htmlFor="deck-name" className="font-bold">
        Deck name
      </label>
      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          id="deck-name"
          name="name"
          type="text"
          defaultValue={state.name}
          aria-invalid={state.error ? true : undefined}
          aria-describedby={state.error ? "deck-name-error" : undefined}
          className={`${field} min-h-11 sm:flex-1`}
        />
        <button type="submit" disabled={pending} className={primaryButton}>
          {pending ? "Creating…" : "Create deck"}
        </button>
      </div>
      {state.error && (
        <p id="deck-name-error" role="alert" className={errorText}>
          {state.error}
        </p>
      )}
    </form>
  );
}
