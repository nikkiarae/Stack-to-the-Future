import type { CodeExample, Lesson } from "../types";
import { securityExamples } from "./security";
import { seoExamples } from "./seo";

const examples: Readonly<Record<string, Record<string, CodeExample>>> = {
  seo: seoExamples,
  "frontend-security": securityExamples,
};

export function lessonExample(guideSlug: string, lesson: Lesson): CodeExample | undefined {
  return lesson.example ?? examples[guideSlug]?.[lesson.slug];
}
