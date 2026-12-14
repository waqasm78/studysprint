import Link from "next/link";

export default function DeckNotFound() {
  return (
    <main className="mx-auto w-full max-w-2xl px-6 py-12">
      <h1 className="mb-4 text-3xl font-semibold">Deck not found</h1>
      <p className="mb-4 text-zinc-600">
        This deck doesn&apos;t exist. It may have been deleted.
      </p>
      <Link href="/" className="hover:underline">
        ← Back to all decks
      </Link>
    </main>
  );
}
