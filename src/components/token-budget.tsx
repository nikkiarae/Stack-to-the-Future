"use client";

import { useState } from "react";
import { DiagramFrame } from "@/components/flow-diagram";

const windowSize = 8_000;
const fixed = 1_200;
const number = new Intl.NumberFormat("en-GB");

export function TokenBudget() {
  const [references, setReferences] = useState(2_500);
  const [output, setOutput] = useState(1_500);
  const remaining = windowSize - fixed - references - output;

  return (
    <DiagramFrame title="Try a context budget" instruction="Move either slider in this illustrative 8,000-token window. Instructions and history already use 1,200 tokens.">
      <div className="token-controls">
        <label>
          <span>Retrieved references <strong>{number.format(references)} tokens</strong></span>
          <input type="range" aria-label="Retrieved references" aria-valuetext={number.format(references) + " tokens"} min="0" max="6500" step="100" value={references} onChange={(event) => setReferences(event.currentTarget.valueAsNumber)} />
        </label>
        <label>
          <span>Reserved output <strong>{number.format(output)} tokens</strong></span>
          <input type="range" aria-label="Reserved output" aria-valuetext={number.format(output) + " tokens"} min="100" max="3000" step="100" value={output} onChange={(event) => setOutput(event.currentTarget.valueAsNumber)} />
        </label>
      </div>
      <div className="token-meter" aria-hidden="true">
        <span style={{ flexBasis: fixed / windowSize * 100 + "%" }} />
        <span style={{ flexBasis: references / windowSize * 100 + "%" }} />
        <span style={{ flexBasis: output / windowSize * 100 + "%" }} />
      </div>
      <p className="diagram-outcome" aria-live="polite">
        {remaining < 0
          ? <>Over budget by <strong>{number.format(-remaining)} tokens.</strong> Trim references or reserve a shorter answer.</>
          : <><strong>{number.format(remaining)} tokens</strong> of headroom remain after the reserved answer.</>}
      </p>
    </DiagramFrame>
  );
}
