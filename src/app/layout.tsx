import type { Metadata } from "next";
import { Atkinson_Hyperlegible } from "next/font/google";
import "./globals.css";
import { GuidedTour } from "./ui/guided-tour";

// Designed for legibility, which suits reading flashcards at speed.
const atkinson = Atkinson_Hyperlegible({
  variable: "--font-atkinson",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "StudySprint",
  description: "Flashcards with a five-box Leitner system",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${atkinson.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans text-base leading-relaxed">
        {/* px-3/sm:px-6 plus the button's own px-2 lines its text up with pageShell (px-5/sm:px-8). */}
        <div className="mx-auto flex w-full max-w-2xl justify-end px-3 pt-2 sm:px-6">
          <GuidedTour />
        </div>
        {children}
      </body>
    </html>
  );
}
