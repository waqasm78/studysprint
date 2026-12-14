export function StudyProgress({
  current,
  total,
}: {
  current: number;
  total: number;
}) {
  const percent = Math.round(((current - 1) / total) * 100);
  return (
    <div className="flex flex-col gap-2">
      <p className="text-sm text-muted">
        Card {current} of {total}
      </p>
      <div aria-hidden className="h-1.5 overflow-hidden rounded-full bg-line">
        <div
          className="h-full rounded-full bg-accent transition-[width] duration-500"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
