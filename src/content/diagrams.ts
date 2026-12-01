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
} satisfies Record<string, Diagram>;

export type DiagramId = keyof typeof diagrams;
