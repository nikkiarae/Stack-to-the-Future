import type { Guide } from "./types";

const docs = "https://posthog.com/docs/";

export const analyticsGuide: Guide = {
  slug: "product-analytics",
  tags: ["analytics", "funnels", "privacy"],
  title: "Product analytics and event tracking",
  shortTitle: "Event tracking",
  description: "Design useful product events, choose client or server tracking, build PostHog funnels, and turn event data into website decisions.",
  intro: "Start with a decision you need to make. Track only the events that can help you make it, then check what the data actually says.",
  area: "analytics",
  diagram: "funnel",
  relatedGuides: ["browser-storage"],
  sections: [
    {
      slug: "collection",
      title: "Plan and collect events",
      lessons: [
        {
          slug: "event-plan",
          tags: ["analytics", "typescript", "privacy"],
          title: "Design an event and property plan",
          summary: "Name events around meaningful actions and define what each property means.",
          what: "An event is a small record of something that happened. Its properties describe the details you’ll need later, like which button location was used.",
          why: "If the same action is tracked under three names, it’s hard to count. A small catalogue also makes it easier to see which fields can identify someone.",
          implementation: ["Write down the question, the events that answer it, and which system owns each event. Use consistent past-tense names.", "Document property types, allowable values, and who can see them. Exclude secrets and unnecessary personal details."],
          checks: ["Perform a representative flow and inspect event names and types in a test project.", "Check that no form contents, raw credentials, or unexpected URL parameters were captured."],
          related: ["client-server-events", "tracking-consent", "signup-funnels"],
          tools: ["posthog", "typescript"],
          reading: { label: "PostHog event data model", url: docs + "data/events" },
          example: { file: "src/analytics/event-plan.ts", note: "Shared TypeScript types. Name the event for an action that happened, and capture only the listed fields.", code: `type LandingPage = "home" | "pricing";

export type ProductEvent =
  | { name: "signup_opened"; properties: { placement: LandingPage } }
  | { name: "signup_submitted"; properties: { form_version: "v1" | "v2" } }
  | { name: "account_created"; properties: { method: "email" | "provider" } };` },
        },
        {
          slug: "client-server-events",
          tags: ["analytics", "api"],
          title: "Choose client-side or server-side tracking",
          summary: "Track UI intent in React and durable outcomes after a server write.",
          what: "The browser can see that someone opened a form. The server can see whether their account was actually stored.",
          why: "Treating a button click as a completed signup can overstate success. A server event after a successful write can represent the real outcome.",
          implementation: ["Choose one owner per event. Record intent in the browser and record durable outcomes on the server after the write commits.", "Where delivery matters, persist an outbox entry with a stable event ID alongside the business write and handle retries at the publisher. Plan how anonymous and signed-in activity can be joined where appropriate."],
          checks: ["Test a success, a failed save, and a retry. The failed save should create no success event and the retry should not produce multiple counted outcomes.", "Inspect a browser event and server event to verify source, identity, and timestamps in your test project."],
          related: ["browser-events", "event-identity", "signup-funnels"],
          tools: ["posthog", "chrome-devtools"],
          reading: { label: "PostHog event capture", url: docs + "product-analytics/capture-events" },
          demo: "event-flow",
          example: { file: "server/publish-account-created.ts", note: "Server TypeScript with posthog-node. Call after a committed account creation when collection is allowed. The outbox supplies a stable UUID and timestamp. Await the SDK’s send attempt and handle delivery signals in the worker.", code: `import type { PostHog } from "posthog-node";

type StoredSignup = {
  eventId: string;
  occurredAt: Date;
  analyticsId: string;
  method: "email" | "provider";
};

export function publishAccountCreated(client: PostHog, signup: StoredSignup) {
  return client.captureImmediate({
    distinctId: signup.analyticsId,
    event: "account_created",
    uuid: signup.eventId,
    timestamp: signup.occurredAt,
    properties: { method: signup.method },
  });
}` },
        },
        {
          slug: "browser-events",
          tags: ["analytics", "react"],
          title: "Capture a meaningful interaction in React",
          summary: "Send an event when the action actually happens, with a small, approved payload.",
          what: "A browser event comes from something the person does or sees on the page. React already has a moment when the interface opens the signup form.",
          why: "Capturing in the relevant handler helps avoid counting renders or incidental clicks as intentional steps.",
          implementation: ["Record the event after triggering the intended UI action. Gate optional events on the person’s analytics choice.", "Send the approved event name and properties. Keep sensitive form fields out of capture."],
          checks: ["Open the form from an intended location and check the test project for one event with the expected placement.", "Repeat after declining tracking and verify no event is sent."],
          related: ["event-plan", "client-server-events", "tracking-consent"],
          tools: ["posthog", "chrome-devtools"],
          reading: { label: "PostHog React SDK guide", url: docs + "libraries/react" },
          demo: "event-flow",
          example: { file: "src/components/OpenSignup.tsx", note: "React with posthog-js. Render where an existing handler can open the form. Initialize PostHog and check the current analytics choice before calling capture.", code: `import posthog from "posthog-js";

type Props = {
  openSignup: () => void;
  placement: "home" | "pricing";
  analyticsAllowed: boolean;
};

export function OpenSignup({ openSignup, placement, analyticsAllowed }: Props) {
  function open() {
    openSignup();
    if (analyticsAllowed) posthog.capture("signup_opened", { placement });
  }

  return <button onClick={open} type="button">Create an account</button>;
}` },
        },
        {
          slug: "event-identity",
          tags: ["analytics", "authentication", "privacy"],
          title: "Link allowed browser and server events",
          summary: "Join events only when you have a stable identifier and permission to make the connection.",
          what: "Two activity records can describe the same person. An analytics identifier tells the analytics tool which records belong together.",
          why: "A funnel can lose completed signups if browser and server events use unrelated identifiers. It can also mix up people on a shared browser if sign-out keeps the previous identity.",
          implementation: ["Use a stable, deliberately chosen internal analytics ID. If allowed, identify after the app knows the signed-in user and use the same ID when reporting server outcomes.", "Reset the client identity on sign-out and test shared-browser behaviour. Verify anonymous-to-identified joins using a test project before relying on the resulting funnel."],
          checks: ["Use a test user and confirm the browser and server events appear in the intended history.", "Sign out and sign in with a second test account. Check that later activity belongs only to the second account."],
          related: ["client-server-events", "tracking-consent", "signup-funnels"],
          tools: ["posthog", "chrome-devtools"],
          reading: { label: "PostHog identification guide", url: docs + "product-analytics/identify" },
          example: { file: "src/analytics/identity.ts", note: "React client with posthog-js. Call identify after a permitted sign-in and reset after sign-out if the SDK was started. Use the same analyticsId in permitted server events.", code: `import posthog from "posthog-js";

export function identifySignedInUser(analyticsId: string, analyticsAllowed: boolean) {
  if (analyticsAllowed) posthog.identify(analyticsId);
}

export function resetAnalyticsIdentity(sdkStarted: boolean) {
  if (sdkStarted) posthog.reset();
}` },
        },
        {
          slug: "tracking-consent",
          tags: ["analytics", "cookies", "browser-storage", "privacy"],
          title: "Respect analytics choices and storage settings",
          summary: "Decide what you collect, when tracking starts, and how someone can change their choice.",
          what: "An analytics setting tells the site whether it may collect optional usage data. A cookie or another storage mechanism may help the browser remember that choice.",
          why: "A client SDK may use browser storage or automatically collect events. Both the browser and server should enforce the product’s intended collection policy.",
          implementation: ["Decide what’s needed for this feature and which choices apply to each stream. Leave optional collection switched off until the app has permission to start it.", "Disable unwanted default tracking, decide on persistence, and document how withdrawal changes both browser and server collection."],
          checks: ["Start with a fresh profile and verify no optional requests occur before acceptance.", "Reject or withdraw and confirm collection stops in both streams. Inspect browser storage and outgoing payloads."],
          related: ["event-plan", "client-server-events"],
          tools: ["posthog", "chrome-devtools"],
          reading: { label: "PostHog React SDK guide", url: docs + "libraries/react" },
          example: { file: "src/analytics/browser.ts", note: "React client with posthog-js. Supply the public project token and project API host. Invoke once after acceptance before capture, and call stopAnalytics when someone withdraws.", code: `import posthog from "posthog-js";

export function startAnalytics(publicToken: string, apiHost: string) {
  posthog.init(publicToken, {
    api_host: apiHost,
    autocapture: false,
    capture_pageview: false,
    capture_pageleave: false,
    disable_session_recording: true,
    persistence: "memory",
  });
  posthog.opt_in_capturing({ captureEventName: false });
}

export function trackSignupOpened(placement: "home" | "pricing") {
  if (posthog.has_opted_in_capturing()) {
    posthog.capture("signup_opened", { placement });
  }
}

export function stopAnalytics() {
  posthog.opt_out_capturing();
}` },
        },
      ],
    },
    {
      slug: "decision",
      title: "Read the data and make a decision",
      lessons: [
        {
          slug: "signup-funnels",
          tags: ["analytics", "funnels"],
          title: "Build a funnel in PostHog",
          summary: "Measure how many people move through a sequence such as signup.",
          what: "A funnel is a series of steps. It tells you how many people who started also reached each later step in order.",
          why: "An overall signup rate can tell you there’s a problem. The step rates and eligible denominator help you choose where to investigate.",
          implementation: ["In a PostHog Funnels insight, add signup_opened, signup_submitted, and account_created in order. Pick a meaningful conversion window and date range.", "Compare the flow with a test user. Confirm your identity rules can join events across the browser and server for users you’re allowed to track."],
          checks: ["Recreate one complete flow and one partial flow in a test project.", "Check unique people, event order, time window, and denominator before interpreting the chart."],
          related: ["event-identity", "segment-results", "data-decisions"],
          tools: ["posthog"],
          reading: { label: "PostHog funnels", url: docs + "product-analytics/funnels" },
          demo: "funnel",
          example: { file: "src/analytics/funnel-math.ts", note: "TypeScript. Use aggregate counts PostHog has already matched into ordered steps. Multiplying percentages from independent event totals would answer a different question.", code: `type Funnel = { opened: number; submitted: number; created: number };

export function signupRates(counts: Funnel) {
  const divide = (part: number, whole: number) => whole ? part / whole : null;
  return {
    openToSubmit: divide(counts.submitted, counts.opened),
    submitToCreate: divide(counts.created, counts.submitted),
    overall: divide(counts.created, counts.opened),
  };
}` },
        },
        {
          slug: "segment-results",
          tags: ["analytics", "funnels"],
          title: "Extract useful differences between segments",
          summary: "Compare meaningful groups before changing the whole website.",
          what: "A segment is a smaller group inside the data, like people who started signup on mobile.",
          why: "A change in the overall rate may reflect a shift in who visited. Separate groups can reveal a problem that the overall average hides.",
          implementation: ["Choose a breakdown tied to the question, such as device or form version. Keep the same event definitions, denominator, and time window across groups.", "Use the PostHog insight or its export to compare counts alongside conversion rates. Check small groups and changes to collection before drawing conclusions."],
          checks: ["Spot-check a sample of events for the expected segment value.", "Check absolute counts and rates together. Confirm missing or unknown segment values are accounted for."],
          related: ["signup-funnels", "data-decisions", "event-plan"],
          tools: ["posthog", "typescript"],
          reading: { label: "PostHog insights", url: docs + "product-analytics/insights" },
          demo: "funnel",
          example: { file: "src/analytics/segment-summary.ts", note: "TypeScript. Pass aggregated, consistently defined funnel counts. Keep the denominators visible when showing percentages.", code: `type Segment = { name: string; entered: number; completed: number };

export function summariseSegments(rows: Segment[]) {
  return rows.map(({ name, entered, completed }) => ({
    name, entered, completed,
    rate: entered > 0 ? completed / entered : null,
  }));
}` },
        },
        {
          slug: "data-decisions",
          tags: ["analytics", "funnels", "testing"],
          title: "Turn a metric into a website decision",
          summary: "Use the data to choose a concrete hypothesis, change, and success measure.",
          what: "A metric points to something worth asking about. If mobile visitors stop moving at a particular step, find what could make that step difficult.",
          why: "A chart shows what happened. It rarely tells you why on its own. Direct observation and, where appropriate, a well-designed experiment can help.",
          implementation: ["Write the question and expected change before editing the page. For example, if mobile fails at submit, inspect form errors and watch test users complete it.", "Choose a primary outcome and a guardrail. Compare the same audience and window. Use a properly planned experiment for causal conclusions when practical."],
          checks: ["Confirm event definitions and traffic quality stayed stable. Compare the outcomes and the guardrail after the planned window.", "Record what you changed, what the result does and doesn’t support, and your next decision."],
          related: ["segment-results", "signup-funnels"],
          tools: ["posthog"],
          reading: { label: "PostHog product analytics guide", url: docs + "product-analytics" },
          example: { file: "src/analytics/signup-measurement-plan.ts", note: "TypeScript. Keep the plan next to the event definitions so changes to either stay visible in review.", code: `export const signupMeasurement = {
  question: "Does simplifying mobile signup improve completion?",
  cohort: "People who opened signup on mobile",
  primaryMetric: "Account creation per signup opened",
  guardrail: "Form errors per signup opened",
  conversionWindowHours: 24,
  decision: "Review completion and errors after the planned comparison.",
} as const;` },
        },
      ],
    },
  ],
};
