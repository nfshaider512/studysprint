type Studyable = { box: number; createdAt: string };

// Study order: lowest Box first; within a Box, oldest card first.
export function sortForStudy<T extends Studyable>(cards: readonly T[]): T[] {
  return cards.toSorted(
    (a, b) => a.box - b.box || Date.parse(a.createdAt) - Date.parse(b.createdAt),
  );
}
