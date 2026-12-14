"use client";

import { useActionState } from "react";
import { createCard, type CreateCardState } from "@/app/actions";
import { CARD_TEXT_MAX, type CardInput } from "@/lib/domain/card";
import { errorText, inputClass, primaryButton } from "@/app/ui/styles";

const initialState: CreateCardState = {
  errors: {},
  values: { front: "", back: "" },
};

function Field({
  name,
  label,
  state,
}: {
  name: keyof CardInput;
  label: string;
  state: CreateCardState;
}) {
  const id = `card-${name}`;
  const error = state.errors[name];
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="font-medium">
        {label}
      </label>
      <input
        id={id}
        name={name}
        type="text"
        required
        maxLength={CARD_TEXT_MAX}
        defaultValue={state.values[name]}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className={inputClass}
      />
      <p id={`${id}-error`} aria-live="polite" className={errorText}>
        {error}
      </p>
    </div>
  );
}

export function CreateCardForm({ deckId }: { deckId: string }) {
  const [state, formAction, pending] = useActionState(
    createCard.bind(null, deckId),
    initialState,
  );

  return (
    <form action={formAction} className="mb-10 flex flex-col gap-2 rounded-2xl border border-line bg-paper p-5">
      <h2 className="text-lg font-medium">Add a card</h2>
      <Field name="front" label="Front" state={state} />
      <Field name="back" label="Back" state={state} />
      <button
        type="submit"
        disabled={pending}
        className={`${primaryButton} sm:self-start`}
      >
        {pending ? "Adding..." : "Add card"}
      </button>
    </form>
  );
}
