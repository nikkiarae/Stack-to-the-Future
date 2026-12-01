import type { Guide } from "./types";

const ow = "https://cheatsheetseries.owasp.org/cheatsheets/";
const authDoc = ow + "Authentication_Cheat_Sheet.html";
const sessionDoc = ow + "Session_Management_Cheat_Sheet.html";
const accessDoc = ow + "Authorization_Cheat_Sheet.html";

export const authenticationGuide: Guide = {
  slug: "authentication",
  tags: ["authentication", "security"],
  title: "Authentication checklist",
  shortTitle: "Authentication",
  description: "Learn how React apps sign people in, check server sessions, handle expiry, and add stronger authentication.",
  intro: "Authentication answers one question: who is making this request?",
  area: "identity",
  diagram: "auth-flow",
  relatedGuides: ["authorization", "browser-storage"],
  sections: [{
    slug: "signin",
    title: "Sign-in and sessions",
    lessons: [
      {
        slug: "sign-in-flow",
        tags: ["authentication", "security"],
        title: "Wire up a sign-in flow",
        summary: "Use an identity provider or a trusted server to verify who is signing in.",
        what: "Signing in is how the app checks who you are. In a provider flow, a specialist service checks your identity and returns you to the app.",
        why: "The app needs a trusted identity before it can show private data. Provider flows also reduce how much credential handling the app owns.",
        implementation: ["Use an established OIDC library or your provider’s SDK. Register exact callback URLs and use its supported state, nonce, and PKCE protections.", "The server validates the callback and creates the session. The React UI can start the flow by linking to the server’s sign-in route."],
        checks: ["Finish the normal flow and confirm the app shows the expected test account.", "Cancel at the provider and confirm the app shows a safe failure state with no signed-in session."],
        related: ["react-auth-provider", "session-lifecycle", "account-recovery"],
        tools: ["chrome-devtools"],
        reading: { label: "OWASP authentication guidance", url: authDoc },
        demo: "auth-flow",
        example: { file: "src/components/SignInLink.tsx", note: "React. Configure /auth/sign-in on your server with your chosen OIDC provider or auth library before using this link.", code: `export function SignInLink() {
  return <a href="/auth/sign-in">Sign in</a>;
}` },
      },
      {
        slug: "react-auth-provider",
        tags: ["authentication", "react"],
        title: "Connect a React app to a hosted identity provider",
        summary: "Use the provider’s React SDK for sign-in and a browser login state.",
        what: "A hosted identity provider runs the sign-in screen and returns control to your app. Its React provider tells components when sign-in is loading, complete, or unavailable.",
        why: "This is a common SPA setup. The provider handles the sign-in protocol while your API remains responsible for validating requests and enforcing permissions.",
        implementation: ["Register a single-page application and its exact callback and logout origins with your provider.", "Wrap React in the provider and use its sign-in and loading state. Configure your API audience with the provider when calling a protected API, and validate its access tokens on the API side."],
        checks: ["Start signed out, complete provider sign-in, and confirm the callback returns to your app.", "Check loading, error, cancellation, and an API response where there is no valid access token."],
        related: ["sign-in-flow", "session-lifecycle", "strong-sign-in"],
        tools: ["chrome-devtools", "postman"],
        reading: { label: "Auth0 React SDK", url: "https://auth0.com/docs/libraries/auth0-react" },
        example: { file: "src/App.tsx", note: "React with @auth0/auth0-react. Register the current origin as a callback URL and replace the example public client ID and domain. This SPA setup uses the SDK’s default in-memory token cache.", code: `import { Auth0Provider, useAuth0 } from "@auth0/auth0-react";

function Account() {
  const { isLoading, isAuthenticated, error, loginWithRedirect } = useAuth0();
  if (isLoading) return <p role="status">Checking sign-in…</p>;
  if (error) return <p role="alert">Sign-in is unavailable. Try again.</p>;
  if (isAuthenticated) return <p>Signed in</p>;

  return (
    <button type="button" onClick={() => void loginWithRedirect()}>
      Sign in
    </button>
  );
}

export default function App() {
  return (
    <Auth0Provider
      domain="your-tenant.auth0.com"
      clientId="your-public-client-id"
      authorizationParams={{ redirect_uri: window.location.origin }}
    >
      <Account />
    </Auth0Provider>
  );
}` },
      },
      {
        slug: "session-lifecycle",
        tags: ["authentication", "cookies", "security"],
        title: "Check session expiry and sign-out",
        summary: "Keep the server in charge of whether a session is current.",
        what: "A server session is a temporary pass. The server checks when it expires and can cancel it when you sign out.",
        why: "An old browser tab may look signed in long after the server has expired or revoked the session.",
        implementation: ["Use an opaque identifier generated by the authentication library and use an appropriately scoped secure HttpOnly cookie.", "Load and validate the session on each protected server request. On sign-out, revoke it and clear the cookie."],
        checks: ["Use a short-lived test session and confirm an expired session gets a sign-in prompt.", "Sign out and confirm other open tabs cannot continue protected requests with the old session."],
        related: ["sign-in-flow", "strong-sign-in"],
        tools: ["chrome-devtools", "postman"],
        reading: { label: "OWASP session management guidance", url: sessionDoc },
        demo: "auth-flow",
        example: { file: "server/current-user.ts", note: "Server TypeScript. Pass a session retrieved by the authentication library from its trusted session store, never a session object submitted by the browser.", code: `type StoredSession = {
  userId: string;
  expiresAt: number;
  revoked: boolean;
};

export function currentUser(session: StoredSession | null, now = Date.now()) {
  if (!session || session.revoked || session.expiresAt <= now) return null;
  return { id: session.userId };
}` },
      },
      {
        slug: "strong-sign-in",
        tags: ["authentication", "security"],
        title: "Require stronger sign-in for sensitive actions",
        summary: "Use passkeys or additional verification when the action is sensitive.",
        what: "Extra verification is like asking for a second check before opening a safe. A passkey uses the device to prove you hold the right credential.",
        why: "A valid session may have started hours ago. A recent verification step protects sensitive operations such as changing recovery details.",
        implementation: ["Use your identity provider’s supported passkey or MFA flow. Have the server check recent verification before a sensitive change.", "Plan how users enroll, recover, and revoke trusted credentials."],
        checks: ["Confirm the normal session can view the account but updating sensitive information requests verification.", "Complete verification and confirm the authorised action is now available for the intended window."],
        related: ["sign-in-flow", "session-lifecycle", "account-recovery"],
        tools: ["chrome-devtools"],
        reading: { label: "OWASP multi-factor authentication guidance", url: ow + "Multifactor_Authentication_Cheat_Sheet.html" },
        example: { file: "server/recent-verification.ts", note: "Server TypeScript. verifiedAt must come from trusted provider information your server verified. Pair this check with normal authorization.", code: `const maxAgeMs = 5 * 60 * 1000;

export function hasRecentVerification(verifiedAt: number | null, now = Date.now()) {
  if (verifiedAt === null) return false;
  const age = now - verifiedAt;
  return age >= 0 && age <= maxAgeMs;
}` },
      },
      {
        slug: "account-recovery",
        tags: ["authentication", "security"],
        title: "Plan account recovery",
        summary: "Give people a safe way back into an account they control.",
        what: "Recovery is a spare route for someone who no longer has their usual sign-in method.",
        why: "Recovery can become the weakest part of sign-in. It must work without revealing whether a specific address has an account.",
        implementation: ["Use your provider’s recovery flow with short-lived, single-use credentials. Return the same public response for matching and non-matching accounts.", "Invalidate relevant sessions after a successful credential reset and notify the account holder."],
        checks: ["Compare the public response for two test addresses, only one of which is registered.", "Confirm a used or expired recovery link cannot be reused."],
        related: ["strong-sign-in", "session-lifecycle"],
        tools: ["chrome-devtools", "postman"],
        reading: { label: "OWASP account recovery guidance", url: ow + "Forgot_Password_Cheat_Sheet.html" },
        example: { file: "src/components/RecoveryRequest.tsx", note: "React. Render this after the server accepts a recovery request, regardless of account existence. Handle malformed requests or network errors elsewhere.", code: `export function RecoveryRequestAccepted() {
  return (
    <p role="status">
      If an account matches that address, we’ll send recovery steps.
    </p>
  );
}` },
      },
    ],
  }],
};

