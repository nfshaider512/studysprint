export type CardInput = { front: string; back: string };
export type CardFieldErrors = { front?: string; back?: string };

export type CardValidation =
  | { ok: true; value: CardInput }
  | { ok: false; errors: CardFieldErrors };

export function validateCard(input: CardInput): CardValidation {
  const front = input.front.trim();
  const back = input.back.trim();
  const errors: CardFieldErrors = {};

  if (front === "") errors.front = "Front is required";
  if (back === "") errors.back = "Back is required";

  if (errors.front || errors.back) {
    return { ok: false, errors };
  }
  return { ok: true, value: { front, back } };
}
