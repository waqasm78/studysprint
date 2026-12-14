import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getDeck, listCards } from "@/lib/db";
import { orderForStudy } from "@/lib/domain/study";
import { primaryButton, textLink } from "@/app/ui/styles";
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
      <header className="mb-6 flex items-center justify-between gap-4">
        <Link href={`/decks/${deck.id}`} className={textLink}>
          ← Back to deck
        </Link>
        <h1 className="truncate text-sm font-medium text-muted">{deck.name}</h1>
      </header>
      {cards.length === 0 ? (
        <div className="flex flex-col items-center gap-5 rounded-3xl border border-line bg-paper p-8 text-center">
          <p className="font-serif text-2xl">Nothing to study yet</p>
          <p className="text-muted">
            This deck has no cards yet. Add some cards first, then come back to
            study.
          </p>
          <Link href={`/decks/${deck.id}`} className={primaryButton}>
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
    <main className="mx-auto flex w-full max-w-xl flex-1 flex-col px-5 py-6 sm:py-10">
      <Suspense fallback={<p className="text-muted">Loading cards...</p>}>
        <StudyView params={params} />
      </Suspense>
    </main>
  );
}
