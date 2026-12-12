import { Suspense } from "react";
import { CreateDeckForm } from "./create-deck-form";
import { DeckList } from "./deck-list";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-col gap-8 p-6">
      <h1 className="text-3xl font-bold">StudySprint</h1>
      <section aria-labelledby="create-deck-heading" className="flex flex-col gap-3">
        <h2 id="create-deck-heading" className="text-xl font-semibold">
          Create a deck
        </h2>
        <CreateDeckForm />
      </section>
      <section aria-labelledby="decks-heading" className="flex flex-col gap-3">
        <h2 id="decks-heading" className="text-xl font-semibold">
          Your decks
        </h2>
        <Suspense fallback={<p className="text-gray-600">Loading decks…</p>}>
          <DeckList />
        </Suspense>
      </section>
    </main>
  );
}
