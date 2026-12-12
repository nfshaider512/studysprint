import Link from "next/link";

export default function DeckNotFound() {
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-col gap-3 p-6">
      <h1 className="text-3xl font-bold">Deck not found</h1>
      <p>This deck doesn&apos;t exist.</p>
      <Link href="/" className="self-start underline">
        Back to all decks
      </Link>
    </main>
  );
}
