import Link from "next/link";
import { GuideCard } from "@/components/guide-card";
import type { GuideCardData, CatalogueLesson } from "@/content/catalogue";

type Result = { card: GuideCardData; lessons: CatalogueLesson[] };

export function GuideResults({ results }: { results: Result[] }) {
  return (
    <ul className="catalogue-grid">
      {results.map(({ card, lessons }) => (
        <li key={card.slug} className="catalogue-result">
          <GuideCard guide={card} />
          {lessons.length > 0 && (
            <div className="matched-lessons">
              <p>{lessons.length === 1 ? "Matching lesson" : `${lessons.length} matching lessons`}</p>
              <ul>
                {lessons.slice(0, 3).map(({ slug, title }) => (
                  <li key={slug}><Link href={`/guides/${card.slug}/${slug}`}>{title}</Link></li>
                ))}
              </ul>
              {lessons.length > 3 && (
                <details>
                  <summary>Show {lessons.length - 3} more</summary>
                  <ul>
                    {lessons.slice(3).map(({ slug, title }) => (
                      <li key={slug}><Link href={`/guides/${card.slug}/${slug}`}>{title}</Link></li>
                    ))}
                  </ul>
                </details>
              )}
            </div>
          )}
        </li>
      ))}
    </ul>
  );
}
