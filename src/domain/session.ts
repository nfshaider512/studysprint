// The state of one Study Session in the browser. The card order is fixed
// when the session starts and never changes during it.
export type StudySessionState<C> = {
  readonly cards: readonly C[];
  readonly index: number; // position of the current card; cards.length once complete
  readonly revealed: boolean; // whether the back is showing
};

export function newSessionState<C>(cards: readonly C[]): StudySessionState<C> {
  return { cards: [...cards], index: 0, revealed: false };
}

// True once every card has been answered.
export function isComplete(session: StudySessionState<unknown>): boolean {
  return session.index >= session.cards.length;
}

// The card on screen, or null once the session is complete.
export function currentCard<C>(session: StudySessionState<C>): C | null {
  return isComplete(session) ? null : session.cards[session.index];
}

// "n of total" for the card on screen (stays at total once complete).
export function position(session: StudySessionState<unknown>): { current: number; total: number } {
  const total = session.cards.length;
  return { current: Math.min(session.index + 1, total), total };
}

// Show answer: reveal the back of the current card.
export function reveal<C>(session: StudySessionState<C>): StudySessionState<C> {
  return { ...session, revealed: true };
}

// Move on after the current card's answer has been saved. Only allowed once
// the back is showing; each card is shown once, so there is no going back.
export function advance<C>(session: StudySessionState<C>): StudySessionState<C> {
  if (!session.revealed || isComplete(session)) return session;
  return { ...session, index: session.index + 1, revealed: false };
}
