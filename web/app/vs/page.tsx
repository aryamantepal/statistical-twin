import type { Metadata } from "next";
import VsApp from "@/components/VsApp";

export const metadata: Metadata = {
  title: "Head to head · Statistical Twin",
  description: "Compare two player-seasons across 13 per-90 stats.",
  robots: { index: false },
};

/** Bare /vs. Pairs live at /vs/<a>/<b>, which renders any pair on demand. */
export default function Page() {
  return <VsApp />;
}
