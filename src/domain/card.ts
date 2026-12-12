export type CardInput = { front: string; back: string };
export type CardFieldErrors = { front?: string; back?: string };

export type CardValidation =
  | { ok: true; value: CardInput }
  | { ok: false; errors: CardFieldErrors };

export function validateCard(input: CardInput): CardValidation {
  return { ok: true, value: { front: input.front.trim(), back: input.back.trim() } };
}
