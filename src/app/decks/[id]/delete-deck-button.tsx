"use client";

import { useState } from "react";
import { useFormStatus } from "react-dom";
import { deleteDeck } from "@/app/actions";
import { dangerButton, dangerTextLink, secondaryButton } from "@/app/ui/styles";

function ConfirmButton() {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} className={dangerButton}>
      {pending ? "Deleting…" : "Yes, delete"}
    </button>
  );
}

// The prompt is built on the server (deleteDeckPrompt) and passed in.
export function DeleteDeckButton({
  deckId,
  prompt,
}: {
  deckId: string;
  prompt: string;
}) {
  const [confirming, setConfirming] = useState(false);

  if (!confirming) {
    return (
      <button
        type="button"
        onClick={() => setConfirming(true)}
        className={dangerTextLink}
      >
        Delete deck
      </button>
    );
  }

  return (
    <form
      action={deleteDeck.bind(null, deckId)}
      role="alertdialog"
      aria-labelledby="delete-deck-prompt"
      className="flex flex-col gap-4 rounded-2xl border border-red-200 bg-paper p-5"
    >
      <p id="delete-deck-prompt" className="font-medium break-words">
        {prompt} This can&apos;t be undone.
      </p>
      <div className="flex flex-wrap gap-3">
        <ConfirmButton />
        <button
          type="button"
          autoFocus
          onClick={() => setConfirming(false)}
          className={secondaryButton}
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
