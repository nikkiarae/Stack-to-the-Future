import type { Guide } from "./types";

export const dockerGuide: Guide = {
  slug: "docker-orchestration",
  title: "Docker and orchestration checklist",
  shortTitle: "Docker & orchestration",
  description: "Learn Dockerfiles, images, volumes, networks, Compose, Kubernetes workloads, probes, resources, and rollouts.",
  intro: "Package a React app as an image, run services together locally, then learn how an orchestrator keeps workloads running.",
  area: "delivery",
  tags: ["docker", "containers", "kubernetes", "orchestration", "deployment"],
  diagram: "containers-flow",
  relatedGuides: ["git", "build-react-repos", "server-client-components"],
  sections: [
    {
      slug: "package-and-run",
      title: "Build and run with Docker",
      lessons: [
        {
          slug: "images-containers",
          title: "Understand images, containers, and registries",
          tags: ["docker", "containers"],
          summary: "Tell the packaged app, the running instance, and the place that stores images apart.",
          what: "An image is the packaged recipe and ingredients. A container is a running instance of that package. A registry stores and distributes images.",
          why: "Several containers can run from the same image. Their local writable data and their process lifetimes are separate.",
          implementation: ["Start with an official sample image, run it as a disposable container, and inspect its output.", "Identify the image reference, container name, and exit status before moving on to your own app."],
          checks: ["Run the same image twice and confirm that each run has its own process.", "List your images and containers separately. Confirm a disposable container is removed after exit."],
          related: ["dockerfiles", "ports-network", "registries"],
          terminal: [
            {
              command: "docker run --rm hello-world",
              purpose: "Run the official sample and remove this container when it exits.",
            },
            {
              command: "docker image ls hello-world",
              purpose: "Find the image that remains on disk.",
            },
          ],
          tools: ["docker"],
          reading: {
            label: "Docker container concepts",
            url: "https://docs.docker.com/get-started/docker-concepts/the-basics/what-is-a-container/",
          },
          example: {
            file: "scripts/read-docker-image.ts",
            note: "Node.js TypeScript. Run after hello-world has been downloaded. This reads local image metadata without running another container.",
            code: `import { execFileSync } from "node:child_process";

const id = execFileSync("docker", [
  "image", "inspect", "--format", "{{.Id}}", "hello-world",
], { encoding: "utf8" }).trim();

console.log({ imageId: id });`,
          },
          demo: "containers-flow",
        },
        {
          slug: "dockerfiles",
          title: "Build a reproducible React image with a Dockerfile",
          tags: ["docker", "containers", "react", "builds"],
          summary: "Build a standard React app in one stage and serve the result from a smaller runtime stage.",
          what: "A Dockerfile lists the steps for creating an image. A multi-stage build can compile the source in one stage and copy the output into another.",
          why: "A production image can carry the app’s built files without carrying its entire source checkout and build toolchain.",
          implementation: ["Put a Dockerfile and a .dockerignore at the project root. Exclude dependency folders, build output, Git metadata, and private environment files from the context.", "Install from the package lock, build the app, and copy only dist into the runtime stage. Add a host rewrite if a client-routed SPA needs direct URLs."],
          checks: ["Build from a clean checkout and run the image. Confirm the home page and assets load.", "Check the image’s runtime user and change a source file to see which build layers can be reused."],
          related: ["images-containers", "ports-network", "registries"],
          terminal: [
            {
              command: "node scripts/print-dockerfile.ts",
              purpose: "Print the example below. Save the output as Dockerfile in a new React practice project.",
            },
            {
              command: "docker build --tag stack-web:dev .",
              purpose: "Build the project from the current directory.",
            },
            {
              command: "docker run --rm --publish 127.0.0.1:8080:8080 stack-web:dev",
              purpose: "Serve the image on local port 8080.",
            },
          ],
          tools: ["docker"],
          reading: {
            label: "Docker multi-stage builds",
            url: "https://docs.docker.com/build/building/multi-stage/",
          },
          example: {
            file: "scripts/print-dockerfile.ts",
            note: "Node.js 22.18+ TypeScript. The output is a Dockerfile for a Vite React app with an npm lockfile. Use a digest for reproducible production bases.",
            code: `const dockerfile = [
  "FROM node:22-bookworm-slim AS build",
  "WORKDIR /app",
  "COPY package.json package-lock.json ./",
  "RUN npm ci",
  "COPY . .",
  "RUN npm run build",
  "",
  "FROM nginxinc/nginx-unprivileged:alpine AS runtime",
  "COPY --from=build /app/dist /usr/share/nginx/html",
  "EXPOSE 8080",
];

console.log(dockerfile.join("\\n"));

export {};`,
          },
        },
        {
          slug: "ports-network",
          title: "Publish a port and connect containers",
          tags: ["docker", "containers", "api"],
          summary: "Distinguish an in-container port, a published host port, and a network service name.",
          what: "A container has its own network address. Publishing a port creates a way for the host to reach the app listening inside it.",
          why: "Dockerfile EXPOSE documents the intended port. A published port actually maps traffic to it. Other containers on a shared network can use a service name without a host port.",
          implementation: ["Make sure the app listens on the container’s intended interface and port.", "Publish only the host ports you need. For a local lab, bind the published app port to 127.0.0.1."],
          checks: ["Confirm the route works through the mapped host port.", "For Compose services, confirm an internal dependency resolves by name without publishing its port."],
          related: ["dockerfiles", "compose", "deployments-services"],
          terminal: [
            {
              command: "docker run --rm --name stack-web-lab --publish 127.0.0.1:8080:8080 stack-web:dev",
              purpose: "Publish the example site only on loopback.",
            },
            {
              command: "docker port stack-web-lab",
              purpose: "In another terminal, see which host port maps to the container.",
            },
          ],
          tools: ["docker", "curl"],
          reading: {
            label: "Docker port publishing",
            url: "https://docs.docker.com/engine/network/port-publishing/",
          },
          example: {
            file: "scripts/check-local-container.ts",
            note: "Node.js TypeScript. Run this after starting the example container. Adapt the port to your published host port.",
            code: `const reply = await fetch("http://127.0.0.1:8080/", {
  signal: AbortSignal.timeout(3_000),
});

if (!reply.ok) throw new Error("Container returned HTTP " + reply.status);
console.log("The published port is reachable.");

export {};`,
          },
        },
        {
          slug: "volumes",
          title: "Keep persistent data outside the container",
          tags: ["docker", "containers", "database"],
          summary: "Give application data a named volume when it must survive replacement.",
          what: "A volume is storage Docker manages separately from a container’s writable layer. A bind mount connects a path on the host to a path in the container.",
          why: "Replacing a container should be routine. The data it owns needs its own lifecycle, permissions, backups, and restore checks.",
          implementation: ["Use a named volume for a local database or other persisted state when appropriate. Use a bind mount for deliberate host-file access, such as editing code in a dev workflow.", "Plan which data needs a backup and how the new container can read it."],
          checks: ["Write disposable data and replace the container using the same volume. Confirm the data survives.", "Check that restoring a backup works in a separate test volume."],
          related: ["compose", "images-containers"],
          terminal: [
            {
              command: "docker volume create stack-lab-data",
              purpose: "Create a named volume for the exercise.",
            },
            {
              command: "docker volume inspect stack-lab-data",
              purpose: "Inspect the chosen volume before mounting it.",
            },
          ],
          tools: ["docker"],
          reading: {
            label: "Docker volumes",
            url: "https://docs.docker.com/engine/storage/volumes/",
          },
          example: {
            file: "scripts/inspect-lab-volume.ts",
            note: "Node.js TypeScript. Create the practice volume first. The script prints its name using Docker’s formatted output.",
            code: `import { execFileSync } from "node:child_process";

const name = execFileSync("docker", [
  "volume", "inspect", "--format", "{{.Name}}", "stack-lab-data",
], { encoding: "utf8" });

console.log(name.trim());`,
          },
        },
        {
          slug: "compose",
          title: "Run a local stack with Docker Compose",
          tags: ["docker", "containers", "api"],
          summary: "Describe how local services, networks, and dependencies run together.",
          what: "Compose reads a project file that describes several services. It can start an app and its dependencies with one command.",
          why: "A checked-in definition gives teammates repeatable networking and configuration. A running container can still be warming up, so readiness matters.",
          implementation: ["Define services by name, publish only the app ports you need, and use service names for private dependencies.", "Add a health check for a dependency where order matters. Make the app handle later disconnects and reconnects."],
          checks: ["Run compose config to validate the effective file, then inspect service state and logs.", "Confirm the app reaches its dependency without publishing the dependency’s port."],
          related: ["ports-network", "volumes", "orchestration"],
          terminal: [
            {
              command: "node scripts/print-compose.ts",
              purpose: "Print the example as JSON. Save the output as compose.json.",
            },
            {
              command: "docker compose -f compose.json config --quiet",
              purpose: "Validate the local definition before running it.",
            },
            {
              command: "docker compose -f compose.json up -d",
              purpose: "Start the services in a practice project after building stack-api:dev.",
            },
            {
              command: "docker compose -f compose.json ps",
              purpose: "Inspect the state of the stack.",
            },
          ],
          tools: ["docker-compose"],
          reading: {
            label: "Docker Compose start order and health checks",
            url: "https://docs.docker.com/compose/how-tos/startup-order/",
          },
          example: {
            file: "scripts/print-compose.ts",
            note: "Node.js 22.18+ TypeScript. JSON can be passed to Compose with -f. The example expects your own stack-api:dev image listening on port 3000 and using REDIS_URL.",
            code: `const stack = {
  services: {
    api: {
      image: "stack-api:dev",
      ports: ["127.0.0.1:3000:3000"],
      environment: { REDIS_URL: "redis://cache:6379" },
      depends_on: { cache: { condition: "service_healthy" } },
    },
    cache: {
      image: "redis:7-alpine",
      healthcheck: { test: ["CMD", "redis-cli", "ping"], interval: "3s", retries: 5 },
    },
  },
};

console.log(JSON.stringify(stack, null, 2));

export {};`,
          },
          demo: "containers-flow",
        },
        {
          slug: "registries",
          title: "Tag and distribute images deliberately",
          tags: ["docker", "containers", "deployment"],
          summary: "Tie an image release to a traceable version and know what a tag can change.",
          what: "A registry stores images. A tag is a readable name that can move. A digest identifies the precise image content.",
          why: "Pinning a deployed image to an exact digest helps a team reproduce and roll back a release. A commit tag makes it easier to relate the image to source.",
          implementation: ["Publish only to a registry and namespace you manage. Tag an image with an immutable release convention and capture the registry’s resolved digest.", "Use the digest or a controlled immutable tag in deployment manifests. Keep a retention policy that preserves rollback candidates."],
          checks: ["Check the build record connects the Git commit to the image digest.", "Deploy the same recorded artifact in two test environments and confirm they resolve to the intended image revision."],
          related: ["dockerfiles", "deployments-services", "rollouts"],
          terminal: [
            {
              command: "docker image tag stack-web:dev example.invalid/learning/stack-web:release-1",
              purpose: "Practise assigning a local registry-style tag. Replace example.invalid only when you own the real destination.",
            },
            {
              command: "docker image ls example.invalid/learning/stack-web",
              purpose: "Check the local tag before any push.",
            },
          ],
          tools: ["docker"],
          reading: {
            label: "Docker image tags",
            url: "https://docs.docker.com/reference/cli/docker/image/tag/",
          },
          example: {
            file: "scripts/release-tag.ts",
            note: "Node.js TypeScript. Run from a committed repository. The example prints a human-readable tag and takes no publishing action.",
            code: `import { execFileSync } from "node:child_process";

const commit = execFileSync("git", ["rev-parse", "--short=12", "HEAD"], {
  encoding: "utf8",
}).trim();

console.log("stack-web:git-" + commit);`,
          },
        },
      ],
    },
    {
      slug: "orchestrate-workloads",
      title: "Deploy and operate workloads",
      lessons: [
        {
          slug: "orchestration",
          title: "Know when you need orchestration",
          tags: ["orchestration", "docker", "kubernetes", "deployment"],
          summary: "Choose an operating model for one host or a continuously managed workload.",
          what: "An orchestrator compares the workloads you asked for with what is actually running. It can schedule replacements and route around unhealthy instances.",
          why: "A local stack may only need Compose. A managed runtime or Kubernetes can bring replicas, rollout controls, and scheduling when the service needs them.",
          implementation: ["List the needs of your deployment, such as multiple replicas, stable service addresses, autoscaling, or availability across hosts.", "Use a local Kubernetes cluster to practise when you need to learn its controls. Consider a simpler managed container runtime for a small production service."],
          checks: ["Name which failures your chosen platform is meant to handle.", "In a local lab, watch a controller reconcile a workload after a replica disappears."],
          related: ["compose", "deployments-services", "probes"],
          terminal: [
            {
              command: "kubectl config current-context",
              purpose: "Check which environment kubectl is pointed at.",
            },
            {
              command: "kind create cluster --name stack-lab",
              purpose: "Create the local practice cluster after installing kind and starting Docker.",
            },
            {
              command: "kubectl --context kind-stack-lab get deployments,pods,services",
              purpose: "Inspect the example resources in a pre-created local kind cluster.",
            },
          ],
          tools: ["docker-compose", "kind", "kubectl"],
          reading: {
            label: "Kubernetes overview",
            url: "https://kubernetes.io/docs/concepts/overview/",
          },
          example: {
            file: "scripts/orchestration-needs.ts",
            note: "TypeScript. Use this checklist with the team to identify capabilities you need from the hosting platform.",
            code: `export const needs = {
  replicas: 2,
  replaceUnhealthyInstances: true,
  rollingDeploys: true,
  persistentData: false,
};

export const questions = [
  "How are instances restarted when they fail?",
  "How does traffic reach only ready instances?",
  "How do we return to a known release?",
];`,
          },
          demo: "containers-flow",
        },
        {
          slug: "deployments-services",
          title: "Deploy Pods and expose them with a Service",
          tags: ["kubernetes", "orchestration", "deployment", "containers"],
          summary: "Connect a desired set of Pods to a stable internal address.",
          what: "A Pod groups one or more containers. A Deployment maintains the replica count and updates Pods. A Service selects matching Pods and offers a stable address.",
          why: "Pods come and go during scaling and releases. Callers can keep using a Service while its selected endpoints change.",
          implementation: ["Write a Deployment with matching pod-template labels and import the example image into a local cluster.", "Use the same labels in the Service selector. Check that the Service’s target port matches the container."],
          checks: ["Apply the manifest in your lab and check replicas become ready.", "Check that the Service has endpoints and can serve a request with port forwarding."],
          related: ["orchestration", "ports-network", "probes"],
          terminal: [
            {
              command: "kind load docker-image stack-web:dev --name stack-lab",
              purpose: "Load the image from the Dockerfile lesson into an existing local kind cluster.",
            },
            {
              command: "node scripts/print-k8s-web.ts | kubectl --context kind-stack-lab apply -f -",
              purpose: "Apply the Deployment and Service in the local cluster.",
            },
            {
              command: "kubectl --context kind-stack-lab port-forward service/stack-web 8080:80",
              purpose: "Forward the Service port to your local browser.",
            },
          ],
          tools: ["kind", "kubectl", "docker"],
          reading: {
            label: "Kubernetes Deployments",
            url: "https://kubernetes.io/docs/concepts/workloads/controllers/deployment/",
          },
          example: {
            file: "scripts/print-k8s-web.ts",
            note: "Node.js 22.18+ TypeScript. It prints a Kubernetes JSON List accepted by kubectl. Create the local cluster and load stack-web:dev before applying.",
            code: `const labels = { app: "stack-web" };

const deployment = {
  apiVersion: "apps/v1", kind: "Deployment", metadata: { name: "stack-web" },
  spec: {
    replicas: 2, selector: { matchLabels: labels },
    template: {
      metadata: { labels },
      spec: { containers: [{ name: "web", image: "stack-web:dev", ports: [{ containerPort: 8080 }] }] },
    },
  },
};

const service = {
  apiVersion: "v1", kind: "Service", metadata: { name: "stack-web" },
  spec: { selector: labels, ports: [{ port: 80, targetPort: 8080 }] },
};

console.log(JSON.stringify({ apiVersion: "v1", kind: "List", items: [deployment, service] }));

export {};`,
          },
          demo: "containers-flow",
        },
        {
          slug: "probes",
          title: "Use startup, readiness, and liveness probes",
          tags: ["kubernetes", "orchestration", "testing"],
          summary: "Give the orchestrator separate signals for starting, serving traffic, and recovering.",
          what: "Readiness means a workload can receive traffic now. Liveness checks whether a restart could recover a stuck process. Startup probes give slow-starting apps time before other probes begin.",
          why: "Traffic should reach ready Pods, and a dependency outage should not cause an unnecessary restart loop.",
          implementation: ["Use a fast readiness check for serving traffic and a cheap liveness check for process recovery where needed.", "Tune startup and failure thresholds to observed timings. Avoid putting every downstream service behind a liveness check."],
          checks: ["Simulate slow startup and verify the app has enough time to become ready.", "Try temporary unavailability in the lab. Check readiness changes and avoid unintended restarts."],
          related: ["deployments-services", "rollouts", "requests-limits"],
          terminal: [
            {
              command: "kubectl --context kind-stack-lab get pods -l app=stack-web",
              purpose: "Check readiness and restart counts.",
            },
            {
              command: "kubectl --context kind-stack-lab describe pods -l app=stack-web",
              purpose: "Inspect probe-related events.",
            },
          ],
          tools: ["kubectl"],
          reading: {
            label: "Kubernetes probes",
            url: "https://kubernetes.io/docs/concepts/workloads/pods/probes/",
          },
          example: {
            file: "src/server/health.ts",
            note: "Server TypeScript. Wire these handlers to the paths you configure for probes. Supply readiness from application state and keep the health endpoint inexpensive.",
            code: `export function readiness(acceptingTraffic: boolean) {
  return new Response(null, { status: acceptingTraffic ? 204 : 503 });
}

export function liveness() {
  return new Response(null, { status: 204 });
}`,
          },
          demo: "containers-flow",
        },
        {
          slug: "runtime-config",
          title: "Separate runtime configuration from secrets",
          tags: ["kubernetes", "orchestration", "security", "deployment"],
          summary: "Use explicit runtime references for settings and private values.",
          what: "A ConfigMap contains ordinary settings. A Secret is a Kubernetes resource intended for sensitive values and still needs permissions and storage protection.",
          why: "The same image can run in multiple environments. Keeping private values out of source, image layers, and rendered frontend assets limits accidental disclosure.",
          implementation: ["Keep non-sensitive configuration and private credentials separate. Use scoped resource access and your platform’s supported secret management.", "Reference only the keys a workload needs, and plan how a running workload picks up changes or needs a restart."],
          checks: ["Run the same image with different non-sensitive settings in two lab deployments.", "Confirm configuration is available at runtime and private values stay out of logs and build output."],
          related: ["dockerfiles", "deployments-services", "rollouts"],
          terminal: [
            {
              command: "kubectl --context kind-stack-lab get configmaps",
              purpose: "List ordinary configuration resources in the lab.",
            },
            {
              command: "kubectl --context kind-stack-lab describe deployment stack-web",
              purpose: "Inspect how the workload references environment values.",
            },
          ],
          tools: ["kubectl"],
          reading: {
            label: "Kubernetes Secrets",
            url: "https://kubernetes.io/docs/concepts/configuration/secret/",
          },
          example: {
            file: "scripts/print-runtime-env.ts",
            note: "TypeScript. Insert the printed env entries into a container manifest after creating the referenced resources. These references contain no credential values.",
            code: `const env = [
  { name: "PUBLIC_REGION", valueFrom: { configMapKeyRef: { name: "app-config", key: "region" } } },
  { name: "PROVIDER_TOKEN", valueFrom: { secretKeyRef: { name: "app-credentials", key: "token" } } },
];

console.log(JSON.stringify(env, null, 2));

export {};`,
          },
        },
        {
          slug: "requests-limits",
          title: "Set CPU and memory requests and limits",
          tags: ["kubernetes", "orchestration", "performance"],
          summary: "Describe what a workload needs to schedule and how much it may consume.",
          what: "A request describes resources the scheduler accounts for when placing a container. A limit constrains how much that container may use.",
          why: "Too-small memory limits can terminate containers. CPU limits can throttle them. Requests that greatly exceed real needs can waste available capacity.",
          implementation: ["Start with measurements from a representative workload and adjust requests and limits separately.", "Review performance, restarts, and scheduling before treating the numbers as production defaults."],
          checks: ["Check that Pods can be scheduled on lab nodes and run the expected work.", "Inspect usage and events for memory kills, excessive throttling, or a mismatch with the configured requests."],
          related: ["orchestration", "probes", "rollouts"],
          terminal: [
            {
              command: "kubectl --context kind-stack-lab describe pods -l app=stack-web",
              purpose: "Inspect requests, limits, and scheduling events.",
            },
            {
              command: "kubectl --context kind-stack-lab top pods",
              purpose: "See observed usage if a Metrics API is installed.",
            },
          ],
          tools: ["kubectl"],
          reading: {
            label: "Kubernetes resource management",
            url: "https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/",
          },
          example: {
            file: "scripts/print-resource-settings.ts",
            note: "TypeScript example values. Use representative workload measurements before applying production requests and limits.",
            code: `const resources = {
  requests: { cpu: "100m", memory: "64Mi" },
  limits: { cpu: "250m", memory: "128Mi" },
};

console.log(JSON.stringify(resources, null, 2));

export {};`,
          },
        },
        {
          slug: "rollouts",
          title: "Watch a rollout and practise a rollback",
          tags: ["kubernetes", "orchestration", "deployment", "observability"],
          summary: "Verify a release and gather evidence when new replicas do not become ready.",
          what: "A rollout replaces existing replicas with a new revision. A rollback asks the controller to return to an earlier recorded workload revision.",
          why: "A successful image build does not guarantee a successful rollout. Events, logs, and readiness can show where the release stalled.",
          implementation: ["Record the intended image and watch the rollout in a local lab or approved release environment.", "Inspect events, the failing container’s logs, and the previous revision. If you roll back, verify the previous application and data remain compatible."],
          checks: ["Confirm updated replicas become ready and a service smoke test passes.", "Practise a failed release and reversal in the lab. Verify the earlier revision and actual user-facing behaviour return."],
          related: ["deployments-services", "probes", "registries"],
          terminal: [
            {
              command: "kubectl --context kind-stack-lab rollout status deployment/stack-web --timeout=60s",
              purpose: "Wait for the local deployment, with a deadline.",
            },
            {
              command: "kubectl --context kind-stack-lab rollout history deployment/stack-web",
              purpose: "Inspect recorded revisions.",
            },
            {
              command: "kubectl --context kind-stack-lab rollout undo deployment/stack-web",
              purpose: "Practise returning to a known previous revision in the lab.",
            },
          ],
          tools: ["kubectl", "curl"],
          reading: {
            label: "Kubernetes rollout undo",
            url: "https://kubernetes.io/docs/reference/kubectl/generated/kubectl_rollout/kubectl_rollout_undo/",
          },
          example: {
            file: "scripts/check-rollout.ts",
            note: "Node.js TypeScript. Run against the pre-created local context. This waits for a rollout to finish and does not change the deployment.",
            code: `import { execFileSync } from "node:child_process";

execFileSync("kubectl", [
  "--context", "kind-stack-lab", "rollout", "status", "deployment/stack-web", "--timeout=60s",
], { stdio: "inherit" });`,
          },
          demo: "containers-flow",
        },
      ],
    },
  ],
};
