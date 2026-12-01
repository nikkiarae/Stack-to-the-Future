"use client";

import { Button } from "@heroui/react";
import { Database, Radar, Search } from "lucide-react";
import { useState } from "react";

const stages = [
  { label: "Discover", Icon: Radar, detail: "A crawler follows links and sitemaps to find pages, then fetches the ones it can reach." },
  { label: "Index", Icon: Database, detail: "The search engine reads each page and decides whether to add it to its catalogue." },
  { label: "Serve", Icon: Search, detail: "When someone searches, the engine chooses results that are relevant to their question." },
];

export function SearchFlow() {
  const [selected, setSelected] = useState(0);

  return (
    <figure className="search-flow" aria-labelledby="flow-caption">
      <figcaption id="flow-caption">
        <span className="micro-label"><span className="signal" /> Interactive diagram</span>
        <strong>How a page gets found</strong>
      </figcaption>
      <ol className="flow-nodes">
        {stages.map(({ Icon, label }, index) => (
          <li key={label}>
            <Button
              variant="ghost"
              className="flow-node"
              aria-pressed={selected === index}
              onPress={() => setSelected(index)}
            >
              <Icon aria-hidden="true" size={27} strokeWidth={1.6} />
              {label}
            </Button>
          </li>
        ))}
      </ol>
      <p className="flow-detail" aria-live="polite">{stages[selected].detail}</p>
    </figure>
  );
}
