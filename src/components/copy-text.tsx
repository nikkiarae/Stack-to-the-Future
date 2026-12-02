"use client";

import { useState } from "react";

export function CopyText({ text, kind }: { text: string; kind: "code" | "prompt" }) {
  const [status, setStatus] = useState("");

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setStatus("Copied to clipboard.");
    } catch {
      setStatus(kind === "prompt" ? "Open the prompt to copy it manually." : "Select the code to copy it manually.");
    }
  }

  return (
    <div className="copy-code">
      <button type="button" onClick={copy}>Copy {kind}</button>
      <p role="status">{status}</p>
    </div>
  );
}
