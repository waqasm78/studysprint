import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getDeck, listCards } from "@/lib/db";
import { orderForStudy } from "@/lib/domain/study";
import { StudySession, type SessionCard } from "./study-session";

async function StudyView({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const deck = await getDeck(id);
  if (!deck) notFound();

  const cards: SessionCard[] = orderForStudy(await listCards(deck.id)).map(
    ({ id, front, back }) => ({ id, front, back }),
  );

  return (
    <>
      <Link
        href={`/decks/${deck.id}`}
        className="mb-4 inline-block text-zinc-600 hover:underline"
      >
        ← Back to deck
      </Link>
      <h1 className="mb-6 text-3xl font-semibold">Study: {deck.name}</h1>
      {cards.length === 0 ? (
        <div className="flex flex-col items-start gap-4">
          <p className="text-zinc-600">
            This deck has no cards yet. Add some cards first, then come back to
            study.
          </p>
          <Link
            href={`/decks/${deck.id}`}
            className="rounded bg-zinc-900 px-4 py-2 text-white"
          >
            Add cards
          </Link>
        </div>
      ) : (
        <StudySession deckId={deck.id} cards={cards} />
      )}
    </>
  );
}

export default function StudyPage({ params }: PageProps<"/decks/[id]/study">) {
  return (
    <main className="mx-auto w-full max-w-2xl px-6 py-12">
      <Suspense fallback={<p className="text-zinc-500">Loading cards...</p>}>
        <StudyView params={params} />
      </Suspense>
    </main>
  );
}
