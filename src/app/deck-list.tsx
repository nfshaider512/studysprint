import Link from "next/link";
import { connection } from "next/server";
import { listDecks } from "@/server/service";
import { createSupabaseRepository } from "@/server/supabase-repository";

export async function DeckList() {
  await connection(); // read decks at request time, never at build time
  const decks = await listDecks(createSupabaseRepository());

  if (decks.length === 0) {
    return <p className="text-gray-600">No decks yet. Create your first deck above.</p>;
  }

  return (
    <ul className="flex flex-col gap-2">
      {decks.map((deck) => (
        <li key={deck.id}>
          <Link
            href={`/decks/${deck.id}`}
            className="block rounded border border-gray-300 px-4 py-3 hover:bg-gray-50"
          >
            {deck.name}
          </Link>
        </li>
      ))}
    </ul>
  );
}
