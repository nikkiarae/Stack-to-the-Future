"use client";

import { useState } from "react";

export function CopyCode({ code }: { code: string }) {
  const [status, setStatus] = useState("");

  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setStatus("Copied to clipboard.");
    } catch {
      setStatus("Select the code to copy it manually.");
    }
  }

  return (
    <div className="copy-code">
      <button type="button" onClick={copy}>Copy code</button>
      <p role="status">{status}</p>
    </div>
  );
}
