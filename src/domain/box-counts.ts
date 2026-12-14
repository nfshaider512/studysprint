// How many of a deck's cards sit in each box, Box 1 to Box 5 (FR10).
export type BoxCounts = Record<1 | 2 | 3 | 4 | 5, number>;

export function countByBox(boxes: readonly number[]): BoxCounts {
  const counts: BoxCounts = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
  for (const box of boxes) {
    if (box in counts) counts[box as keyof BoxCounts] += 1;
  }
  return counts;
}
