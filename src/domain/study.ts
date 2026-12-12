type Studyable = { box: number };

// Study order: lowest Box first.
export function sortForStudy<T extends Studyable>(cards: readonly T[]): T[] {
  return cards.toSorted((a, b) => a.box - b.box);
}
