export type DiagramScenario = {
  label: string;
  steps: { label: string; detail: string; state?: "pass" | "stop" | "idle" }[];
  outcome: string;
};

type Diagram = { title: string; instruction: string; scenarios: DiagramScenario[] };

export const diagrams = {
  "search-flow": {
    title: "How a page reaches search results",
    instruction: "Select a scenario to see how it changes what the search engine can do.",
    scenarios: [
      { label: "Discoverable page", steps: [{ label: "Discover", detail: "Find a URL through a link or sitemap.", state: "pass" }, { label: "Index", detail: "Read the page and assess its content.", state: "pass" }, { label: "Serve", detail: "Choose a relevant result for a search." }], outcome: "The page is eligible to appear. Placement depends on the search." },
      { label: "Page has noindex", steps: [{ label: "Discover", detail: "Find and fetch the URL.", state: "pass" }, { label: "Index", detail: "Read the noindex directive.", state: "stop" }, { label: "Serve", detail: "Leave the URL out once the directive is processed.", state: "idle" }], outcome: "The crawler needs access to the URL to see noindex." },
      { label: "Crawling blocked", steps: [{ label: "Discover", detail: "Find the URL through a link.", state: "pass" }, { label: "Fetch", detail: "robots.txt tells the crawler not to fetch it.", state: "stop" }, { label: "Index", detail: "The crawler cannot read the page’s directives.", state: "idle" }], outcome: "A known URL can still appear in search without the crawler reading its contents." },
    ],
  },
  "access-flow": {
    title: "Who can open this record?",
    instruction: "Choose a person to follow their request through the browser, server, and database.",
    scenarios: [
      { label: "Owner", steps: [{ label: "Browser", detail: "Requests a private record." }, { label: "Server", detail: "Validates the session and confirms ownership.", state: "pass" }, { label: "Database", detail: "The row policy allows this read.", state: "pass" }], outcome: "Allowed. The app can show the record." },
      { label: "Other member", steps: [{ label: "Browser", detail: "Requests the same record." }, { label: "Server", detail: "The session is valid but this record belongs to someone else.", state: "stop" }, { label: "Database", detail: "The request ends before the database query.", state: "idle" }], outcome: "Denied. The app returns no record." },
      { label: "Signed out", steps: [{ label: "Browser", detail: "Requests the record without a session." }, { label: "Server", detail: "There’s no valid session.", state: "stop" }, { label: "Database", detail: "No query runs.", state: "idle" }], outcome: "Sign-in required. The app returns no record." },
    ],
  },
  "event-flow": {
    title: "Who can report this event?",
    instruction: "Choose a signup moment to see which system should report it and why.",
    scenarios: [
      { label: "Form opens", steps: [{ label: "Browser", detail: "The person opens the signup form.", state: "pass" }, { label: "Server", detail: "No account write has happened.", state: "idle" }, { label: "Analytics", detail: "Record signup_opened from React." }], outcome: "This event measures intent." },
      { label: "Write succeeds", steps: [{ label: "Browser", detail: "The person submits the form." }, { label: "Server", detail: "The new account is committed.", state: "pass" }, { label: "Analytics", detail: "Record account_created from the server." }], outcome: "Count the real outcome once." },
      { label: "Write fails", steps: [{ label: "Browser", detail: "A submission can still be tracked." }, { label: "Server", detail: "No account was committed.", state: "stop" }, { label: "Analytics", detail: "Do not record account_created.", state: "idle" }], outcome: "The attempt and the outcome tell different stories." },
    ],
  },
  "build-flow": {
    title: "Follow a React build",
    instruction: "Select an outcome to see where the pipeline stops and what it produces.",
    scenarios: [
      { label: "Build passes", steps: [{ label: "Type-check", detail: "TypeScript validates the project.", state: "pass" }, { label: "Bundle", detail: "Vite transforms the source and joins dependencies.", state: "pass" }, { label: "Preview", detail: "Serve the dist folder and try the main flows.", state: "pass" }], outcome: "The checked build output can be prepared for deployment." },
      { label: "Type error", steps: [{ label: "Type-check", detail: "The compiler finds a mismatched prop.", state: "stop" }, { label: "Bundle", detail: "The CI pipeline stops before bundling.", state: "idle" }, { label: "Preview", detail: "There is no new checked artifact to preview.", state: "idle" }], outcome: "Fix the type error, then rerun the pipeline." },
      { label: "Missing build setting", steps: [{ label: "Type-check", detail: "Type declarations pass.", state: "pass" }, { label: "Bundle", detail: "The config checks for a required public API URL.", state: "stop" }, { label: "Preview", detail: "There is no new build to serve.", state: "idle" }], outcome: "Set the correct build-time variable and build again." },
    ],
  },
  "storage-flow": {
    title: "Which storage keeps this value?",
    instruction: "Pick a browser action and compare what happens to the same preference in each store.",
    scenarios: [
      { label: "Reload this tab", steps: [{ label: "localStorage", detail: "The value normally survives.", state: "pass" }, { label: "sessionStorage", detail: "The value stays in the same tab.", state: "pass" }, { label: "Cookie", detail: "A valid cookie is still available.", state: "pass" }], outcome: "Refreshing usually keeps all three values." },
      { label: "Close and open later", steps: [{ label: "localStorage", detail: "The value normally remains.", state: "pass" }, { label: "sessionStorage", detail: "The old tab’s data ends, apart from browser restore behaviour.", state: "stop" }, { label: "Cookie", detail: "Persistence depends on expiry and browser behaviour." }], outcome: "Choose storage based on how long the product actually needs the value." },
      { label: "Request a page", steps: [{ label: "localStorage", detail: "The server receives no value automatically.", state: "idle" }, { label: "sessionStorage", detail: "The server receives no value automatically.", state: "idle" }, { label: "Cookie", detail: "The browser sends eligible cookies with the request.", state: "pass" }], outcome: "A server-set session cookie supports server-side authentication." },
    ],
  },
  "auth-flow": {
    title: "What happens before the app knows who you are?",
    instruction: "Choose a session state to see what the browser and server do next.",
    scenarios: [
      { label: "New sign-in", steps: [{ label: "Browser", detail: "Opens the identity provider’s sign-in page." }, { label: "Identity provider", detail: "Verifies the user and returns to the callback.", state: "pass" }, { label: "App server", detail: "Validates the callback and starts a session.", state: "pass" }], outcome: "The server can connect later requests to this user." },
      { label: "Valid session", steps: [{ label: "Browser", detail: "Sends an eligible session cookie." }, { label: "App server", detail: "Loads a current, valid session.", state: "pass" }, { label: "App UI", detail: "Displays the signed-in state." }], outcome: "Authentication succeeds. Permissions still need their own checks." },
      { label: "Expired session", steps: [{ label: "Browser", detail: "Requests a private page." }, { label: "App server", detail: "Finds no valid session.", state: "stop" }, { label: "App UI", detail: "Prompts the user to sign in again." }], outcome: "The app returns no private data." },
    ],
  },
  "ai-flow": {
    title: "From a request to a grounded answer",
    instruction: "Choose a request to see what goes into the model and what the app checks before returning a result.",
    scenarios: [
      { label: "Explain a concept", steps: [{ label: "Context", detail: "Add the task, a short example, and the intended audience." }, { label: "Model", detail: "Generate a plain-English explanation." }, { label: "Check", detail: "Inspect accuracy and whether the answer follows the format.", state: "pass" }], outcome: "The model produces a draft. The app decides when it is ready to show." },
      { label: "Answer from a guide", steps: [{ label: "Context", detail: "Retrieve the relevant guide excerpts and their source IDs.", state: "pass" }, { label: "Model", detail: "Answer from the supplied excerpts and include citations." }, { label: "Check", detail: "Verify each cited ID belongs to the retrieved set.", state: "pass" }], outcome: "The app can show claims alongside their sources." },
      { label: "Evidence is missing", steps: [{ label: "Context", detail: "No relevant source was retrieved.", state: "stop" }, { label: "Model", detail: "A grounded answer is unavailable.", state: "idle" }, { label: "Check", detail: "Return an explicit fallback or ask a follow-up." }], outcome: "The app can be useful by saying what information is missing." },
    ],
  },
  "code-mode": {
    title: "Direct tool calls or Code Mode?",
    instruction: "Choose a task to compare individual tool calls with a bounded program composed from tools.",
    scenarios: [
      { label: "One lookup", steps: [{ label: "Model", detail: "Choose the help-article tool and its article ID." }, { label: "Host", detail: "Validate the ID and authorise the read.", state: "pass" }, { label: "Result", detail: "Return one article title." }], outcome: "A direct tool call is easy to inspect for a one-step task." },
      { label: "Combine several lookups", steps: [{ label: "Model", detail: "Propose a short program using typed read-only functions." }, { label: "Sandbox", detail: "Run with a call budget, a time limit, and a narrow tool set.", state: "pass" }, { label: "Result", detail: "Return a compact list of titles." }], outcome: "Code Mode can combine results before sending them back to the model." },
      { label: "Capability not granted", steps: [{ label: "Model", detail: "Propose an operation outside the available tool set." }, { label: "Host", detail: "Reject the operation before it crosses the capability boundary.", state: "stop" }, { label: "Result", detail: "Return an explicit error and preserve the original data.", state: "idle" }], outcome: "Only granted capabilities can be called." },
    ],
  },
  "rendering-flow": {
    title: "What runs where?",
    instruction: "Choose a moment to follow the server and browser in a React Server Components framework.",
    scenarios: [
      { label: "First page load", steps: [{ label: "Server", detail: "Run Server Components and prepare HTML plus the component payload.", state: "pass" }, { label: "Browser", detail: "Display initial HTML and load the necessary Client Component JavaScript." }, { label: "Interaction", detail: "Hydration connects the Client Component event handlers.", state: "pass" }], outcome: "Initial HTML can include both Server and Client Component output." },
      { label: "Change a local filter", steps: [{ label: "Server", detail: "No server request is needed for already loaded results.", state: "idle" }, { label: "Browser", detail: "The Client Component updates local state.", state: "pass" }, { label: "Interaction", detail: "The list re-renders from the new state.", state: "pass" }], outcome: "Browser state is enough for an existing list." },
      { label: "Save a preference", steps: [{ label: "Browser", detail: "Send the intended change to the app server." }, { label: "Server", detail: "Authenticate, authorise, and validate before writing.", state: "pass" }, { label: "Browser update", detail: "Show success or a useful error after the response." }], outcome: "The client manages interaction. The server owns the durable write." },
    ],
  },
  "integration-flow": {
    title: "Follow a third-party API request",
    instruction: "Select an outcome to see what the browser, app server, and vendor each do.",
    scenarios: [
      { label: "Vendor succeeds", steps: [{ label: "Browser", detail: "Request data from the app’s API." }, { label: "App server", detail: "Apply permissions, call the vendor, then validate and map its response.", state: "pass" }, { label: "Vendor", detail: "Returns a successful response before the deadline.", state: "pass" }], outcome: "The browser receives a small response shaped for the UI." },
      { label: "Vendor is rate limited", steps: [{ label: "Browser", detail: "Show a friendly retry state if fresh data is unavailable." }, { label: "App server", detail: "Read Retry-After, and bound any retry by the operation’s safety and time budget." }, { label: "Vendor", detail: "Returns HTTP 429.", state: "stop" }], outcome: "Use a bounded retry or a safe fallback when the provider asks you to wait." },
      { label: "Invalid response", steps: [{ label: "Browser", detail: "Show a recoverable error." }, { label: "App server", detail: "Reject a response that fails validation and record useful diagnostic metadata.", state: "stop" }, { label: "Vendor", detail: "Returns unexpected or incomplete data." }], outcome: "The vendor boundary prevents malformed data from entering the rest of the app." },
    ],
  },
  "git-flow": {
    title: "Follow an edit through Git",
    instruction: "Choose where the edit is now. See what Git will include in the next snapshot.",
    scenarios: [
      { label: "Edit a file", steps: [{ label: "Working tree", detail: "The file contains your latest edits.", state: "pass" }, { label: "Staging area", detail: "Git is still holding the previous version of this file.", state: "idle" }, { label: "Commit history", detail: "No new snapshot exists yet.", state: "idle" }], outcome: "Review the working diff to see the changes you can stage." },
      { label: "Stage the edit", steps: [{ label: "Working tree", detail: "Your working file still contains the edits." }, { label: "Staging area", detail: "The chosen changes are ready for the next commit.", state: "pass" }, { label: "Commit history", detail: "The branch still points at its previous commit." }], outcome: "Review the staged diff before committing." },
      { label: "Commit", steps: [{ label: "Working tree", detail: "Any edits outside staging remain local." }, { label: "Staging area", detail: "The selected changes become part of the snapshot." }, { label: "Commit history", detail: "The branch points to the new commit.", state: "pass" }], outcome: "Your local history records the change. Publishing it is a separate step." },
      { label: "Merge conflict", steps: [{ label: "Branch", detail: "Two histories contain overlapping edits." }, { label: "Staging area", detail: "Git marks the paths that need a decision.", state: "stop" }, { label: "Commit history", detail: "The merge waits for a staged resolution and checks.", state: "idle" }], outcome: "Read both changes and test the combined behaviour before finishing the merge." },
    ],
  },
  "containers-flow": {
    title: "How an image becomes a running service",
    instruction: "Choose a point in the workflow to see which tool is responsible for the outcome.",
    scenarios: [
      { label: "Build an image", steps: [{ label: "Source", detail: "A Dockerfile and build context describe what to package." }, { label: "Docker build", detail: "Create an image with the built app and its runtime.", state: "pass" }, { label: "Run", detail: "The image is ready to start or share." }], outcome: "A build produces an image you can run repeatedly." },
      { label: "Run a local stack", steps: [{ label: "Compose file", detail: "Define service images, local ports, and dependencies." }, { label: "Docker Compose", detail: "Start services together on a shared network.", state: "pass" }, { label: "Service check", detail: "Run a request through the published app port." }], outcome: "Separate containers can work together without publishing every dependency." },
      { label: "Roll out a release", steps: [{ label: "Registry", detail: "Supply a specific image version to deploy." }, { label: "Deployment", detail: "Replace Pods in line with the rollout settings.", state: "pass" }, { label: "Readiness", detail: "Direct normal Service traffic to ready Pods.", state: "pass" }], outcome: "Compare the running version and a smoke test before accepting the release." },
      { label: "A Pod is unready", steps: [{ label: "Probe", detail: "The readiness check fails.", state: "stop" }, { label: "Service", detail: "The unready endpoint is removed from normal traffic.", state: "stop" }, { label: "Diagnosis", detail: "Inspect events and logs before changing the release." }], outcome: "A failed readiness check controls traffic. A separate liveness or startup failure can trigger a restart." },
    ],
  },
} satisfies Record<string, Diagram>;

export type DiagramId = keyof typeof diagrams;
