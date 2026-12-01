"use client";

import { Input, Switch } from "@heroui/react";
import { ScanSearch } from "lucide-react";
import { useState } from "react";

export function SearchPreview() {
  const [title, setTitle] = useState("Technical SEO checklist");
  const [description, setDescription] = useState("Work through practical checks for search visibility, page structure, and performance.");

  return (
    <section className="lesson-demo panel" aria-labelledby="search-preview-heading">
      <h2 id="search-preview-heading">Try a search preview</h2>
      <p className="muted">Edit the fields to see a sample result. Search engines can display their own wording.</p>
      <div className="demo-fields">
        <label>Page title<Input variant="secondary" value={title} onChange={(event) => setTitle(event.target.value)} /></label>
        <label>Meta description<Input variant="secondary" value={description} onChange={(event) => setDescription(event.target.value)} /></label>
      </div>
      <div className="result-preview">
        <p className="result-domain"><ScanSearch size={17} aria-hidden="true" /> example.com · guides · seo</p>
        <p className="result-title">{title.trim() || "Page title"}</p>
        <p>{description.trim() || "Meta description"}</p>
      </div>
    </section>
  );
}

export function CrawlControls() {
  const [blocked, setBlocked] = useState(false);
  const [noindex, setNoindex] = useState(true);
  const outcome = blocked
    ? "The crawler can’t fetch the page to read its directives. The URL can still appear in search."
    : noindex
      ? "The crawler can fetch the page and read noindex, so it can leave the URL out of search results."
      : "The crawler can fetch the page. The page may be eligible to appear in search results.";

  return (
    <section className="lesson-demo panel" aria-labelledby="crawl-controls-heading">
      <h2 id="crawl-controls-heading">Try the crawl controls</h2>
      <p className="muted">Change the two signals to see what a compliant crawler can read.</p>
      <div className="crawl-switches">
        <Switch isSelected={blocked} onChange={setBlocked}>
          <Switch.Control><Switch.Thumb /></Switch.Control>
          <Switch.Content>Block crawling in robots.txt</Switch.Content>
        </Switch>
        <Switch isSelected={noindex} onChange={setNoindex}>
          <Switch.Control><Switch.Thumb /></Switch.Control>
          <Switch.Content>Add noindex to the page</Switch.Content>
        </Switch>
      </div>
      <p className="demo-outcome" aria-live="polite">{outcome}</p>
    </section>
  );
}
