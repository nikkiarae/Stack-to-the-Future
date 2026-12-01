"use client";

import { MousePointer2 } from "lucide-react";
import { type ReactNode, useId, useState } from "react";

import type { DiagramScenario } from "@/content/diagrams";

export function DiagramFrame({ title, instruction, children }: {
  title: string;
  instruction: string;
  children: ReactNode;
}) {
  const titleId = useId();

  return (
    <section className="diagram panel" aria-labelledby={titleId}>
      <div className="diagram-heading">
        <span className="diagram-badge"><MousePointer2 size={16} aria-hidden="true" /> Interactive diagram</span>
        <h2 id={titleId}>{title}</h2>
        <p>{instruction}</p>
      </div>
      {children}
    </section>
  );
}

export function DiagramResult({ steps, outcome }: Pick<DiagramScenario, "steps" | "outcome">) {
  return (
    <div className="diagram-result" aria-live="polite" aria-atomic="true">
      <ol className="diagram-track">
        {steps.map(({ label, detail, state }) => (
          <li key={label} data-state={state}>
            <span className="diagram-node" aria-hidden="true" />
            <strong>{label}</strong>
            <p>{detail}</p>
          </li>
        ))}
      </ol>
      <p className="diagram-outcome"><strong>Result</strong> {outcome}</p>
    </div>
  );
}

export function FlowDiagram({ title, instruction, scenarios }: {
  title: string;
  instruction: string;
  scenarios: readonly DiagramScenario[];
}) {
  const [selected, setSelected] = useState(0);
  const scenario = scenarios[selected];

  return (
    <DiagramFrame title={title} instruction={instruction}>
      <div className="diagram-options" role="group" aria-label="Choose a scenario">
        {scenarios.map(({ label }, index) => (
          <button type="button" key={label} aria-pressed={selected === index} onClick={() => setSelected(index)}>
            {label}
          </button>
        ))}
      </div>
      <DiagramResult steps={scenario.steps} outcome={scenario.outcome} />
    </DiagramFrame>
  );
}
