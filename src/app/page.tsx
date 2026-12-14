import { Suspense } from "react";
import { connection } from "next/server";
import { listDecks } from "@/lib/db";

async function DeckList() {
  await connection();
  const decks = await listDecks();

  if (decks.length === 0) {
    return (
      <p className="text-zinc-600">
        No decks yet. Create your first deck to start studying.
      </p>
    );
  }

  return (
    <ul className="divide-y divide-zinc-200 rounded border border-zinc-200">
      {decks.map((deck) => (
        <li key={deck.id} className="px-4 py-3">
          {deck.name}
        </li>
      ))}
    </ul>
  );
}

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-2xl px-6 py-12">
      <h1 className="mb-6 text-3xl font-semibold">StudySprint</h1>
      <h2 className="mb-3 text-xl font-medium">Decks</h2>
      <Suspense fallback={<p className="text-zinc-500">Loading decks...</p>}>
        <DeckList />
      </Suspense>
    </main>
  );
}
