"use client";

import { useActionState } from "react";
import { errorText, field, primaryButton } from "@/app/ui/styles";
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
        <p role="alert" className={errorText}>
          {state.errors.form}
        </p>
      )}
      <button
        type="submit"
        disabled={pending}
        className={`${primaryButton} self-start`}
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
      <label htmlFor={id} className="font-bold">
        {props.label}
      </label>
      <textarea
        id={id}
        name={props.name}
        rows={2}
        defaultValue={props.defaultValue}
        aria-invalid={props.error ? true : undefined}
        aria-describedby={props.error ? errorId : undefined}
        className={field}
      />
      {props.error && (
        <p id={errorId} role="alert" className={errorText}>
          {props.error}
        </p>
      )}
    </div>
  );
}
