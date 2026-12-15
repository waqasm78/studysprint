import { Suspense } from "react";
import Link from "next/link";
import { connection } from "next/server";
import { listCardBoxes, listDecks } from "@/lib/db";
import { countByBox, countByBoxPerDeck } from "@/lib/domain/study";
import { BoxCountStrip } from "@/app/ui/box-counts";
import { pageClass } from "@/app/ui/styles";
import { CreateDeckForm } from "./create-deck-form";

async function DeckList() {
  await connection();
  const [decks, boxes] = await Promise.all([listDecks(), listCardBoxes()]);
  const countsByDeck = countByBoxPerDeck(boxes);
  const noCards = countByBox([]);

  if (decks.length === 0) {
    return (
      <p className="rounded-2xl border border-dashed border-line p-6 text-center text-muted">
        No decks yet. Create your first deck to start studying.
      </p>
    );
  }

  return (
    <ul className="flex flex-col gap-3">
      {decks.map((deck) => (
        <li key={deck.id}>
          <Link
            href={`/decks/${deck.id}`}
            className="flex min-h-14 items-center justify-between gap-4 rounded-2xl border border-line bg-paper px-5 py-4 transition-colors hover:border-accent"
          >
            <span className="min-w-0 font-medium break-words">{deck.name}</span>
            <span className="flex shrink-0 items-center gap-3">
              <BoxCountStrip counts={countsByDeck.get(deck.id) ?? noCards} />
              <span aria-hidden className="text-accent">
                →
              </span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function Home() {
  return (
    <main className={pageClass}>
      <header className="mb-8">
        <h1 className="font-serif text-4xl">StudySprint</h1>
        <p className="mt-2 text-muted">
          Small decks, steady progress. The cards you miss come back first.
        </p>
      </header>
      <CreateDeckForm />
      <h2 className="mb-3 text-lg font-medium">Decks</h2>
      <Suspense fallback={<p className="text-muted">Loading decks...</p>}>
        <DeckList />
      </Suspense>
    </main>
  );
}
