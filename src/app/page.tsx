import { Suspense } from "react";
import Link from "next/link";
import { connection } from "next/server";
import { listDecks } from "@/lib/db";
import { CreateDeckForm } from "./create-deck-form";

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
        <li key={deck.id}>
          <Link
            href={`/decks/${deck.id}`}
            className="block px-4 py-3 hover:bg-zinc-50 hover:underline"
          >
            {deck.name}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-2xl px-6 py-12">
      <h1 className="mb-6 text-3xl font-semibold">StudySprint</h1>
      <CreateDeckForm />
      <h2 className="mb-3 text-xl font-medium">Decks</h2>
      <Suspense fallback={<p className="text-zinc-500">Loading decks...</p>}>
        <DeckList />
      </Suspense>
    </main>
  );
}
