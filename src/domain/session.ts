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
