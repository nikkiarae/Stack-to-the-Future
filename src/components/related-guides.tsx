import Link from "next/link";
import { findGuide } from "@/content/guides";

export function RelatedGuides({ slugs }: { slugs?: string[] }) {
  const items = (slugs ?? []).flatMap((slug) => {
    const guide = findGuide(slug);
    return guide ? [guide] : [];
  });

  if (items.length === 0) return null;

  return (
    <section className="panel reading-panel">
      <h2>Related guides</h2>
      <ul>
        {items.map((guide) => (
          <li key={guide.slug}><Link href={`/guides/${guide.slug}`}>{guide.shortTitle}</Link></li>
        ))}
      </ul>
    </section>
  );
}
