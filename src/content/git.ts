import type { Guide } from "./types";

export const gitGuide: Guide = {
  slug: "git",
  title: "Git workflow checklist",
  shortTitle: "Git",
  description: "Learn Git from repository setup and staging to branches, remotes, pull requests, conflict resolution, safe undo, bisect, and worktrees.",
  intro: "Follow a change from your working tree to a reviewed branch. Learn which commands help you check, share, and undo changes safely.",
  area: "delivery",
  tags: ["git", "builds", "testing"],
  diagram: "git-flow",
  relatedGuides: ["build-react-repos", "docker-orchestration"],
  sections: [
    {
      slug: "first-changes",
      title: "Make and inspect changes",
      lessons: [
        {
          slug: "repository-basics",
          title: "Start or inspect a Git repository",
          tags: ["git", "builds"],
          summary: "Find the repository root and see the current branch and work in progress.",
          what: "A Git repository is a workspace with an attached history. The working tree is the copy you edit, and Git records snapshots called commits.",
          why: "Running commands in the intended repository and checking its state first prevents surprises when a workspace contains multiple projects.",
          implementation: ["Clone an existing repository or initialise an empty practice folder.", "Find the repository root and check the branch, tracked changes, and untracked files before editing."],
          checks: ["Confirm the displayed root is your practice project.", "Create a harmless file and check that Git reports it as untracked."],
          related: ["stage-and-commit", "read-history", "worktrees"],
          terminal: [
            {
              command: "git init --initial-branch=main",
              purpose: "Run this in a new, empty practice folder.",
            },
            {
              command: "git rev-parse --show-toplevel",
              purpose: "Find the repository root.",
            },
            {
              command: "git status --short --branch",
              purpose: "See the branch and work in progress.",
            },
          ],
          tools: ["git"],
          reading: {
            label: "Git status reference",
            url: "https://git-scm.com/docs/git-status",
          },
          example: {
            file: "scripts/git-root.ts",
            note: "Node.js TypeScript. Run this from within an existing repository to print its root.",
            code: `import { execFileSync } from "node:child_process";

const root = execFileSync("git", ["rev-parse", "--show-toplevel"], {
  encoding: "utf8",
}).trim();

console.log(root);`,
          },
          demo: "git-flow",
        },
        {
          slug: "stage-and-commit",
          title: "Stage and commit a focused change",
          tags: ["git"],
          summary: "Choose the changes that belong in the next snapshot and review them first.",
          what: "Staging is like laying out the pages you want in a folder. Committing saves the pages that are staged as a named snapshot.",
          why: "Reviewing the staged diff catches accidental edits or files before they become part of the history.",
          implementation: ["Edit one file for a small task. Stage that file or selected hunks.", "Read the staged diff, run the relevant check, and write a commit message explaining the change."],
          checks: ["Check that the staged diff contains only the intended edits.", "After committing, inspect the new commit and see which edits remain in the working tree."],
          related: ["repository-basics", "read-history", "undo-safely"],
          terminal: [
            {
              command: "git add -- src/App.tsx",
              purpose: "Stage the change to the selected file.",
            },
            {
              command: "git diff --cached",
              purpose: "Read what will go into the commit.",
            },
            {
              command: "git commit -m \"Explain the visible change\"",
              purpose: "Create the snapshot after reviewing it.",
            },
          ],
          tools: ["git"],
          reading: {
            label: "Git add reference",
            url: "https://git-scm.com/docs/git-add",
          },
          example: {
            file: "scripts/check-staged.ts",
            note: "Node.js TypeScript. Use this build helper to list the names currently staged for a commit.",
            code: `import { execFileSync } from "node:child_process";

const staged = execFileSync("git", ["diff", "--cached", "--name-only", "-z"], {
  encoding: "utf8",
}).split("\\0").filter(Boolean);

console.log(staged.length ? staged.join("\\n") : "Nothing staged.");`,
          },
          demo: "git-flow",
        },
        {
          slug: "read-history",
          title: "Read history and compare changes",
          tags: ["git", "testing"],
          summary: "Use status, log, show, and diff to answer different questions.",
          what: "A log lists snapshots and their relationships. A diff shows the lines that differ between two snapshots or between the working tree and the index.",
          why: "Looking at the right comparison helps you understand what happened before you change anything.",
          implementation: ["Use log to find a commit, show to inspect its patch, and diff to compare two points directly.", "Choose whether to examine working changes, staged changes, or branch history before reading the output."],
          checks: ["Compare a known change in the working tree and in the staged diff after staging it.", "Check the branch graph and identify the commit that introduced the change."],
          related: ["stage-and-commit", "find-regressions", "pull-requests"],
          terminal: [
            {
              command: "git log --oneline --graph --decorate --all",
              purpose: "Find a commit and see how branches connect.",
            },
            {
              command: "git show HEAD",
              purpose: "Read the latest commit and its patch.",
            },
            {
              command: "git diff HEAD~1 HEAD -- src/App.tsx",
              purpose: "Compare this file across the two most recent commits.",
            },
          ],
          tools: ["git"],
          reading: {
            label: "Git diff reference",
            url: "https://git-scm.com/docs/git-diff",
          },
          example: {
            file: "scripts/latest-change.ts",
            note: "Node.js TypeScript. The example prints a short commit summary for a repository with at least one commit.",
            code: `import { execFileSync } from "node:child_process";

const latest = execFileSync("git", ["show", "-s", "--format=%h %s", "HEAD"], {
  encoding: "utf8",
}).trim();

console.log(latest);`,
          },
        },
        {
          slug: "branches",
          title: "Create a branch for independent work",
          tags: ["git"],
          summary: "Keep a feature or fix separate while you work on it.",
          what: "A branch is a movable name pointing to a commit. New commits move that branch forward, so another branch can keep its own line of work.",
          why: "A branch lets you experiment, review, and test changes without mixing them into the main line immediately.",
          implementation: ["Start from the intended, up-to-date base and create a small named branch.", "Check the current branch and working tree before making or switching between changes."],
          checks: ["Commit a harmless change on the feature branch and switch back to your base.", "Verify the base has its original content and the feature branch still has the new commit."],
          related: ["pull-requests", "merge-conflicts", "worktrees"],
          terminal: [
            {
              command: "git switch -c feature/guide-filter",
              purpose: "Create and switch to a feature branch.",
            },
            {
              command: "git branch --show-current",
              purpose: "Confirm which branch will receive the next commit.",
            },
          ],
          tools: ["git"],
          reading: {
            label: "Git switch reference",
            url: "https://git-scm.com/docs/git-switch",
          },
          example: {
            file: "scripts/current-branch.ts",
            note: "Node.js TypeScript. This read-only check distinguishes a named branch from detached HEAD.",
            code: `import { execFileSync } from "node:child_process";

const branch = execFileSync("git", ["branch", "--show-current"], {
  encoding: "utf8",
}).trim();

console.log(branch || "Detached HEAD");`,
          },
          demo: "git-flow",
        },
      ],
    },
    {
      slug: "collaboration",
      title: "Branching & collaboration",
      lessons: [
        {
          slug: "remotes",
          title: "Fetch, compare, and push remote branches",
          tags: ["git", "deployment"],
          summary: "Check what the remote has before updating your local or shared work.",
          what: "A remote is another copy of the repository. Fetch updates Git’s local snapshot of the remote refs. Push sends commits to a remote branch.",
          why: "Fetching gives you a comparison you can inspect before deciding how to integrate changes.",
          implementation: ["Check the intended remote and the branch’s upstream. Fetch before comparing your branch with the remote baseline.", "Push only to the branch you intend to share, with an upstream on its first push."],
          checks: ["Verify the remote URL and that incoming commits are visible after a fetch.", "Check that the expected remote branch contains the commit after the push."],
          related: ["branches", "pull-requests", "rebase"],
          terminal: [
            {
              command: "git remote -v",
              purpose: "Confirm which repository is configured.",
            },
            {
              command: "git fetch origin",
              purpose: "Update your snapshot of the remote.",
            },
            {
              command: "git log --oneline HEAD..origin/main",
              purpose: "Inspect commits from the fetched main branch that are missing locally.",
            },
          ],
          tools: ["git"],
          reading: {
            label: "Git fetch reference",
            url: "https://git-scm.com/docs/git-fetch",
          },
          example: {
            file: "scripts/branch-distance.ts",
            note: "Node.js TypeScript. Run after fetching origin/main. The first number is local-only; the second is remote-only.",
            code: `import { execFileSync } from "node:child_process";

const counts = execFileSync("git", [
  "rev-list", "--left-right", "--count", "HEAD...origin/main",
], { encoding: "utf8" }).trim().split(/\\s+/).map(Number);

console.log({ localOnly: counts[0], remoteOnly: counts[1] });`,
          },
        },
        {
          slug: "pull-requests",
          title: "Prepare a small pull request",
          tags: ["git", "testing", "deployment"],
          summary: "Share a reviewable branch, a clear purpose, and evidence of what you tested.",
          what: "A pull request asks a team to review and integrate a branch. It shows the proposed changes, discussion, and checks.",
          why: "Reviewers need to understand the behaviour, identify edge cases, and verify the changes without piecing together the work themselves.",
          implementation: ["Compare your branch with the intended base and review the full diff.", "Push the feature branch, choose the correct base in your hosting tool, and describe the user-facing change and checks."],
          checks: ["Confirm the chosen base and that only relevant files appear.", "Check CI status and that the description names any checks you ran by hand."],
          related: ["remotes", "read-history", "merge-conflicts"],
          terminal: [
            {
              command: "git diff --stat origin/main...HEAD",
              purpose: "Review changes since the branch diverged from the base.",
            },
            {
              command: "git push -u origin feature/guide-filter",
              purpose: "Publish this example branch to a repository you own or can write to.",
            },
          ],
          tools: ["git", "github-docs"],
          reading: {
            label: "GitHub creating a pull request",
            url: "https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/creating-a-pull-request",
          },
          example: {
            file: "scripts/pr-files.ts",
            note: "Node.js TypeScript. Fetch first. This lists the changed files since the branch diverged from origin/main.",
            code: `import { execFileSync } from "node:child_process";

const files = execFileSync("git", ["diff", "--name-only", "-z", "origin/main...HEAD"], {
  encoding: "utf8",
}).split("\\0").filter(Boolean);

console.log(files.join("\\n"));`,
          },
        },
        {
          slug: "merge-conflicts",
          title: "Merge branches and resolve conflicts",
          tags: ["git", "testing"],
          summary: "Read both versions and choose the final behaviour intentionally.",
          what: "A conflict is Git asking for a decision because two changes overlap and it cannot combine them automatically.",
          why: "A resolved file still needs to work. Choosing a side mechanically can silently drop important behaviour.",
          implementation: ["Start a merge in a clean practice branch. Read both versions and their intent before editing the conflicted file.", "Stage the resolution, run the checks, and finish the merge with the expected result."],
          checks: ["Check that no unmerged files remain and that the final file contains no conflict markers.", "Test the affected behaviour after the histories are combined."],
          related: ["branches", "rebase", "undo-safely"],
          terminal: [
            {
              command: "git merge feature/guide-filter",
              purpose: "Merge the feature into your current disposable branch.",
            },
            {
              command: "git diff --name-only --diff-filter=U",
              purpose: "List files that still need a decision.",
            },
            {
              command: "git diff --cached --check",
              purpose: "Check the staged resolution for whitespace and conflict markers.",
            },
          ],
          tools: ["git"],
          reading: {
            label: "Git merge reference",
            url: "https://git-scm.com/docs/git-merge",
          },
          example: {
            file: "scripts/check-conflicts.ts",
            note: "Node.js TypeScript. This read-only check fails if the index still contains unmerged paths.",
            code: `import { execFileSync } from "node:child_process";

const unmerged = execFileSync("git", ["ls-files", "-u"], { encoding: "utf8" });
if (unmerged.trim()) throw new Error("Resolve and stage unmerged paths first.");`,
          },
          demo: "git-flow",
        },
        {
          slug: "rebase",
          title: "Rebase a private branch onto a new base",
          tags: ["git"],
          summary: "Replay your own commits on top of the latest base when the team workflow calls for it.",
          what: "Rebasing moves the changes in a series of commits onto a different starting point. The replayed commits get new identities.",
          why: "This can make a private branch easier to review. Rewriting commits that colleagues already use can disrupt their work.",
          implementation: ["Fetch the intended base and check the working tree before rebasing your private branch.", "Resolve each replay conflict as needed, then compare the rewritten changes and test the result."],
          checks: ["Check the new branch point and the patch series after replay.", "Verify that the resulting app behaviour matches the intent you started with."],
          related: ["remotes", "merge-conflicts", "read-history"],
          terminal: [
            {
              command: "git fetch origin",
              purpose: "Refresh the base you plan to use.",
            },
            {
              command: "git rebase origin/main",
              purpose: "Replay your private practice branch on top of the fetched base.",
            },
            {
              command: "git status --short --branch",
              purpose: "See whether the replay is finished or waiting for a resolution.",
            },
          ],
          tools: ["git"],
          reading: {
            label: "Git rebase reference",
            url: "https://git-scm.com/docs/git-rebase",
          },
          example: {
            file: "scripts/check-rebased-base.ts",
            note: "Node.js TypeScript. Run after fetching. A successful exit means origin/main is an ancestor of HEAD.",
            code: `import { execFileSync } from "node:child_process";

execFileSync("git", ["merge-base", "--is-ancestor", "origin/main", "HEAD"]);
console.log("The branch contains the fetched base.");`,
          },
        },
      ],
    },
    {
      slug: "maintenance",
      title: "Undo, diagnose & manage workspaces",
      lessons: [
        {
          slug: "undo-safely",
          title: "Choose how to undo an edit or commit",
          tags: ["git", "security"],
          summary: "Identify whether the change is unstaged, staged, committed, or already shared.",
          what: "There are several places a change can live. Unstaging removes it from the next snapshot. A revert saves a new commit that reverses an earlier one.",
          why: "Picking the right operation preserves work you want and keeps shared history easy to follow.",
          implementation: ["Read status and the relevant diff before choosing an undo operation. Use unstage when you want to keep the file edits.", "For a shared commit, consider a revert with the team’s normal review flow. Practise on disposable changes first."],
          checks: ["Verify the file remains edited after unstaging.", "After a practice revert, inspect the new commit and check the expected behaviour."],
          related: ["stage-and-commit", "merge-conflicts", "read-history"],
          terminal: [
            {
              command: "git restore --staged -- src/App.tsx",
              purpose: "Remove the file from the next commit while keeping its edits.",
            },
            {
              command: "git revert HEAD",
              purpose: "Create a new commit that reverses the latest commit in a disposable practice branch.",
            },
          ],
          tools: ["git"],
          reading: {
            label: "Git revert reference",
            url: "https://git-scm.com/docs/git-revert",
          },
          example: {
            file: "scripts/show-staged-vs-working.ts",
            note: "Node.js TypeScript. This prints the two comparisons before you decide what to undo.",
            code: `import { execFileSync } from "node:child_process";

const run = (args: string[]) => execFileSync("git", args, { encoding: "utf8" });
console.log("Staged:\\n" + run(["diff", "--cached", "--stat"]));
console.log("Working tree:\\n" + run(["diff", "--stat"]));`,
          },
        },
        {
          slug: "ignore-and-secrets",
          title: "Ignore generated files and keep secrets out of history",
          tags: ["git", "security"],
          summary: "Keep local configuration and build output out of version control.",
          what: "An ignore file is a list of paths Git should normally skip when they are untracked. It helps keep generated files and private local settings out of the next commit.",
          why: "Ignore rules apply to untracked paths. A credential that was previously committed remains exposed until it is revoked or rotated.",
          implementation: ["Commit ignore rules for local dependencies, build output, and private environment files. Keep an example environment file with placeholders.", "Check what is staged before committing. If a real credential is exposed, revoke or rotate it and follow your repository’s incident process."],
          checks: ["Run check-ignore on a disposable filename that should stay local.", "Check the paths already tracked and inspect what is staged."],
          related: ["stage-and-commit", "undo-safely"],
          terminal: [
            {
              command: "git check-ignore -v .env.local",
              purpose: "See which rule covers a local environment file.",
            },
            {
              command: "git ls-files -- .env.example",
              purpose: "Check whether the placeholder file is tracked.",
            },
          ],
          tools: ["git"],
          reading: {
            label: "Git ignore documentation",
            url: "https://git-scm.com/docs/gitignore",
          },
          example: {
            file: "scripts/print-ignore-rules.ts",
            note: "Node.js TypeScript. Copy these sample rules into your repo’s .gitignore after checking what the project generates.",
            code: `const ignoreRules = [
  "node_modules/",
  "dist/",
  ".env*",
  "!.env.example",
];

console.log(ignoreRules.join("\\n"));

export {};`,
          },
        },
        {
          slug: "find-regressions",
          title: "Find a regression with bisect",
          tags: ["git", "testing"],
          summary: "Use a reliable good-or-bad check to narrow down when behaviour changed.",
          what: "Bisect checks snapshots between a known good commit and a known bad one. It narrows the search each time you tell it the result.",
          why: "It can find the first bad snapshot faster than reading every change, especially when you can repeat the same test.",
          implementation: ["Choose a normal, reproducible bug in your own repository, and mark a confirmed good commit and a confirmed bad one.", "Run the same check on each chosen commit. Finish the session and inspect the identified change."],
          checks: ["Verify the test gives the same result when repeated on the same commit.", "Confirm the first bad commit exhibits the issue and its tested predecessor does not."],
          related: ["read-history", "branches"],
          terminal: [
            {
              command: "git bisect start",
              purpose: "Start after recording a good and a bad commit in your practice repository.",
            },
            {
              command: "git bisect good <known-good-commit>",
              purpose: "Use the ID of a snapshot where your check passes.",
            },
            {
              command: "git bisect bad <known-bad-commit>",
              purpose: "Use the ID of a snapshot where your check fails.",
            },
            {
              command: "git bisect reset",
              purpose: "Return to the branch or commit where you started.",
            },
          ],
          tools: ["git"],
          reading: {
            label: "Git bisect reference",
            url: "https://git-scm.com/docs/git-bisect",
          },
          example: {
            file: "scripts/bisect-check.ts",
            note: "Node.js TypeScript. Point this at your small, stable regression test. Git bisect run interprets a zero exit as good and a non-zero failure as bad, apart from documented special codes.",
            code: `import { spawnSync } from "node:child_process";

const run = spawnSync("npm", ["run", "test:regression"], { stdio: "inherit" });
if (run.error || (run.status !== 0 && run.status !== 1)) {
  process.exitCode = 125;
} else {
  process.exitCode = run.status;
}`,
          },
        },
        {
          slug: "worktrees",
          title: "Use worktrees for parallel changes",
          tags: ["git", "builds"],
          summary: "Check out a second branch in its own directory while keeping your first one open.",
          what: "A worktree is another checkout of the same repository with its own working files and branch state. It shares the repository history with the first checkout.",
          why: "A separate directory lets you handle a fix, review, or test without setting aside the changes already open in your main workspace.",
          implementation: ["Create a worktree on another branch, then open it as a separate project folder.", "Check the working directory before commands and install local dependencies where the project requires them."],
          checks: ["List the worktrees and confirm the paths and branches.", "Make a test edit in one and verify the other checkout remains unchanged."],
          related: ["repository-basics", "branches", "pull-requests"],
          terminal: [
            {
              command: "git worktree add -b docs/update ../repo-docs main",
              purpose: "Create a sibling checkout on its own new branch.",
            },
            {
              command: "git worktree list",
              purpose: "See the directory and branch for each checkout.",
            },
          ],
          tools: ["git"],
          reading: {
            label: "Git worktree reference",
            url: "https://git-scm.com/docs/git-worktree",
          },
          example: {
            file: "scripts/list-worktrees.ts",
            note: "Node.js TypeScript. Use the porcelain form to get Git’s stable, script-oriented output.",
            code: `import { execFileSync } from "node:child_process";

const worktrees = execFileSync("git", ["worktree", "list", "--porcelain"], {
  encoding: "utf8",
});

console.log(worktrees.trimEnd());`,
          },
        },
      ],
    },
  ],
};
