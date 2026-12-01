import type { Metadata } from "next";
import { PanelsTopLeft } from "lucide-react";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { GuideCard } from "@/components/guide-card";
import { areaSlugs, areas, isAreaSlug } from "@/content/areas";
import { getGuideCard } from "@/content/catalogue";
import { guides } from "@/content/guides";
import { pageMetadata } from "@/lib/site";

type AreaPageProps = { params: Promise<{ area: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return areaSlugs.map((area) => ({ area }));
}

async function getArea(params: AreaPageProps["params"]) {
  const { area } = await params;
  if (!isAreaSlug(area)) notFound();
  return { ...areas[area], slug: area, path: `/areas/${area}` };
}

export async function generateMetadata({ params }: AreaPageProps): Promise<Metadata> {
  const area = await getArea(params);
  return pageMetadata(area);
}

export default async function AreaPage({ params }: AreaPageProps) {
  const area = await getArea(params);

  return (
    <div className="shell guide-page area-page">
      <Breadcrumbs items={[{ label: area.title, path: area.path }]} />
      <header className="page-heading">
        <span className="topic-icon"><PanelsTopLeft size={25} aria-hidden="true" /></span>
        <h1>{area.title}</h1>
        <p className="page-intro">{area.description}</p>
      </header>
      <section className="area-guides" aria-labelledby="area-guides-heading">
        <div className="section-heading"><h2 id="area-guides-heading">{area.title} guides</h2></div>
        <div className="guide-cards">
          {guides.filter((guide) => guide.area === area.slug).map((guide) => <GuideCard key={guide.slug} guide={getGuideCard(guide)} />)}
        </div>
      </section>
    </div>
  );
}
