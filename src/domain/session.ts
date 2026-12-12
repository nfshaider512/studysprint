// The state of one Study Session in the browser. The card order is fixed
// when the session starts and never changes during it.
export type StudySession<C> = {
  readonly cards: readonly C[];
  readonly index: number; // position of the current card
  readonly revealed: boolean; // whether the back is showing
};

export function startStudySession<C>(cards: readonly C[]): StudySession<C> {
  return { cards: [...cards], index: 0, revealed: false };
}

export function currentCard<C>(session: StudySession<C>): C {
  return session.cards[session.index];
}

export function position(session: StudySession<unknown>): { current: number; total: number } {
  return { current: session.index + 1, total: session.cards.length };
}

// Show answer: reveal the back of the current card.
export function reveal<C>(session: StudySession<C>): StudySession<C> {
  return { ...session, revealed: true };
}

// Move on after the current card's answer has been saved. Only allowed once
// the back is showing; each card is shown once, so there is no going back.
export function advance<C>(session: StudySession<C>): StudySession<C> {
  if (!session.revealed) return session;
  return { ...session, index: session.index + 1, revealed: false };
}
