"use client";

import { useActionState } from "react";
import { createDeck, type CreateDeckState } from "@/app/actions";
import { DECK_NAME_MAX } from "@/lib/domain/deck";
import { errorText, inputClass, primaryButton } from "@/app/ui/styles";

const initialState: CreateDeckState = { errors: {}, values: { name: "" } };

export function CreateDeckForm() {
  const [state, formAction, pending] = useActionState(createDeck, initialState);
  const error = state.errors.name;

  return (
    <form action={formAction} className="mb-10 flex flex-col gap-2 rounded-2xl border border-line bg-paper p-5">
      <label htmlFor="deck-name" className="font-medium">
        New deck name
      </label>
      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          id="deck-name"
          name="name"
          type="text"
          required
          maxLength={DECK_NAME_MAX}
          defaultValue={state.values.name}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? "deck-name-error" : undefined}
          className={`${inputClass} flex-1`}
        />
        <button
          type="submit"
          disabled={pending}
          className={primaryButton}
        >
          {pending ? "Creating..." : "Create deck"}
        </button>
      </div>
      <p id="deck-name-error" aria-live="polite" className={errorText}>
        {error}
      </p>
    </form>
  );
}
