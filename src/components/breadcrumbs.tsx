import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { StructuredData } from "@/components/structured-data";
import { absoluteUrl } from "@/lib/site";

type Crumb = { label: string; path: string };

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const entries = [{ label: "Home", path: "/" }, ...items];

  return (
    <>
      {absoluteUrl("/") && (
        <StructuredData data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: entries.map(({ label, path }, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: label,
            item: absoluteUrl(path),
          })),
        }} />
      )}
      <nav aria-label="Breadcrumb" className="breadcrumbs">
        <ol>
          {entries.map(({ label, path }, index) => (
            <li key={path}>
              {index > 0 && <ChevronRight size={13} aria-hidden="true" />}
              {index === entries.length - 1
                ? <span aria-current="page">{label}</span>
                : <Link href={path}>{label}</Link>}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}
