import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { startSession } from "@/server/service";
import { createSupabaseRepository } from "@/server/supabase-repository";
import { StudySession } from "./study-session";

export default function StudyPage({ params }: PageProps<"/decks/[id]/study">) {
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-col gap-6 p-6">
      <Suspense fallback={<p className="text-gray-600">Loading cards…</p>}>
        {params.then(({ id }) => (
          <StudyView deckId={id} />
        ))}
      </Suspense>
    </main>
  );
}

async function StudyView({ deckId }: { deckId: string }) {
  const session = await startSession(createSupabaseRepository(), deckId);
  if (!session) notFound();

  return (
    <>
      <Link href={`/decks/${deckId}`} className="self-start underline">
        ← {session.deck.name}
      </Link>
      <h1 className="text-3xl font-bold break-words">Study: {session.deck.name}</h1>
      {session.cards.length === 0 ? (
        <div className="flex flex-col gap-2">
          <p className="text-gray-600">No cards yet. Add some cards to this deck first.</p>
          <Link href={`/decks/${deckId}`} className="self-start underline">
            Back to the deck
          </Link>
        </div>
      ) : (
        <StudySession deckId={deckId} cards={session.cards} />
      )}
    </>
  );
}
