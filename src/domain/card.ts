import { charLength } from "./text";

export const CARD_TEXT_MAX_LENGTH = 200;

export type CardInput = { front: string; back: string };
export type CardFieldErrors = { front?: string; back?: string };

export type CardValidation =
  | { ok: true; value: CardInput }
  | { ok: false; errors: CardFieldErrors };

// Returns the error for one trimmed card field, or undefined if it's valid.
function fieldError(label: "Front" | "Back", value: string): string | undefined {
  if (value === "") return `${label} is required`;
  if (charLength(value) > CARD_TEXT_MAX_LENGTH) {
    return `${label} must be ${CARD_TEXT_MAX_LENGTH} characters or fewer`;
  }
  return undefined;
}

export function validateCard(input: CardInput): CardValidation {
  const front = input.front.trim();
  const back = input.back.trim();
  const errors: CardFieldErrors = {};

  const frontError = fieldError("Front", front);
  const backError = fieldError("Back", back);
  if (frontError) errors.front = frontError;
  if (backError) errors.back = backError;

  if (frontError || backError) {
    return { ok: false, errors };
  }
  return { ok: true, value: { front, back } };
}
