import { BOXES, type BoxCounts } from "@/lib/domain/study";

// Full pills for the deck page: "Box 1 · 3".
export function BoxCountPills({ counts }: { counts: BoxCounts }) {
  return (
    <ul aria-label="Cards per box" className="mb-4 flex flex-wrap gap-2">
      {BOXES.map((box) => (
        <li
          key={box}
          className={`rounded-full px-3 py-1 text-sm whitespace-nowrap ${
            counts[box] > 0
              ? "bg-accent-soft text-accent-strong"
              : "border border-line text-muted"
          }`}
        >
          Box {box} · {counts[box]}
        </li>
      ))}
    </ul>
  );
}

// Compact row for the home list: five small numbered cells.
export function BoxCountStrip({ counts }: { counts: BoxCounts }) {
  const label = BOXES.map((box) => `Box ${box}: ${counts[box]}`).join(", ");
  return (
    <span aria-label={label} role="img" className="flex gap-1">
      {BOXES.map((box) => (
        <span
          key={box}
          aria-hidden
          title={`Box ${box}`}
          className={`min-w-6 rounded-md px-1.5 text-center text-xs leading-6 ${
            counts[box] > 0
              ? "bg-accent-soft text-accent-strong"
              : "bg-background text-muted"
          }`}
        >
          {counts[box]}
        </span>
      ))}
    </span>
  );
}
