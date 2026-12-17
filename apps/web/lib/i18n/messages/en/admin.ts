// Admin health messages. The page shows only what it reads; anything else is "Not measured".
export const admin = {
  pageTitle: "System health",
  eyebrow: "Administration",
  title: "System health",
  body: "Safe operational metadata for local services, queues, providers, storage and usage. Secrets never appear here.",
  notMeasured: "Not measured",
  // "Queue depth: Not measured"
  detail: (label: string, value: string) => `${label}: ${value}`,
  db: {
    label: "PostgreSQL",
    healthy: "Healthy",
    unavailable: "Unavailable",
    fixture: "Fixture mode",
    // Why, under the value: the health check's own wording, picked by the same state. Copied
    // from safeMessage in packages/db/src/index.ts: keep the two in step.
    notes: {
      healthy: "PostgreSQL healthy",
      unavailable: "PostgreSQL configured but unavailable",
      fixture: "PostgreSQL is not configured; local fixture store is active.",
    },
  },
  queue: {
    label: "Generation queue",
    configured: "Configured",
    local: "Local direct",
    depth: "Queue depth",
  },
  storage: {
    label: "Private storage",
    configured: "Configured",
    fixture: "Fixture mode",
    size: "Stored size",
  },
  external: {
    label: "External providers",
    value: "Disabled",
    none: "No provider credentials are configured.",
    unused:
      "Provider credentials are set, but this build has no external adapter.",
  },
  providers: {
    title: "Local mock adapters",
    body: "Capability discovery for the deterministic adapters of the offline demo.",
    ready: "Ready · mock",
    kinds: {
      text: "Text",
      image: "Image",
      video: "Video",
      speech: "Speech",
    },
  },
  usage: {
    title: "Local sample data",
    projects: "Demo projects",
    shots: (project: string) => `Shots in ${project}`,
    jobs: (project: string) => `Mock jobs in ${project}`,
    failedJobs: (project: string) => `Failed mock jobs in ${project}`,
    exports: "Export records",
    cost: "External provider cost",
    note: "Counted from the sample data of the offline demo. These are not customer or commercial usage figures.",
  },
};
