"use client";

import { useActionState } from "react";
import { createDeck, type CreateDeckState } from "@/app/actions";
import { DECK_NAME_MAX } from "@/lib/domain/deck";

const initialState: CreateDeckState = { errors: {}, values: { name: "" } };

export function CreateDeckForm() {
  const [state, formAction, pending] = useActionState(createDeck, initialState);
  const error = state.errors.name;

  return (
    <form action={formAction} className="mb-8 flex flex-col gap-2">
      <label htmlFor="deck-name" className="font-medium">
        New deck name
      </label>
      <div className="flex gap-2">
        <input
          id="deck-name"
          name="name"
          type="text"
          required
          maxLength={DECK_NAME_MAX}
          defaultValue={state.values.name}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? "deck-name-error" : undefined}
          className="flex-1 rounded border border-zinc-300 px-3 py-2"
        />
        <button
          type="submit"
          disabled={pending}
          className="rounded bg-zinc-900 px-4 py-2 text-white disabled:opacity-50"
        >
          {pending ? "Creating..." : "Create deck"}
        </button>
      </div>
      <p id="deck-name-error" aria-live="polite" className="text-sm text-red-600">
        {error}
      </p>
    </form>
  );
}
