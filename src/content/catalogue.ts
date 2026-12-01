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
  const query = normalise(filter.query);
  const terms = query ? query.split(/\s+/) : [];
  const inArea = catalogue.filter(({ card }) => !filter.area || card.area === filter.area);
  if (terms.length === 0 && !filter.tag) {
    return inArea.map(({ card }) => ({ card, lessons: [] }));
  }

  const exactPhrase = (text: string) => terms.length > 1 && ` ${text} `.includes(` ${query} `);
  const candidates = inArea.flatMap(({ card, shortTitle, description, lessons }) => {
    const guideText = normalise([card.slug, card.title, shortTitle, card.intro, description, catalogueAreaLabel(card.area), ...card.tags.map((tag) => tags[tag])].join(" "));
    const guideMatches = (!filter.tag || card.tags.includes(filter.tag)) && terms.every((term) => guideText.includes(term));

    const matchingLessons = lessons.flatMap((lesson) => {
      if (filter.tag && !lesson.tags.includes(filter.tag)) return [];
      const lessonText = normalise([lesson.slug, lesson.title, lesson.summary, ...lesson.tags.map((tag) => tags[tag])].join(" "));
      const matches = (terms.length === 0 || terms.some((term) => lessonText.includes(term))) &&
        terms.every((term) => lessonText.includes(term) || guideText.includes(term));
      return matches ? [{ lesson, phrase: exactPhrase(lessonText) }] : [];
    });

    return guideMatches || matchingLessons.length
      ? [{ card, matchingLessons, guidePhrase: guideMatches && exactPhrase(guideText) }]
      : [];
  });

  // Prefer a recognised multi-word topic over unrelated pages sharing individual words.
  const hasPhraseMatch = candidates.some(({ guidePhrase, matchingLessons }) =>
    guidePhrase || matchingLessons.some(({ phrase }) => phrase),
  );

  return candidates.flatMap(({ card, matchingLessons, guidePhrase }) => {
    const lessons = matchingLessons.filter(({ phrase }) => !hasPhraseMatch || phrase).map(({ lesson }) => lesson);
    return !hasPhraseMatch || guidePhrase || lessons.length > 0 ? [{ card, lessons }] : [];
  });
}
