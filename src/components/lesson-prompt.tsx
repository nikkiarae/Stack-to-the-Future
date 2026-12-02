import { Sparkles } from "lucide-react";
import { CopyText } from "@/components/copy-text";

export function LessonPrompt({ prompt }: { prompt: string }) {
  return (
    <section id="lesson-prompt" className="panel lesson-prompt" aria-labelledby="lesson-prompt-heading">
      <h2 id="lesson-prompt-heading"><Sparkles size={19} aria-hidden="true" /> AI study prompt</h2>
      <p>Paste this into your AI assistant and fill in your project details.</p>
      <CopyText text={prompt} kind="prompt" />
      <details>
        <summary>Preview prompt</summary>
        <pre tabIndex={0} aria-label="Study prompt text">{prompt}</pre>
      </details>
    </section>
  );
}
