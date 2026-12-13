import { notFound } from "next/navigation";
import { OG_SIZE, twinCard } from "@/lib/og-card";
import { core } from "@/lib/server-data";

export const alt = "A player-season and its nearest statistical twin";
export const size = OG_SIZE;
export const contentType = "image/png";
// Cards are ~90 KB each, so none is prerendered: each renders on its first request (usually when a link
// is shared) and is cached from then on.
export const dynamicParams = true;

export function generateStaticParams() {
  return [];
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { data, bySlug } = core();
  const s = bySlug.get(slug);
  if (s === undefined) notFound();
  return twinCard(data, s);
}
