import { Sparkles } from "lucide-react";
import { CopyText } from "@/components/copy-text";

export function LessonPrompt({ prompt }: { prompt: string }) {
  return (
    <section id="lesson-prompt" className="panel lesson-prompt" aria-labelledby="lesson-prompt-heading">
      <h2 id="lesson-prompt-heading"><Sparkles size={19} aria-hidden="true" /> Implement in your project</h2>
      <p>Paste this into your coding assistant to apply the lesson to your project.</p>
      <CopyText text={prompt} kind="prompt" />
      <pre tabIndex={0} aria-label="Implementation prompt text">{prompt}</pre>
    </section>
  );
}
