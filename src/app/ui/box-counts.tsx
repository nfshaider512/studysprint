import { BOXES, type BoxCounts } from "@/domain/box-counts";

// How many cards sit in each box, Box 1 to Box 5, labelled in text (FR10).
// Each cell reads "Box n" then the count; the count is shown on top.
export function BoxCountsRow({ counts, size = "small" }: { counts: BoxCounts; size?: "small" | "large" }) {
  const countClass = size === "large" ? "text-2xl" : "text-lg";
  return (
    <dl aria-label="Cards in each box" className="grid grid-cols-5 border-t border-accent-tint">
      {BOXES.map((box) => (
        <div key={box} className="flex flex-col-reverse items-start border-r border-accent-tint py-1 pr-2 pl-2 first:pl-0 last:border-r-0">
          <dt className="text-xs text-muted">Box {box}</dt>
          <dd className={`${countClass} leading-tight font-bold ${counts[box] === 0 ? "text-muted" : ""}`}>
            {counts[box]}
          </dd>
        </div>
      ))}
    </dl>
  );
}
