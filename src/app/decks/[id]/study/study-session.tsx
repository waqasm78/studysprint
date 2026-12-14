"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { recordAnswer } from "@/app/actions";
import { summarise } from "@/lib/domain/study";

export type SessionCard = { id: string; front: string; back: string };

type Session = {
  // The order is fixed when the session starts, even if the page props
  // refresh while answers are being saved.
  cards: SessionCard[];
  loadedCards: SessionCard[]; // the props this session started from
  index: number;
  revealed: boolean;
  answers: boolean[];
};

function startSession(cards: SessionCard[]): Session {
  return { cards, loadedCards: cards, index: 0, revealed: false, answers: [] };
}

const buttonClass =
  "rounded px-4 py-2 text-white disabled:opacity-50";

export function StudySession({
  deckId,
  cards,
}: {
  deckId: string;
  cards: SessionCard[];
}) {
  const router = useRouter();
  const [session, setSession] = useState(() => startSession(cards));
  const [restarting, setRestarting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  // "Study again" refreshes the page; start over once the new order arrives.
  if (restarting && cards !== session.loadedCards) {
    setRestarting(false);
    setSession(startSession(cards));
  }

  function studyAgain() {
    setRestarting(true);
    startTransition(() => router.refresh());
  }

  function answer(cardId: string, correct: boolean) {
    setError(null);
    startTransition(async () => {
      try {
        await recordAnswer(cardId, correct);
      } catch {
        setError("Couldn't save your answer. Please try again.");
        return;
      }
      setSession((s) => ({
        ...s,
        index: s.index + 1,
        revealed: false,
        answers: [...s.answers, correct],
      }));
    });
  }

  if (session.index >= session.cards.length) {
    const { right, wrong } = summarise(session.answers);
    return (
      <section className="flex flex-col items-start gap-4">
        <h2 className="text-xl font-medium">Session complete</h2>
        <p>
          Right: <strong>{right}</strong> · Wrong: <strong>{wrong}</strong>
        </p>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={studyAgain}
            disabled={pending}
            className={`${buttonClass} bg-zinc-900`}
          >
            {pending ? "Loading..." : "Study again"}
          </button>
          <Link
            href={`/decks/${deckId}`}
            className="rounded border border-zinc-300 px-4 py-2"
          >
            Back to deck
          </Link>
        </div>
      </section>
    );
  }

  const card = session.cards[session.index];
  return (
    <section className="flex flex-col gap-4">
      <p className="text-sm text-zinc-600">
        Card {session.index + 1} of {session.cards.length}
      </p>
      <div className="rounded border border-zinc-200 p-6">
        <p className="text-lg font-medium">{card.front}</p>
        {session.revealed && (
          <p className="mt-4 border-t border-zinc-200 pt-4 text-zinc-700">
            {card.back}
          </p>
        )}
      </div>
      {session.revealed ? (
        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => answer(card.id, true)}
            disabled={pending}
            className={`${buttonClass} bg-green-700`}
          >
            Got it
          </button>
          <button
            type="button"
            onClick={() => answer(card.id, false)}
            disabled={pending}
            className={`${buttonClass} bg-red-700`}
          >
            Missed it
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setSession((s) => ({ ...s, revealed: true }))}
          className={`${buttonClass} self-start bg-zinc-900`}
        >
          Show answer
        </button>
      )}
      <p aria-live="polite" className="text-sm text-red-600">
        {error}
      </p>
    </section>
  );
}
