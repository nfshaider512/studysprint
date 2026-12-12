import { Suspense } from "react";
import { CreateDeckForm } from "./create-deck-form";
import { DeckList } from "./deck-list";
import { mutedText, pageShell } from "./ui/styles";

export default function Home() {
  return (
    <main className={pageShell}>
      <header className="flex flex-col gap-2">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">StudySprint</h1>
        <p className={mutedText}>
          Flashcards in five boxes. Cards you know move up; cards you miss go back to Box 1.
        </p>
      </header>
      <section aria-labelledby="create-deck-heading" className="flex flex-col gap-3">
        <h2 id="create-deck-heading" className="text-xl font-bold">
          Create a deck
        </h2>
        <CreateDeckForm />
      </section>
      <section aria-labelledby="decks-heading" className="flex flex-col gap-3">
        <h2 id="decks-heading" className="text-xl font-bold">
          Your decks
        </h2>
        <Suspense fallback={<p className={mutedText}>Loading decks…</p>}>
          <DeckList />
        </Suspense>
      </section>
    </main>
  );
}
