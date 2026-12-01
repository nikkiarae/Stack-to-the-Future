"use client";

import { Search } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useEffect, useSyncExternalStore } from "react";
import { GuideResults } from "@/components/guide-results";
import { areaSlugs, isAreaSlug } from "@/content/areas";
import { type CatalogueGuide, catalogueAreaLabel, filterCatalogue } from "@/content/catalogue";
import { isTopicTag, tags, topicTags } from "@/content/tags";

const filterEvent = "guide-explorer:filters";
const filterKeys = ["q", "area", "tag"] as const;
const catalogueAreas = ["seo", ...areaSlugs] as const;

function subscribe(notify: () => void) {
  window.addEventListener("popstate", notify);
  window.addEventListener(filterEvent, notify);
  return () => {
    window.removeEventListener("popstate", notify);
    window.removeEventListener(filterEvent, notify);
  };
}

function getQueryString() {
  return window.location.search.slice(1);
}

function updateFilters(updates: Partial<Record<(typeof filterKeys)[number], string>>) {
  const next = new URL(window.location.href);
  for (const key of filterKeys) {
    const value = updates[key];
    if (value === undefined) continue;
    if (value) next.searchParams.set(key, value);
    else next.searchParams.delete(key);
  }

  if (next.href === window.location.href) return;

  window.history.replaceState(null, "", next);
  window.dispatchEvent(new Event(filterEvent));
}

export function GuideExplorer({ catalogue }: { catalogue: CatalogueGuide[] }) {
  // Observe App Router navigation as well as our synchronous input updates.
  const routeSearch = useSearchParams().toString();
  const searchString = useSyncExternalStore(subscribe, getQueryString, () => routeSearch);
  // App Router commits the new address after rendering this client boundary.
  useEffect(() => {
    window.dispatchEvent(new Event(filterEvent));
  }, [routeSearch]);
  const params = new URLSearchParams(searchString);
  const query = (params.get("q") ?? "").slice(0, 120);
  const rawArea = params.get("area") ?? "";
  const rawTag = params.get("tag") ?? "";
  const area = rawArea === "seo" || isAreaSlug(rawArea) ? rawArea : "";
  const tag = isTopicTag(rawTag) ? rawTag : "";
  const results = filterCatalogue(catalogue, { query, area, tag });
  const active = Boolean(query || area || tag);
  const clear = () => updateFilters({ q: "", area: "", tag: "" });

  return (
    <>
      <search className="explorer-controls panel" aria-label="Find guides and lessons">
        <div className="explorer-search">
          <label htmlFor="guide-search">Search guides and lessons</label>
          <div className="explorer-input">
            <Search size={21} aria-hidden="true" />
            <input id="guide-search" name="q" type="search" placeholder="Try cookies, robots.txt, or funnels" maxLength={120} value={query} onChange={(event) => updateFilters({ q: event.currentTarget.value })} />
          </div>
        </div>
        <div>
          <label htmlFor="guide-area">Area</label>
          <select id="guide-area" value={area} onChange={(event) => updateFilters({ area: event.currentTarget.value })}>
            <option value="">All areas</option>
            {catalogueAreas.map((item) => <option key={item} value={item}>{catalogueAreaLabel(item)}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="guide-topic">Topic</label>
          <select id="guide-topic" value={tag} onChange={(event) => updateFilters({ tag: event.currentTarget.value })}>
            <option value="">All topics</option>
            {topicTags.map((item) => <option key={item} value={item}>{tags[item]}</option>)}
          </select>
        </div>
      </search>
      <div className="explorer-status">
        <p aria-live="polite">{results.length === 1 ? "1 guide" : `${results.length} guides`}{active ? " found" : " to explore"}</p>
        <button type="button" onClick={clear} disabled={!active}>Clear filters</button>
      </div>
      {results.length > 0 ? (
        <GuideResults results={results} />
      ) : (
        <div className="panel explorer-empty">
          <h2>No matching guides</h2>
          <p>Try a broader search or clear a filter.</p>
        </div>
      )}
    </>
  );
}
