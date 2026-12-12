import Link from "next/link";
import { pageShell, textLink } from "@/app/ui/styles";

export default function DeckNotFound() {
  return (
    <main className={pageShell}>
      <div className="flex flex-col gap-3">
        <h1 className="text-4xl font-bold tracking-tight">Deck not found</h1>
        <p>This deck doesn&apos;t exist.</p>
        <Link href="/" className={`${textLink} self-start`}>
          Back to all decks
        </Link>
      </div>
    </main>
  );
}
