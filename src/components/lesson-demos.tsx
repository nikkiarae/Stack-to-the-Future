"use client";

import { Input } from "@heroui/react";
import { ScanSearch } from "lucide-react";
import { useId, useState } from "react";
import { DiagramFrame, DiagramResult } from "@/components/flow-diagram";

export function SearchPreview() {
  const [title, setTitle] = useState("Technical SEO checklist");
  const [description, setDescription] = useState("Work through practical checks for search visibility, page structure, and performance.");

  return (
    <DiagramFrame title="Try a search preview" instruction="Edit the fields to update the sample search result. Search engines can display their own wording.">
      <div className="demo-fields">
        <label>Page title<Input variant="secondary" value={title} onChange={(event) => setTitle(event.target.value)} /></label>
        <label>Meta description<Input variant="secondary" value={description} onChange={(event) => setDescription(event.target.value)} /></label>
      </div>
      <div className="result-preview">
        <p className="result-domain"><ScanSearch size={17} aria-hidden="true" /> example.com · guides · seo</p>
        <p className="result-title">{title.trim() || "Page title"}</p>
        <p>{description.trim() || "Meta description"}</p>
      </div>
    </DiagramFrame>
  );
}

export function CrawlControls() {
  const controlId = useId();
  const [blocked, setBlocked] = useState(false);
  const [noindex, setNoindex] = useState(true);
  const outcome = blocked
    ? "Crawling is blocked. The URL can still appear in results because the crawler cannot see the page directive."
    : noindex
      ? "The crawler reads noindex. Once it processes that directive, the page can be excluded from results."
      : "The crawler can read the page. The page is eligible to appear in results.";

  return (
    <DiagramFrame title="Try the crawl controls" instruction="Click either labelled control to change a signal. Watch the three stages and the search outcome update.">
      <fieldset className="diagram-toggles">
        <legend>Crawler settings</legend>
        <label>
          <input type="checkbox" checked={blocked} aria-labelledby={`${controlId}-block`} aria-describedby={`${controlId}-block-status`} onChange={(event) => setBlocked(event.currentTarget.checked)} />
          <span><strong id={`${controlId}-block`}>Block crawling in robots.txt</strong><small id={`${controlId}-block-status`}>{blocked ? "Crawler cannot fetch the page" : "Crawler can fetch the page"}</small></span>
        </label>
        <label>
          <input type="checkbox" checked={noindex} aria-labelledby={`${controlId}-noindex`} aria-describedby={`${controlId}-noindex-status`} onChange={(event) => setNoindex(event.currentTarget.checked)} />
          <span><strong id={`${controlId}-noindex`}>Add noindex to the page</strong><small id={`${controlId}-noindex-status`}>{noindex ? "Page asks to stay out of search" : "Page has no noindex directive"}</small></span>
        </label>
      </fieldset>
      <DiagramResult
        steps={[
          { label: "robots.txt", detail: blocked ? "Fetch disallowed." : "Fetch allowed.", state: blocked ? "stop" : "pass" },
          { label: "Page HTML", detail: blocked ? "The page cannot be read." : noindex ? "The crawler reads noindex." : "No noindex directive is present.", state: blocked ? "idle" : "pass" },
          { label: "Search eligibility", detail: blocked ? "A known URL can still appear." : noindex ? "Exclude after processing." : "Eligible to appear.", state: blocked ? "idle" : noindex ? "stop" : "pass" },
        ]}
        outcome={outcome}
      />
    </DiagramFrame>
  );
}
