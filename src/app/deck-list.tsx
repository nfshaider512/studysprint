import Link from "next/link";
import { connection } from "next/server";
import { listDecks } from "@/server/service";
import { createSupabaseRepository } from "@/server/supabase-repository";
import { BoxCountsRow } from "./ui/box-counts";
import { mutedText } from "./ui/styles";

// The stacked sheets come from the shadow-deck tokens in globals.css. The
// link covers the whole card, so the counts below the name stay clickable
// without becoming part of the link's name.
const deckCard =
  "relative flex flex-col gap-3 rounded-md border-t-2 border-accent bg-card px-5 pt-3 pb-2 " +
  "shadow-deck transition-[translate,box-shadow] duration-200 ease-out " +
  "hover:-translate-y-0.5 hover:shadow-deck-raised " +
  "has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent " +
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
        <li key={deck.id} className={deckCard}>
          <Link
            href={`/decks/${deck.id}`}
            className="text-lg font-bold wrap-anywhere after:absolute after:inset-0 after:rounded-md hover:text-accent focus-visible:outline-none"
          >
            {deck.name}
          </Link>
          <BoxCountsRow counts={deck.boxCounts} />
        </li>
      ))}
    </ul>
  );
}
