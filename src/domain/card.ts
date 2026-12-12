import { charLength } from "./text";

export const CARD_TEXT_MAX_LENGTH = 200;

export type CardInput = { front: string; back: string };
export type CardFieldErrors = { front?: string; back?: string };

export type CardValidation =
  | { ok: true; value: CardInput }
  | { ok: false; errors: CardFieldErrors };

export function validateCard(input: CardInput): CardValidation {
  const front = input.front.trim();
  const back = input.back.trim();
  const errors: CardFieldErrors = {};

  if (front === "") {
    errors.front = "Front is required";
  } else if (charLength(front) > CARD_TEXT_MAX_LENGTH) {
    errors.front = `Front must be ${CARD_TEXT_MAX_LENGTH} characters or fewer`;
  }
  if (back === "") errors.back = "Back is required";

  if (errors.front || errors.back) {
    return { ok: false, errors };
  }
  return { ok: true, value: { front, back } };
}
