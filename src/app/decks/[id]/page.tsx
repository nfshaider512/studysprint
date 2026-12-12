import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getDeckWithCards } from "@/server/service";
import { createSupabaseRepository } from "@/server/supabase-repository";
import { AddCardForm } from "./add-card-form";

export default function DeckPage({ params }: PageProps<"/decks/[id]">) {
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-col gap-8 p-6">
      <Link href="/" className="self-start underline">
        ← All decks
      </Link>
      <Suspense fallback={<p className="text-gray-600">Loading deck…</p>}>
        {params.then(({ id }) => (
          <DeckView deckId={id} />
        ))}
      </Suspense>
    </main>
  );
}

async function DeckView({ deckId }: { deckId: string }) {
  const loaded = await getDeckWithCards(createSupabaseRepository(), deckId);
  if (!loaded) notFound();
  const { deck, cards } = loaded;

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl font-bold break-words">{deck.name}</h1>
        <Link
          href={`/decks/${deck.id}/study`}
          className="rounded bg-gray-900 px-4 py-2 text-white"
        >
          Study
        </Link>
      </div>
      <section aria-labelledby="add-card-heading" className="flex flex-col gap-3">
        <h2 id="add-card-heading" className="text-xl font-semibold">
          Add a card
        </h2>
        <AddCardForm deckId={deck.id} />
      </section>
      <section aria-labelledby="cards-heading" className="flex flex-col gap-3">
        <h2 id="cards-heading" className="text-xl font-semibold">
          Cards
        </h2>
        {cards.length === 0 ? (
          <p className="text-gray-600">No cards yet. Add your first card above.</p>
        ) : (
          <ol className="flex flex-col gap-2">
            {cards.map((card) => (
              <li key={card.id} className="rounded border border-gray-300 px-4 py-3">
                <p className="font-medium break-words">{card.front}</p>
                <p className="break-words text-gray-700">{card.back}</p>
                <p className="text-sm text-gray-600">Box {card.box}</p>
              </li>
            ))}
          </ol>
        )}
      </section>
    </>
  );
}
