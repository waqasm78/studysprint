// A big card that flips from front to back. With reduced motion it fades instead.
// Both faces share one grid cell, so the card is as tall as its longer side.

const face =
  "flex flex-col items-center justify-center gap-4 rounded-3xl border border-line bg-paper p-6 text-center shadow-[0_12px_40px_-16px_rgba(60,45,25,0.25)] backface-hidden [grid-area:1/1] motion-reduce:transition-opacity motion-reduce:duration-300 sm:p-10";

const label = "text-xs font-medium uppercase tracking-[0.2em] text-muted";

const text =
  "max-w-full font-serif text-2xl leading-snug break-words sm:text-3xl";

function Face({
  title,
  body,
  hidden,
  className,
}: {
  title: string;
  body: string;
  hidden: boolean;
  className: string;
}) {
  return (
    <div
      aria-hidden={hidden || undefined}
      inert={hidden}
      className={`${face} ${className} ${hidden ? "motion-reduce:opacity-0" : ""}`}
    >
      <p className={label}>{title}</p>
      <p className={text}>{body}</p>
    </div>
  );
}

export function FlipCard({
  front,
  back,
  revealed,
}: {
  front: string;
  back: string;
  revealed: boolean;
}) {
  return (
    <div className="w-full perspective-distant">
      <div
        className={`grid min-h-64 transition-transform duration-500 ease-out transform-3d motion-reduce:transition-none sm:min-h-80 ${
          revealed ? "rotate-y-180 motion-reduce:rotate-y-0" : ""
        }`}
      >
        <Face title="Question" body={front} hidden={revealed} className="" />
        <Face
          title="Answer"
          body={back}
          hidden={!revealed}
          className="rotate-y-180 border-accent/30 motion-reduce:rotate-y-0"
        />
      </div>
    </div>
  );
}
