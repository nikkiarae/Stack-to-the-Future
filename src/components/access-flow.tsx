"use client";

import { Button } from "@heroui/react";
import { Database, PanelsTopLeft, ShieldCheck } from "lucide-react";
import { useId, useState } from "react";

const scenarios = [
  {
    label: "Owner",
    server: "The session is valid and the server confirms ownership.",
    database: "The row policy allows the owner to read the record.",
    outcome: "Allowed. The app can show the record.",
  },
  {
    label: "Other member",
    server: "The session is valid, but this account has no access to the record.",
    database: "The server stops here. The database policy also requires ownership in this example.",
    outcome: "Denied. The app returns no record.",
  },
  {
    label: "Signed out",
    server: "There’s no valid session, so the server stops the request.",
    database: "No query runs for this private record.",
    outcome: "Sign-in required. The app returns no record.",
  },
];

export function AccessFlow() {
  const [selected, setSelected] = useState(0);
  const captionId = useId();
  const scenario = scenarios[selected];
  const stages = [
    { label: "Browser", Icon: PanelsTopLeft, detail: "The browser asks to open a private record." },
    { label: "Server", Icon: ShieldCheck, detail: scenario.server },
    { label: "Database", Icon: Database, detail: scenario.database },
  ];

  return (
    <figure className="panel access-flow" aria-labelledby={captionId}>
      <figcaption id={captionId}>
        <span className="micro-label">Interactive diagram</span>
        <strong>Who can open this record?</strong>
      </figcaption>
      <div className="access-scenarios" role="group" aria-label="Choose a requester">
        {scenarios.map(({ label }, index) => (
          <Button key={label} size="sm" variant="ghost" className="filter-button" aria-pressed={selected === index} onPress={() => setSelected(index)}>
            {label}
          </Button>
        ))}
      </div>
      <div aria-live="polite">
        <ol className="access-stages">
          {stages.map(({ label, Icon, detail }) => (
            <li key={label}>
              <span className="access-stage-icon"><Icon size={17} aria-hidden="true" /></span>
              <div><strong>{label}</strong><p>{detail}</p></div>
            </li>
          ))}
        </ol>
        <p className="demo-outcome">{scenario.outcome}</p>
      </div>
    </figure>
  );
}
