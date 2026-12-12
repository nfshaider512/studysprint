import Link from "next/link";
import { connection } from "next/server";
import { listDecks } from "@/server/service";
import { createSupabaseRepository } from "@/server/supabase-repository";
import { mutedText } from "./ui/styles";

// The sheets behind are drawn with box-shadows (card colour, then an edge
// line), so they never widen the page.
const deckCard =
  "flex min-h-14 items-center rounded-md border-t-2 border-accent bg-card px-5 py-3 text-lg font-bold wrap-anywhere " +
  "shadow-[4px_5px_0_-1px_var(--color-card),4px_5px_0_0_#c9c3b5,8px_10px_0_-1px_var(--color-card),8px_10px_0_0_#c9c3b5,0_8px_20px_-14px_#5b574f80] " +
  "transition-[translate,box-shadow,color] duration-200 ease-out hover:-translate-y-0.5 hover:text-accent " +
  "hover:shadow-[4px_5px_0_-1px_var(--color-card),4px_5px_0_0_#c9c3b5,8px_10px_0_-1px_var(--color-card),8px_10px_0_0_#c9c3b5,0_14px_24px_-14px_#5b574f99] " +
  "motion-reduce:transition-none motion-reduce:hover:translate-y-0";

export async function DeckList() {
  await connection(); // read decks at request time, never at build time
  const decks = await listDecks(createSupabaseRepository());

  if (decks.length === 0) {
    return <p className={mutedText}>No decks yet. Create your first deck above.</p>;
  }

  // Each deck is a small stack of index cards: the top card, with two
  // offset sheets behind it, lifts slightly on hover.
  return (
    <ul className="flex flex-col gap-6 pr-3 pb-3">
      {decks.map((deck) => (
        <li key={deck.id}>
          <Link href={`/decks/${deck.id}`} className={deckCard}>
            {deck.name}
          </Link>
        </li>
      ))}
    </ul>
  );
}
