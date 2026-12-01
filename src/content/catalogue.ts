import { type AreaSlug, areas } from "./areas";
import { type TopicTag, tags } from "./tags";
import type { Guide } from "./types";

export type CatalogueArea = AreaSlug | "seo";

export type GuideCardData = Pick<Guide, "slug" | "title" | "intro" | "tags"> & {
  area: CatalogueArea;
  lessonCount: number;
};

export type CatalogueLesson = {
  slug: string;
  title: string;
  summary: string;
  tags: TopicTag[];
};

export type CatalogueGuide = {
  card: GuideCardData;
  shortTitle: string;
  description: string;
  lessons: CatalogueLesson[];
};

export function catalogueAreaLabel(area: CatalogueArea) {
  return area === "seo" ? "SEO" : areas[area].title;
}

export function getGuideCard(guide: Guide): GuideCardData {
  return {
    slug: guide.slug,
    title: guide.title,
    intro: guide.intro,
    tags: guide.tags,
    area: guide.area ?? "seo",
    lessonCount: guide.sections.reduce((total, section) => total + section.lessons.length, 0),
  };
}

function normalise(value: string) {
  return value.normalize("NFKD").toLowerCase().replace(/\p{M}/gu, "").replace(/[^a-z0-9]+/g, " ").trim();
}

export function filterCatalogue(catalogue: CatalogueGuide[], filter: {
  query: string;
  area: CatalogueArea | "";
  tag: TopicTag | "";
}) {
  const terms = normalise(filter.query).split(/\s+/).filter(Boolean);
  const searching = terms.length > 0 || Boolean(filter.tag);

  return catalogue.flatMap(({ card, shortTitle, description, lessons }) => {
    if (filter.area && card.area !== filter.area) return [];
    if (!searching) return [{ card, lessons: [] }];

    const guideText = normalise([card.slug, card.title, shortTitle, card.intro, description, catalogueAreaLabel(card.area), ...card.tags.map((tag) => tags[tag])].join(" "));
    const guideMatches = (!filter.tag || card.tags.includes(filter.tag)) && terms.every((term) => guideText.includes(term));

    const matchingLessons = lessons.filter((lesson) => {
      if (filter.tag && !lesson.tags.includes(filter.tag)) return false;
      const lessonText = normalise([lesson.slug, lesson.title, lesson.summary, ...lesson.tags.map((tag) => tags[tag])].join(" "));
      return (terms.length === 0 || terms.some((term) => lessonText.includes(term))) &&
        terms.every((term) => lessonText.includes(term) || guideText.includes(term));
    });

    return guideMatches || matchingLessons.length ? [{ card, lessons: matchingLessons }] : [];
  });
}
