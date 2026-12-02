import { FileCode2 } from "lucide-react";
import { CopyText } from "@/components/copy-text";
import type { CodeExample as Example } from "@/content/types";

export function CodeExample({ example }: { example: Example }) {
  return (
    <section className="example" aria-labelledby="code-example-heading">
      <h2 id="code-example-heading">TypeScript example</h2>
      <p>{example.note}</p>
      <div className="code-panel">
        <div className="code-toolbar">
          <span><FileCode2 size={17} aria-hidden="true" /><code>{example.file}</code></span>
          <CopyText text={example.code} kind="code" />
        </div>
        <pre tabIndex={0} aria-label={`Code for ${example.file}`}><code>{example.code}</code></pre>
      </div>
    </section>
  );
}
