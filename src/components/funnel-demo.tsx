"use client";

import { useState } from "react";
import { DiagramFrame } from "@/components/flow-diagram";

const segments = [
  { label: "All devices", counts: [1000, 370, 170] },
  { label: "Mobile", counts: [600, 180, 60] },
  { label: "Desktop", counts: [400, 190, 110] },
];
const stages = ["Opened signup", "Submitted form", "Created account"];
const percent = new Intl.NumberFormat("en-GB", { style: "percent", maximumFractionDigits: 1 });

export function FunnelDemo() {
  const [selected, setSelected] = useState(0);
  const { counts } = segments[selected];
  const rates = counts.slice(1).map((value, index) => value / counts[index]);
  const lowest = rates.indexOf(Math.min(...rates));

  return (
    <DiagramFrame title="Where do people drop out of signup?" instruction="Switch devices to explore a sample funnel. The counts are invented for this example.">
      <div className="diagram-options" role="group" aria-label="Choose a device group">
        {segments.map(({ label }, index) => (
          <button type="button" key={label} aria-pressed={index === selected} onClick={() => setSelected(index)}>{label}</button>
        ))}
      </div>
      <div className="funnel-example" aria-live="polite" aria-atomic="true">
        <ol>
          {counts.map((count, index) => (
            <li key={stages[index]}>
              <div><strong>{stages[index]}</strong> <span>{count.toLocaleString("en-GB")} people</span></div>
              <div className="funnel-track" aria-hidden="true"><span style={{ width: percent.format(count / counts[0]) }} /></div>
            </li>
          ))}
        </ol>
        <p className="diagram-outcome"><strong>{percent.format(counts[2] / counts[0])} finished signup.</strong> The lowest step conversion was {percent.format(rates[lowest])}, between “{stages[lowest]}” and “{stages[lowest + 1]}”. That gives you a step to investigate.</p>
      </div>
    </DiagramFrame>
  );
}
