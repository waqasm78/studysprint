import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getDeck, listCards, type Card } from "@/lib/db";
import { CreateCardForm } from "./create-card-form";

function CardList({ cards }: { cards: Card[] }) {
  if (cards.length === 0) {
    return (
      <p className="text-zinc-600">
        No cards yet. Add your first card above.
      </p>
    );
  }

  return (
    <ul className="divide-y divide-zinc-200 rounded border border-zinc-200">
      {cards.map((card) => (
        <li key={card.id} className="flex gap-4 px-4 py-3">
          <div className="flex-1">
            <p className="font-medium">{card.front}</p>
            <p className="text-zinc-600">{card.back}</p>
          </div>
          <span className="self-start rounded bg-zinc-100 px-2 py-1 text-sm">
            Box {card.box}
          </span>
        </li>
      ))}
    </ul>
  );
}

async function DeckView({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const deck = await getDeck(id);
  if (!deck) notFound();

  const cards = await listCards(deck.id);

  return (
    <>
      <div className="mb-6 flex items-center justify-between gap-4">
        <h1 className="text-3xl font-semibold">{deck.name}</h1>
        <Link
          href={`/decks/${deck.id}/study`}
          className="rounded bg-zinc-900 px-4 py-2 text-white"
        >
          Study
        </Link>
      </div>
      <CreateCardForm deckId={deck.id} />
      <h2 className="mb-3 text-xl font-medium">Cards</h2>
      <CardList cards={cards} />
    </>
  );
}

export default function DeckPage({ params }: PageProps<"/decks/[id]">) {
  return (
    <main className="mx-auto w-full max-w-2xl px-6 py-12">
      <Link href="/" className="mb-4 inline-block text-zinc-600 hover:underline">
        ← All decks
      </Link>
      <Suspense fallback={<p className="text-zinc-500">Loading deck...</p>}>
        <DeckView params={params} />
      </Suspense>
    </main>
  );
}
