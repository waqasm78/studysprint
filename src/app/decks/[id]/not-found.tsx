import Link from "next/link";
import { pageClass, primaryButton } from "@/app/ui/styles";

export default function DeckNotFound() {
  return (
    <main className={pageClass}>
      <div className="flex flex-col items-center gap-5 rounded-3xl border border-line bg-paper p-8 text-center">
        <h1 className="font-serif text-3xl">Deck not found</h1>
        <p className="text-muted">
          This deck doesn&apos;t exist. It may have been deleted.
        </p>
        <Link href="/" className={primaryButton}>
          Back to all decks
        </Link>
      </div>
    </main>
  );
}
