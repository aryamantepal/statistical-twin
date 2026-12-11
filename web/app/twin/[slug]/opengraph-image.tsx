import { notFound } from "next/navigation";
import { OG_SIZE, twinCard } from "@/lib/og-card";
import { core, prerenderedSlugs } from "@/lib/server-data";

export const alt = "A player-season and its nearest statistical twin";
export const size = OG_SIZE;
export const contentType = "image/png";
// Cards outside prerenderedSlugs() render on their first request and are cached from then on.
export const dynamicParams = true;

export function generateStaticParams() {
  return prerenderedSlugs().map((slug) => ({ slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { data, bySlug } = core();
  const s = bySlug.get(slug);
  if (s === undefined) notFound();
  return twinCard(data, s);
}
