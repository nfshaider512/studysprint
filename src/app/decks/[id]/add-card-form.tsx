"use client";

import { useActionState } from "react";
import { addCardAction, type AddCardFormState } from "./actions";

const initialState: AddCardFormState = { errors: {}, front: "", back: "" };

export function AddCardForm({ deckId }: { deckId: string }) {
  const [state, formAction, pending] = useActionState(
    addCardAction.bind(null, deckId),
    initialState,
  );

  return (
    <form action={formAction} className="flex flex-col gap-3">
      <CardField label="Front (question)" name="front" defaultValue={state.front} error={state.errors.front} />
      <CardField label="Back (answer)" name="back" defaultValue={state.back} error={state.errors.back} />
      {state.errors.form && (
        <p role="alert" className="text-red-700">
          {state.errors.form}
        </p>
      )}
      <button
        type="submit"
        disabled={pending}
        className="self-start rounded bg-gray-900 px-4 py-2 text-white disabled:opacity-50"
      >
        {pending ? "Adding…" : "Add card"}
      </button>
    </form>
  );
}

function CardField(props: { label: string; name: "front" | "back"; defaultValue: string; error?: string }) {
  const id = `card-${props.name}`;
  const errorId = `${id}-error`;
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="font-medium">
        {props.label}
      </label>
      <textarea
        id={id}
        name={props.name}
        rows={2}
        defaultValue={props.defaultValue}
        aria-invalid={props.error ? true : undefined}
        aria-describedby={props.error ? errorId : undefined}
        className="rounded border border-gray-400 px-3 py-2"
      />
      {props.error && (
        <p id={errorId} role="alert" className="text-red-700">
          {props.error}
        </p>
      )}
    </div>
  );
}
