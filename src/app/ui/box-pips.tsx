import { TOP_BOX } from "@/domain/leitner";

// Shows "Box n" with five pips, filled up to the card's Box.
export function BoxPips({ box }: { box: number }) {
  return (
    <span className="inline-flex items-center gap-2 text-sm text-muted">
      <span aria-hidden="true" className="inline-flex gap-1">
        {Array.from({ length: TOP_BOX }, (_, i) => (
          <span
            key={i}
            className={`size-2 rounded-full border border-accent ${i < box ? "bg-accent" : ""}`}
          />
        ))}
      </span>
      Box {box}
    </span>
  );
}
