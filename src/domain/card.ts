export type CardInput = { front: string; back: string };
export type CardFieldErrors = { front?: string; back?: string };

export type CardValidation =
  | { ok: true; value: CardInput }
  | { ok: false; errors: CardFieldErrors };

export function validateCard(input: CardInput): CardValidation {
  const front = input.front.trim();
  const back = input.back.trim();

  if (front === "") {
    return { ok: false, errors: { front: "Front is required" } };
  }
  return { ok: true, value: { front, back } };
}
