// The five Leitner boxes, Box 1 to Box 5.
export const BOXES = [1, 2, 3, 4, 5] as const;
export type Box = (typeof BOXES)[number];

// How many of a deck's cards sit in each box (FR10).
export type BoxCounts = Record<Box, number>;

export function countByBox(boxes: readonly number[]): BoxCounts {
  const counts = Object.fromEntries(BOXES.map((box) => [box, 0])) as BoxCounts;
  for (const box of boxes) {
    if (box in counts) counts[box as keyof BoxCounts] += 1;
  }
  return counts;
}
