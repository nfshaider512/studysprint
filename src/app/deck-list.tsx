import Link from "next/link";
import { connection } from "next/server";
import { listDecks } from "@/server/service";
import { createSupabaseRepository } from "@/server/supabase-repository";
import { mutedText } from "./ui/styles";

export async function DeckList() {
  await connection(); // read decks at request time, never at build time
  const decks = await listDecks(createSupabaseRepository());

  if (decks.length === 0) {
    return <p className={mutedText}>No decks yet. Create your first deck above.</p>;
  }

  // Ruled like an index card: one line per deck.
  return (
    <ul className="border-t border-accent-tint">
      {decks.map((deck) => (
        <li key={deck.id} className="border-b border-accent-tint">
          <Link
            href={`/decks/${deck.id}`}
            className="flex min-h-12 items-center py-3 text-lg font-bold wrap-anywhere hover:text-accent"
          >
            {deck.name}
          </Link>
        </li>
      ))}
    </ul>
  );
}
