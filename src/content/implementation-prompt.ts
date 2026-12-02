import type { CodeExample, Lesson } from "./types";

export function implementationPrompt(lesson: Lesson, example?: CodeExample) {
  const steps = lesson.implementation.map((step) => "- " + step).join("\n");
  const checks = lesson.checks.map((check) => "- " + check).join("\n");
  const tooling = lesson.terminal
    ? "Use the appropriate terminal commands in the project’s environment. Explain any action that changes shared history or infrastructure before running it."
    : undefined;
  const format = example
    ? `Use TypeScript for application code. ${example.file} is a suggested path. Adapt it to the project’s structure.`
    : "Use TypeScript for application code.";

  return [
    `Implement the requirements for “${lesson.title}” in my project.\n${lesson.summary}`,
    "Inspect the repository first. Find the existing code, configuration, and tests for this behaviour. Follow the project’s conventions and update only what the task needs. If the behaviour already exists, verify it and fix any gaps.",
    `Implementation requirements\n${steps}`,
    format,
    tooling,
    `Verification\n${checks}`,
    "Run the relevant checks and report what changed, the file paths, and the results. If a required detail is missing, ask me for it.",
  ].filter(Boolean).join("\n\n");
}
