"use client";

import { useActionState } from "react";
import { createDeckAction, type CreateDeckFormState } from "./actions";

const initialState: CreateDeckFormState = { error: null, name: "" };

export function CreateDeckForm() {
  const [state, formAction, pending] = useActionState(createDeckAction, initialState);

  return (
    <form action={formAction} className="flex flex-col gap-2">
      <label htmlFor="deck-name" className="font-medium">
        Deck name
      </label>
      <div className="flex gap-2">
        <input
          id="deck-name"
          name="name"
          type="text"
          defaultValue={state.name}
          aria-invalid={state.error ? true : undefined}
          aria-describedby={state.error ? "deck-name-error" : undefined}
          className="flex-1 rounded border border-gray-400 px-3 py-2"
        />
        <button
          type="submit"
          disabled={pending}
          className="rounded bg-gray-900 px-4 py-2 text-white disabled:opacity-50"
        >
          {pending ? "Creating…" : "Create deck"}
        </button>
      </div>
      {state.error && (
        <p id="deck-name-error" role="alert" className="text-red-700">
          {state.error}
        </p>
      )}
    </form>
  );
}
