// Shared class lists so every page uses the same controls.
const buttonShape =
  "inline-flex items-center justify-center gap-2 rounded-md px-5 py-2 font-bold transition-transform duration-100 " +
  "active:scale-[0.98] disabled:opacity-60 disabled:active:scale-100 motion-reduce:transition-none motion-reduce:active:scale-100";
const accentFill = "bg-accent text-white";
const inkOutline = "border-2 border-ink bg-card text-ink";

export const primaryButton = `${buttonShape} min-h-11 ${accentFill}`;
export const secondaryButton = `${buttonShape} min-h-11 ${inkOutline}`;

// Larger buttons for the study session (Show answer, Got it, Missed it).
export const studyPrimaryButton = `${buttonShape} min-h-12 text-lg ${accentFill}`;
export const studySecondaryButton = `${buttonShape} min-h-12 text-lg ${inkOutline}`;

// Only for the final "Yes, delete deck": the error colour, so the one accent
// stays for primary actions. White on #a12a1f is 6.5:1.
export const dangerButton = `${buttonShape} min-h-12 text-lg bg-error text-white`;

export const textLink = "font-bold text-accent underline underline-offset-4";

export const field =
  "w-full rounded-md border border-line bg-card px-3 py-2 text-ink aria-invalid:border-error";

export const errorText = "text-error";

export const mutedText = "text-muted";

export const pageShell = "mx-auto flex w-full max-w-2xl flex-col gap-10 px-5 py-8 sm:px-8 sm:py-12";
