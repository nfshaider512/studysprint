import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { startSession } from "@/server/service";
import { createSupabaseRepository } from "@/server/supabase-repository";
import { mutedText, pageShell, textLink } from "@/app/ui/styles";
import { StudySession } from "./study-session";

export default function StudyPage({ params }: PageProps<"/decks/[id]/study">) {
  return (
    <main className={pageShell}>
      <Suspense fallback={<p className={mutedText}>Loading cards…</p>}>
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
      <div className="flex flex-col gap-4">
        <Link href={`/decks/${deckId}`} className={`${textLink} self-start break-words`}>
          ← {session.deck.name}
        </Link>
        <h1 className="text-3xl font-bold tracking-tight break-words">Study: {session.deck.name}</h1>
      </div>
      {session.cards.length === 0 ? (
        <div className="flex flex-col gap-2">
          <p className={mutedText}>No cards yet. Add some cards to this deck first.</p>
          <Link href={`/decks/${deckId}`} className={`${textLink} self-start`}>
            Back to the deck
          </Link>
        </div>
      ) : (
        <StudySession deckId={deckId} cards={session.cards} />
      )}
    </>
  );
}
