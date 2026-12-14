"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { recordAnswer } from "@/app/actions";
import { summarise } from "@/lib/domain/study";
import { primaryButton, secondaryButton } from "@/app/ui/styles";
import { FlipCard } from "./flip-card";
import { SessionSummary } from "./session-summary";
import { StudyProgress } from "./study-progress";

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
      <SessionSummary
        right={right}
        wrong={wrong}
        deckId={deckId}
        pending={pending}
        onStudyAgain={studyAgain}
      />
    );
  }

  const card = session.cards[session.index];
  return (
    <section className="flex flex-1 flex-col gap-6">
      <StudyProgress current={session.index + 1} total={session.cards.length} />
      <div className="flex flex-1 items-center">
        {/* A new key per card, so the next card starts on its front
            instead of flipping back and showing its answer. */}
        <FlipCard
          key={card.id}
          front={card.front}
          back={card.back}
          revealed={session.revealed}
        />
      </div>
      {session.revealed ? (
        <div
          role="group"
          aria-label="How did you do?"
          tabIndex={-1}
          autoFocus
          className="grid grid-cols-2 gap-3 outline-none"
        >
          <button
            type="button"
            onClick={() => answer(card.id, false)}
            disabled={pending}
            className={`${secondaryButton} min-h-14 text-lg`}
          >
            Missed it
          </button>
          <button
            type="button"
            onClick={() => answer(card.id, true)}
            disabled={pending}
            className={`${primaryButton} min-h-14 text-lg`}
          >
            Got it
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setSession((s) => ({ ...s, revealed: true }))}
          className={`${primaryButton} min-h-14 w-full text-lg`}
        >
          Show answer
        </button>
      )}
      <p aria-live="polite" className="min-h-5 text-center text-sm text-red-700">
        {error}
      </p>
    </section>
  );
}
