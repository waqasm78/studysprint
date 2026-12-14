import Link from "next/link";
import { primaryButton, secondaryButton } from "@/app/ui/styles";

function Stat({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center gap-1 rounded-2xl bg-background px-4 py-5">
      <span className="font-serif text-4xl">{value}</span>
      <span className="text-sm text-muted">{label}</span>
    </div>
  );
}

export function SessionSummary({
  right,
  wrong,
  deckId,
  pending,
  onStudyAgain,
}: {
  right: number;
  wrong: number;
  deckId: string;
  pending: boolean;
  onStudyAgain: () => void;
}) {
  return (
    <section className="flex flex-col gap-6 rounded-3xl border border-line bg-paper p-6 text-center sm:p-10">
      <h2 className="font-serif text-3xl">Session complete</h2>
      <div className="grid grid-cols-2 gap-3">
        <Stat value={right} label="Right" />
        <Stat value={wrong} label="Wrong" />
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <button
          type="button"
          onClick={onStudyAgain}
          disabled={pending}
          className={primaryButton}
        >
          {pending ? "Loading..." : "Study again"}
        </button>
        <Link href={`/decks/${deckId}`} className={secondaryButton}>
          Back to deck
        </Link>
      </div>
    </section>
  );
}
