export const DECK_NAME_MAX_LENGTH = 80;

export type DeckNameResult =
  | { ok: true; value: string }
  | { ok: false; error: string };

// Counts Unicode code points, matching PostgreSQL's char_length.
function charLength(text: string): number {
  return [...text].length;
}

export function validateDeckName(input: string): DeckNameResult {
  const value = input.trim();
  if (value === "") {
    return { ok: false, error: "Deck name is required" };
  }
  if (charLength(value) > DECK_NAME_MAX_LENGTH) {
    return { ok: false, error: `Deck name must be ${DECK_NAME_MAX_LENGTH} characters or fewer` };
  }
  return { ok: true, value };
}
