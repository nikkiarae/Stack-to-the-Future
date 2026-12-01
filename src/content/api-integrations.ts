import type { Guide } from "./types";

export const integrationsGuide: Guide = {
  slug: "api-integrations",
  title: "APIs and third-party integrations checklist",
  shortTitle: "API integrations",
  description: "Build reliable third-party API integrations with Postman, server adapters, validation, retries, idempotency, webhooks, and tool interfaces.",
  intro: "Take a vendor integration from its first sandbox request to a reliable feature you can test, monitor, and expose as a tool.",
  area: "integrations",
  tags: ["api", "integrations", "testing", "webhooks"],
  diagram: "integration-flow",
  relatedGuides: ["authentication", "server-client-components", "ai-engineering"],
  sections: [
    {
      slug: "connect",
      title: "Connect to a provider",
      lessons: [
        {
          slug: "api-contract",
          title: "Read the API contract before writing code",
          tags: ["api", "integrations", "typescript"],
          summary: "Check the method, path, required fields, status codes, and API version.",
          what: "An API contract is the menu for another piece of software. It tells you what you can ask for and what you can expect in return.",
          why: "The successful example is only part of the contract. Missing data, rate limits, and different versions can affect your app.",
          implementation: ["Find the provider’s current API docs or OpenAPI document. Record the required method, authentication, response shape, error codes, and limits.", "Start in the provider’s sandbox with the smallest useful request. Decide whether the provider SDK or fetch is the clearest fit."],
          checks: ["Save one real success fixture and one documented error fixture from the sandbox.", "Confirm the documented version, method, and media type match the request your app sends."],
          related: ["sandbox-postman", "validate-responses", "credentials"],
          tools: ["postman", "openapi"],
          reading: {
            label: "OpenAPI specification",
            url: "https://spec.openapis.org/oas/latest.html",
          },
          example: {
            file: "server/partner/contract.ts",
            note: "TypeScript. This maps a documented provider resource into the app’s local shape. Run it only after the wire data has been validated.",
            code: `type PartnerItem = { sku: string; display_name: string; available: boolean };

export function toItem(data: PartnerItem) {
  return { id: data.sku, name: data.display_name, inStock: data.available };
}`,
          },
          demo: "integration-flow",
        },
        {
          slug: "sandbox-postman",
          title: "Try the integration in Postman and automate a smoke check",
          tags: ["api", "integrations", "testing"],
          summary: "Get one reproducible request working before connecting it to the UI.",
          what: "Postman is a workbench for sending a request and seeing the exact response. A collection groups requests that belong to one integration.",
          why: "A repeatable sandbox request helps you separate provider problems from bugs in your React code or server adapter.",
          implementation: ["Create a collection with a sandbox base URL and local credentials. Keep tokens in the tool’s private secret storage and out of exports.", "Inspect the request, status, headers, and response. Turn an important check into a TypeScript smoke test with timeouts."],
          checks: ["Run the successful request and compare when credentials are intentionally absent in your sandbox.", "Share the collection without secret values and run the scripted check from another local environment."],
          related: ["api-contract", "credentials", "validate-responses"],
          tools: ["postman", "curl"],
          reading: {
            label: "Postman environments and variables",
            url: "https://learning.postman.com/docs/use/send-requests/variables/variables-intro",
          },
          example: {
            file: "scripts/check-partner-sandbox.ts",
            note: "Node.js TypeScript. Set PARTNER_SANDBOX_URL and PARTNER_TOKEN to your vendor sandbox values. Adapt /health to a documented sandbox route.",
            code: `const sandbox = process.env.PARTNER_SANDBOX_URL;
const token = process.env.PARTNER_TOKEN;
if (!sandbox || !token) throw new Error("Configure the partner sandbox.");

const response = await fetch(new URL("/health", sandbox), {
  headers: { Authorization: "Bearer " + token },
  signal: AbortSignal.timeout(5_000),
});
if (!response.ok) throw new Error("Partner check returned " + response.status);

export {};`,
          },
        },
        {
          slug: "server-or-browser",
          title: "Choose a browser or server integration",
          tags: ["api", "integrations", "client", "server", "security"],
          summary: "Move requests behind your server when the provider needs a private key or trusted business logic.",
          what: "A browser may call an API directly when it is designed for public or browser-authorised access. Your app’s backend can call a provider with credentials and expose a small response to React.",
          why: "Browser traffic and public bundles are visible to the user. CORS affects which responses a web page can read. Your server can enforce permissions and keep private credentials inside its own environment.",
          implementation: ["Use a browser call only when the provider supports that origin and the credential fits the browser model.", "Keep privileged requests on the server. Authenticate the route if it exposes private information or consumes a privileged API quota."],
          checks: ["Inspect the browser bundle and outgoing requests for unexpected keys.", "Verify the browser’s allowed-origin behaviour and the app server’s permissions independently."],
          related: ["credentials", "validate-responses", "tool-adapters"],
          tools: ["chrome-devtools", "postman"],
          reading: {
            label: "MDN CORS guide",
            url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS",
          },
          example: {
            file: "src/api/fetchPartnerStatus.ts",
            note: "React client helper. Implement /api/partner/status on your own server. The browser calls that route with its own session.",
            code: `export async function fetchPartnerStatus(signal?: AbortSignal) {
  const response = await fetch("/api/partner/status", { signal });
  if (!response.ok) throw new Error("Partner status is unavailable.");
  return response.json() as Promise<unknown>;
}`,
          },
          demo: "integration-flow",
        },
        {
          slug: "credentials",
          title: "Use API keys and OAuth scopes deliberately",
          tags: ["api", "integrations", "authentication", "security"],
          summary: "Use the credential the provider expects and grant only the access required.",
          what: "An API key commonly identifies an application or project. An OAuth access token commonly gives bounded permission to act for an app or authorised account.",
          why: "A credential’s scopes, expiry, storage, and rotation affect how far it can reach. Server-side configuration keeps privileged secrets away from browser code.",
          implementation: ["Follow the provider’s auth flow and scope documentation. Prefer separate credentials for test and production, and keep private values in a controlled server environment.", "Use a maintained library for OAuth, keep refresh tokens in protected storage, and plan credential revocation or rotation."],
          checks: ["Check that a least-privilege sandbox token can perform the intended action and that a missing or expired credential fails clearly.", "Confirm that no auth values appear in frontend responses, shared test collections, or logs."],
          related: ["server-or-browser", "sandbox-postman", "integration-operations"],
          tools: ["postman"],
          reading: {
            label: "OWASP secrets management",
            url: "https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html",
          },
          example: {
            file: "server/partner/credentials.ts",
            note: "Server TypeScript. Use this only for a provider that documents bearer tokens. Load the value from the runtime secret store or server environment.",
            code: `export function partnerHeaders(env: NodeJS.ProcessEnv = process.env) {
  const token = env.PARTNER_TOKEN;
  if (!token) throw new Error("Partner credential is unavailable.");
  return new Headers({ Accept: "application/json", Authorization: "Bearer " + token });
}`,
          },
        },
        {
          slug: "validate-responses",
          title: "Validate provider responses and isolate the adapter",
          tags: ["api", "integrations", "typescript", "testing"],
          summary: "Check incoming data and map it into the shape your app understands.",
          what: "A provider’s JSON crosses into your app as runtime data. A TypeScript interface helps developers describe the expected data. A validator checks what really arrived.",
          why: "The provider may change fields, send an error payload, or have a temporary failure. An adapter gives your app one place to handle those changes.",
          implementation: ["Check status and expected content before decoding. Treat the parsed value as unknown and validate the fields your feature depends on.", "Map provider fields into a local type. Keep SDK or vendor-specific types inside the adapter."],
          checks: ["Test a valid payload, a missing key, an invalid field, and an unexpected status.", "Confirm failures give the UI a usable message while logs contain only reviewed metadata."],
          related: ["api-contract", "timeouts-retries", "integration-operations"],
          tools: ["postman", "typescript"],
          reading: {
            label: "MDN Using Fetch",
            url: "https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch",
          },
          example: {
            file: "server/partner/parse-item.ts",
            note: "TypeScript. The adapter calls parseItem after it receives JSON. Fail safely when required values have the wrong type.",
            code: `type Item = { id: string; name: string };

export function parseItem(value: unknown): Item {
  if (!value || typeof value !== "object") throw new Error("Invalid partner item.");
  if (!("sku" in value) || typeof value.sku !== "string") throw new Error("Missing item ID.");
  if (!("name" in value) || typeof value.name !== "string") throw new Error("Missing item name.");
  return { id: value.sku, name: value.name };
}`,
          },
          demo: "integration-flow",
        },
      ],
    },
    {
      slug: "operate",
      title: "Handle failures and expose tools",
      lessons: [
        {
          slug: "timeouts-retries",
          title: "Set timeouts and retry only safe operations",
          tags: ["api", "integrations", "performance", "testing"],
          summary: "Bound the wait and handle rate limits without multiplying requests.",
          what: "An external API sometimes needs more time or asks you to wait. A timeout gives your app a deadline. A retry checks again when trying again is safe.",
          why: "An unlimited wait hurts the UI. Blind retries can make a failing provider busier or repeat an important write.",
          implementation: ["Use a deadline and a bounded retry policy. Consider transient errors and follow Retry-After where documented.", "Retry reads or writes with a documented idempotency guarantee. Use backoff and jitter when multiple callers are likely to retry together."],
          checks: ["Test slow responses, a rate limit, and an error that should stop immediately.", "Check the elapsed time across retries and confirm repeated requests stay within the app’s budget."],
          related: ["idempotency", "validate-responses", "integration-operations"],
          tools: ["postman"],
          reading: {
            label: "MDN AbortSignal",
            url: "https://developer.mozilla.org/en-US/docs/Web/API/AbortSignal",
          },
          example: {
            file: "server/partner/read-with-timeout.ts",
            note: "Node.js TypeScript. This example sets a single deadline and lets the caller choose a retry or fallback. Pass the already validated provider URL.",
            code: `export async function readPartner(url: URL, signal?: AbortSignal) {
  const deadline = AbortSignal.timeout(3_000);
  const response = await fetch(url, {
    signal: signal ? AbortSignal.any([signal, deadline]) : deadline,
  });
  if (response.status === 429) {
    return { status: "rate_limited", retryAfter: response.headers.get("Retry-After") } as const;
  }
  if (!response.ok) throw new Error("Partner error " + response.status);
  return { status: "ok", payload: await response.json() as unknown } as const;
}`,
          },
          demo: "integration-flow",
        },
        {
          slug: "idempotency",
          title: "Make repeated writes safe with idempotency",
          tags: ["api", "integrations", "testing"],
          summary: "Use one key for the same business operation when the provider supports it.",
          what: "Idempotency is like keeping a receipt number. Repeating a request with the same number can let the service recognise that it already handled the purchase or booking.",
          why: "After a timeout, your app may not know whether the provider finished. Reusing the same key can prevent duplication where the API documents that behaviour.",
          implementation: ["Generate and save a key when you create the local operation, then reuse it for retries of that same operation and payload.", "Read the provider’s supported endpoints, key lifetime, and mismatch behaviour. Use separate keys for separate operations."],
          checks: ["Repeat the same sandbox operation with the original key and confirm the expected result is reused.", "Simulate a timeout and verify recovery reconciles the provider state before creating a new operation."],
          related: ["timeouts-retries", "webhook-deliveries", "integration-operations"],
          tools: ["postman"],
          reading: {
            label: "Stripe idempotent requests",
            url: "https://docs.stripe.com/api/idempotent_requests",
          },
          example: {
            file: "server/partner/submit.ts",
            note: "Server TypeScript. Use this pattern only on a provider endpoint that documents Idempotency-Key. Store the key together with the operation before sending.",
            code: `export function submit(
  url: URL,
  payload: { reference: string },
  savedKey: string,
  auth: Headers,
) {
  const headers = new Headers(auth);
  headers.set("Content-Type", "application/json");
  headers.set("Idempotency-Key", savedKey);
  return fetch(url, { method: "POST", headers, body: JSON.stringify(payload) });
}`,
          },
        },
        {
          slug: "webhook-deliveries",
          title: "Receive and verify webhook deliveries",
          tags: ["api", "integrations", "webhooks", "security"],
          summary: "Accept provider callbacks only after verification and handle repeats safely.",
          what: "A webhook is a message sent to your app when something happens elsewhere, like a shipment changing state.",
          why: "The provider can retry a delivery, and deliveries can arrive out of order. Verification and deduplication protect state changes.",
          implementation: ["Verify the provider’s signature against the original request body before using an event. Follow the vendor’s timestamp and key-rotation guidance.", "Persist a verified event ID or enqueue it durably before acknowledging it. Design handlers to be idempotent and handle out-of-order events where needed."],
          checks: ["Trigger a signed sandbox delivery and a repeat. Check that the business effect happens once.", "Confirm missing signatures or an unaccepted event type do not change local records."],
          related: ["idempotency", "credentials", "integration-operations"],
          tools: ["postman", "stripe-cli"],
          reading: {
            label: "Stripe webhook documentation",
            url: "https://docs.stripe.com/webhooks",
          },
          example: {
            file: "server/partner/receive.ts",
            note: "Server TypeScript. Inject the provider’s documented signature verifier and an enqueueOnce function backed by durable storage with a unique event ID.",
            code: `type WebhookEvent = { id: string; type: string };
type Verify = (raw: Uint8Array, signature: string) => WebhookEvent | null;
type EnqueueOnce = (event: WebhookEvent) => Promise<void>;

export async function receive(request: Request, verify: Verify, enqueueOnce: EnqueueOnce) {
  const signature = request.headers.get("Partner-Signature");
  const event = signature ? verify(new Uint8Array(await request.arrayBuffer()), signature) : null;
  if (!event) return new Response(null, { status: 400 });

  await enqueueOnce(event);
  return new Response(null, { status: 204 });
}`,
          },
        },
        {
          slug: "integration-operations",
          title: "Monitor and troubleshoot an integration",
          tags: ["api", "integrations", "observability", "testing"],
          summary: "Track the request outcome and enough context to find where it failed.",
          what: "Integration telemetry is a short record of each call, like what operation ran, how long it took, and what happened.",
          why: "Good diagnostics help distinguish provider outages, invalid data, unexpected auth failures, and slow responses. Keys and private payloads rarely belong in those diagnostics.",
          implementation: ["Record approved operation IDs, error categories, response status, and durations. Use a correlation ID where the provider documents one.", "Choose a useful alert for repeated failure or latency. Separate sandbox and live traffic and rotate credentials using the provider’s documented procedure."],
          checks: ["Simulate a known sandbox failure and check that it is easy to locate by request ID.", "Verify logs and traces stay useful with authentication values and private data removed."],
          related: ["timeouts-retries", "credentials", "webhook-deliveries"],
          tools: ["postman"],
          reading: {
            label: "OWASP logging guidance",
            url: "https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html",
          },
          example: {
            file: "server/partner/outcome-log.ts",
            note: "TypeScript. Pass an allowlisted operation and already reviewed metadata to your logger.",
            code: `type Operation = "read_catalogue" | "submit_request";
type Outcome = "ok" | "timeout" | "rate_limited" | "invalid_payload";

export function outcomeLog(operation: Operation, outcome: Outcome, durationMs: number) {
  return { service: "partner", operation, outcome, durationMs };
}`,
          },
        },
        {
          slug: "tool-adapters",
          title: "Expose an integration as a narrowly scoped tool",
          tags: ["api", "integrations", "agents", "mcp", "authorization"],
          summary: "Create a small capability for someone or something else to call.",
          what: "A tool adapter is a labelled handle to one operation, such as reading a product price. The adapter can serve your UI, an internal workflow, or an AI host.",
          why: "A small tool with explicit inputs and a stable result is easier to test and limit. Permission still belongs in your application even if a tool has a descriptive name.",
          implementation: ["Pick a task and define its input and output. Expose only the capability you intend to grant. A read-only lookup is a useful starting point.", "Validate input and authorise calls at the server boundary. Keep credentials inside the existing adapter and return only the approved response."],
          checks: ["Test an allowed item, a malformed input, and a resource the caller cannot read.", "Check the tool output contains the expected fields and never includes provider credentials."],
          related: ["server-or-browser", "validate-responses", "integration-operations"],
          tools: ["postman", "mcp-inspector"],
          reading: {
            label: "Official MCP architecture",
            url: "https://modelcontextprotocol.io/docs/learn/architecture",
          },
          example: {
            file: "server/partner/lookup-tool.ts",
            note: "Server TypeScript. Pass an authorised, read-only provider adapter. The model or caller can supply a catalogue ID, and the application decides which records it may read.",
            code: `type ReadItem = (id: string) => Promise<{ name: string } | null>;

export async function lookupItem(input: unknown, allowed: ReadonlySet<string>, read: ReadItem) {
  if (typeof input !== "string" || !allowed.has(input)) return { status: "denied" } as const;
  const item = await read(input);
  return item ? { status: "ok", name: item.name } as const : { status: "not_found" } as const;
}`,
          },
        },
      ],
    },
  ],
};
