import type { CodeExample, Lesson } from "./types";

export function studyPrompt(lesson: Lesson, example?: CodeExample) {
  const setup = "Here is my setup. [Project, environment, and what I’ve tried.] Ask a short follow-up if that changes the answer.";
  const practice = lesson.implementation.map((step) => "- " + step).join("\n");
  const checks = lesson.checks.map((check) => "- " + check).join("\n");
  const format = example
    ? `Use TypeScript for application code. If you propose a file, suggest a path such as ${example.file}. Label any terminal commands or configuration separately.`
    : "Use TypeScript for application code and label any terminal commands or configuration separately.";

  return [
    `Teach me about “${lesson.title}”.\n${lesson.summary}`,
    setup,
    `Walk me through a small example in a local or test environment. Cover these steps.\n${practice}`,
    `Show me how to check my work and what a failure would look like.\n${checks}`,
    format,
  ].join("\n\n");
}