export const authorizationGuide: Guide = {
  slug: "authorization",
  tags: ["authorization", "security", "testing"],
  title: "Authorization checklist",
  shortTitle: "Authorization",
  description: "Learn to check roles, ownership, workspace boundaries, and permission changes in React apps with server-side TypeScript.",
  intro: "Authorization answers a separate question: what is this person allowed to do with this resource?",
  area: "identity",
  diagram: "access-flow",
  relatedGuides: ["authentication", "frontend-security"],
  sections: [{
    slug: "permissions",
    title: "Permissions and boundaries",
    lessons: [
      {
        slug: "resource-permissions",
        tags: ["authorization", "security", "api"],
        title: "Check identity, action, and resource",
        summary: "Make the permission decision on the server for the particular record.",
        what: "Authorization is the rule that says which drawer you can open. A valid identity tells the app whose key you have.",
        why: "Two signed-in people can have different access to the same record. Hiding a button only changes the interface.",
        implementation: ["Default to denying access. Check the authenticated actor, requested action, and trusted resource data at the server boundary.", "Reuse this decision for both reads and writes. Return private information only after the check passes."],
        checks: ["Verify that the intended staff or owner can complete the action in staging.", "With another test account, confirm the same action produces no private response or stored change."],
        related: ["role-permissions", "workspace-boundaries", "test-permissions"],
        tools: ["postman"],
        reading: { label: "OWASP authorization guidance", url: accessDoc },
        demo: "access-flow",
        example: { file: "server/can-edit-draft.ts", note: "Server TypeScript. Load the draft and actor through trusted services before calling this policy, then deny the write when it returns false.", code: `type Actor = { id: string };
type Draft = { ownerId: string; locked: boolean };

export function canEditDraft(actor: Actor | null, draft: Draft) {
  return actor !== null && actor.id === draft.ownerId && !draft.locked;
}` },
      },
      {
        slug: "role-permissions",
        tags: ["authorization", "security"],
        title: "Map roles to specific permissions",
        summary: "Give each tested role only the actions it needs.",
        what: "A role is a bundle of permissions. A reviewer might read and comment while an editor can also change an article.",
        why: "Explicit permissions keep rules readable as roles evolve. A role can still need a resource or workspace check.",
        implementation: ["Define a short set of actions and a default-deny role map on the server.", "Read the actor’s role from trusted membership data. Let the React UI use derived capabilities for display."],
        checks: ["Review the role-action table with the product owner.", "Check actions allowed and denied for each role in a test environment."],
        related: ["resource-permissions", "workspace-boundaries", "test-permissions"],
        tools: ["postman"],
        reading: { label: "OWASP authorization guidance", url: accessDoc },
        example: { file: "server/role-permissions.ts", note: "Server TypeScript. Use the trusted role for the resource’s workspace, then separately check record-level constraints.", code: `type Role = "viewer" | "editor";
type Action = "read" | "edit";

const grants: Record<Role, ReadonlySet<Action>> = {
  viewer: new Set(["read"]),
  editor: new Set(["read", "edit"]),
};

export function hasGrant(role: Role | null, action: Action) {
  return role !== null && grants[role].has(action);
}` },
      },
      {
        slug: "workspace-boundaries",
        tags: ["authorization", "security", "database"],
        title: "Keep workspaces isolated",
        summary: "Make sure workspace membership limits which records the server can use.",
        what: "A workspace is a shared room. An editor in one room does not automatically work in another.",
        why: "Apps that share a database must keep each workspace’s information inside its own boundary.",
        implementation: ["Resolve membership on the server and scope resource queries to the trusted workspace or organisation.", "Apply the same boundary when serving a file, background job, or cached response."],
        checks: ["Use two test workspaces that have their own records.", "Confirm lists and individual record views return data only from the selected authorised workspace."],
        related: ["role-permissions", "resource-permissions", "test-permissions"],
        tools: ["postman"],
        reading: { label: "OWASP multi-tenant security guidance", url: ow + "Multi_Tenant_Security_Cheat_Sheet.html" },
        demo: "access-flow",
        example: { file: "server/read-document.ts", note: "Server TypeScript. The member comes from a trusted workspace membership check; the repository query must enforce both IDs.", code: `type Membership = { workspaceId: string };
type Document = { id: string; title: string };
type FindDocument = (ids: { id: string; workspaceId: string }) => Promise<Document | null>;

export async function readDocument(
  member: Membership | null,
  id: string,
  findDocument: FindDocument,
) {
  if (!member) return null;
  return findDocument({ id, workspaceId: member.workspaceId });
}` },
      },
      {
        slug: "test-permissions",
        tags: ["authorization", "security", "testing"],
        title: "Test allowed, denied, and revoked access",
        summary: "Turn the permission rules into regression checks.",
        what: "A permission table says who should get in. A test checks that the app still follows that table after changes.",
        why: "A feature can preserve the normal editor flow while accidentally changing what viewers or former members can access.",
        implementation: ["Start from your feature’s access matrix. Cover signed-out requests, valid roles, record ownership, and revoked membership.", "Check both the policy and the server endpoint where it is enforced."],
        checks: ["Confirm tests assert what was returned and whether data changed.", "Run the suite when permissions, caching, or account lifecycle logic changes."],
        related: ["resource-permissions", "role-permissions", "workspace-boundaries"],
        tools: ["postman", "typescript"],
        reading: { label: "OWASP authorization guidance", url: accessDoc },
        example: { file: "server/can-edit-draft.test.ts", note: "Vitest with the canEditDraft helper from the resource permissions lesson. Add a server-level test for the same cases.", code: `import { expect, test } from "vitest";
import { canEditDraft } from "./can-edit-draft";

const draft = { ownerId: "owner", locked: false };

test("only the owner can edit an unlocked draft", () => {
  expect(canEditDraft({ id: "owner" }, draft)).toBe(true);
  expect(canEditDraft({ id: "viewer" }, draft)).toBe(false);
  expect(canEditDraft(null, draft)).toBe(false);
  expect(canEditDraft({ id: "owner" }, { ...draft, locked: true })).toBe(false);
});` },
      },
    ],
  }],
};
