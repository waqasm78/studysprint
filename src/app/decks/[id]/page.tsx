import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getDeck, listCards, type Card } from "@/lib/db";
import { deleteDeckPrompt } from "@/lib/domain/deck";
import { countByBox } from "@/lib/domain/study";
import { BoxCountPills } from "@/app/ui/box-counts";
import { pageClass, primaryButton, textLink } from "@/app/ui/styles";
import { CreateCardForm } from "./create-card-form";
import { DeleteDeckButton } from "./delete-deck-button";

function CardList({ cards }: { cards: Card[] }) {
  if (cards.length === 0) {
    return (
      <p className="rounded-2xl border border-dashed border-line p-6 text-center text-muted">
        No cards yet. Add your first card above.
      </p>
    );
  }

  return (
    <ul className="flex flex-col gap-3">
      {cards.map((card) => (
        <li
          key={card.id}
          className="flex gap-4 rounded-2xl border border-line bg-paper px-5 py-4"
        >
          <div className="min-w-0 flex-1">
            <p className="font-serif text-lg break-words">{card.front}</p>
            <p className="mt-1 text-muted break-words">{card.back}</p>
          </div>
          <span className="self-start rounded-full bg-accent-soft px-3 py-1 text-sm whitespace-nowrap text-accent-strong">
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
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="font-serif text-4xl break-words">{deck.name}</h1>
        <Link href={`/decks/${deck.id}/study`} className={primaryButton}>
          Study
        </Link>
      </div>
      <CreateCardForm deckId={deck.id} />
      <h2 className="mb-3 text-lg font-medium">Cards</h2>
      <BoxCountPills counts={countByBox(cards)} />
      <CardList cards={cards} />
      <div className="mt-12 border-t border-line pt-6">
        <DeleteDeckButton
          deckId={deck.id}
          prompt={deleteDeckPrompt(deck.name, cards.length)}
        />
      </div>
    </>
  );
}

export default function DeckPage({ params }: PageProps<"/decks/[id]">) {
  return (
    <main className={pageClass}>
      <Link href="/" className={`${textLink} mb-4`}>
        ← All decks
      </Link>
      <Suspense fallback={<p className="text-muted">Loading deck...</p>}>
        <DeckView params={params} />
      </Suspense>
    </main>
  );
}
