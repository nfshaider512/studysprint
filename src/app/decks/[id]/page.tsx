import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getDeckWithCards } from "@/server/service";
import { createSupabaseRepository } from "@/server/supabase-repository";
import { countByBox } from "@/domain/box-counts";
import { BoxCountsRow } from "@/app/ui/box-counts";
import { BoxPips } from "@/app/ui/box-pips";
import { mutedText, pageShell, primaryButton, textLink } from "@/app/ui/styles";
import { AddCardForm } from "./add-card-form";
import { DeleteDeck } from "./delete-deck";

export default function DeckPage({ params }: PageProps<"/decks/[id]">) {
  return (
    <main className={pageShell}>
      <Link href="/" className={`${textLink} self-start`}>
        ← All decks
      </Link>
      <Suspense fallback={<p className={mutedText}>Loading deck…</p>}>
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
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="min-w-0 text-4xl font-bold tracking-tight break-words">{deck.name}</h1>
        <Link href={`/decks/${deck.id}/study`} className={primaryButton}>
          Study
        </Link>
      </div>
      <BoxCountsRow counts={countByBox(cards.map((card) => card.box))} size="large" />
      <section aria-labelledby="add-card-heading" className="flex flex-col gap-3">
        <h2 id="add-card-heading" className="text-xl font-bold">
          Add a card
        </h2>
        <AddCardForm deckId={deck.id} />
      </section>
      <section aria-labelledby="cards-heading" className="flex flex-col gap-3">
        <h2 id="cards-heading" className="text-xl font-bold">
          Cards
        </h2>
        {cards.length === 0 ? (
          <p className={mutedText}>No cards yet. Add your first card above.</p>
        ) : (
          <ol className="border-t border-accent-tint">
            {cards.map((card) => (
              <li
                key={card.id}
                className="flex flex-col gap-1 border-b border-accent-tint py-3 sm:flex-row sm:items-start sm:justify-between sm:gap-6"
              >
                <div className="min-w-0">
                  <p className="font-bold break-words">{card.front}</p>
                  <p className={`break-words ${mutedText}`}>{card.back}</p>
                </div>
                <span className="shrink-0">
                  <BoxPips box={card.box} />
                </span>
              </li>
            ))}
          </ol>
        )}
      </section>
      <section className="border-t border-accent-tint pt-6">
        <DeleteDeck deckId={deck.id} deckName={deck.name} cardCount={cards.length} />
      </section>
    </>
  );
}
