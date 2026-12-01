"use client";

import { Button, Checkbox, ProgressBar } from "@heroui/react";
import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { useState, useSyncExternalStore } from "react";

type ChecklistSection = {
  slug: string;
  title: string;
  lessons: { slug: string; title: string; summary: string }[];
};

const progressEvent = "stack-checklist-change";
const emptyProgress = "[]";
const memory = new Map<string, string>();

function subscribe(notify: () => void) {
  window.addEventListener("storage", notify);
  window.addEventListener(progressEvent, notify);
  return () => {
    window.removeEventListener("storage", notify);
    window.removeEventListener(progressEvent, notify);
  };
}

function readProgress(key: string) {
  const fallback = memory.get(key);
  if (fallback !== undefined) return fallback;

  try {
    return window.localStorage.getItem(key) ?? emptyProgress;
  } catch {
    return emptyProgress;
  }
}

function parseProgress(raw: string) {
  try {
    const value: unknown = JSON.parse(raw);
    return new Set<string>(Array.isArray(value) ? value.filter((item) => typeof item === "string") : []);
  } catch {
    return new Set<string>();
  }
}

function writeProgress(key: string, slug: string, checked: boolean) {
  const progress = parseProgress(readProgress(key));
  if (checked) progress.add(slug);
  else progress.delete(slug);

  const value = JSON.stringify([...progress]);
  try {
    window.localStorage.setItem(key, value);
    memory.delete(key);
  } catch {
    memory.set(key, value);
  }
  window.dispatchEvent(new Event(progressEvent));
}

export function Checklist({ guideSlug, sections }: { guideSlug: string; sections: ChecklistSection[] }) {
  const key = `stack-to-the-future:checklist:v1:${guideSlug}`;
  const raw = useSyncExternalStore(subscribe, () => readProgress(key), () => emptyProgress);
  const checked = parseProgress(raw);
  const [onlyRemaining, setOnlyRemaining] = useState(false);
  const lessons = sections.flatMap((section) => section.lessons);
  const complete = lessons.filter((lesson) => checked.has(lesson.slug)).length;

  return (
    <section aria-labelledby="checklist-heading" className="checklist">
      <div className="section-heading">
        <div>
          <h2 id="checklist-heading">Your checklist</h2>
          <p>Track what you’ve checked. Open any item to learn how it works.</p>
        </div>
      </div>
      <div className="checklist-status panel">
        <div>
          <p className="font-semibold" aria-live="polite">{complete} of {lessons.length} checked</p>
          <ProgressBar aria-label="Checklist progress" value={complete} maxValue={lessons.length} className="check-progress">
            <ProgressBar.Track><ProgressBar.Fill /></ProgressBar.Track>
          </ProgressBar>
        </div>
        <div className="check-filter" role="group" aria-label="Checklist view">
          <Button size="sm" variant="ghost" className="filter-button" aria-pressed={!onlyRemaining} onPress={() => setOnlyRemaining(false)}>All items</Button>
          <Button size="sm" variant="ghost" className="filter-button" aria-pressed={onlyRemaining} onPress={() => setOnlyRemaining(true)}>Remaining</Button>
        </div>
      </div>
      {onlyRemaining && complete === lessons.length && <p className="panel empty-checklist">Everything on this checklist is complete.</p>}
      {sections.map((section) => {
        const visible = onlyRemaining ? section.lessons.filter((lesson) => !checked.has(lesson.slug)) : section.lessons;
        if (visible.length === 0) return null;

        return (
          <div className="checklist-group" key={section.slug}>
            <h3>{section.title}</h3>
            <ul className="panel checklist-rows">
              {visible.map((lesson) => (
                <li className="checklist-row" key={lesson.slug}>
                  <Checkbox
                    className="checklist-checkbox"
                    aria-label={`Mark ${lesson.title} as checked`}
                    isSelected={checked.has(lesson.slug)}
                    onChange={(next) => writeProgress(key, lesson.slug, next)}
                  >
                    <Checkbox.Content>
                      <Checkbox.Control><Checkbox.Indicator /></Checkbox.Control>
                    </Checkbox.Content>
                  </Checkbox>
                  <Link href={`/guides/${guideSlug}/${lesson.slug}`} className="checklist-link">
                    <span><strong>{lesson.title}</strong><span>{lesson.summary}</span></span>
                    <ChevronRight size={19} aria-hidden="true" className="muted-icon" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </section>
  );
}
