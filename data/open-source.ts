export interface OssPackage {
  name: string;
  version: string;
  purpose: string;
}

export interface OssMetric {
  value: string;
  label: string;
}

export interface OssLibrary {
  id: string;
  name: string;
  version: string;
  status: string;
  tagline: string;
  description: string;
  repo: string;
  pub: string;
  docs: string;
  license: string;
  metrics: OssMetric[];
  highlights: { title: string; body: string }[];
  packages: OssPackage[];
  /** Lifecycle every operation walks through, shown as a live strip. */
  lifecycle: string[];
}

const REPO = "https://github.com/AbdulsemedM/synclane";

export const synclane: OssLibrary = {
  id: "synclane",
  name: "SyncLane",
  version: "1.1.0",
  status: "Stable",
  tagline: "Offline-first synchronization for Flutter. Keep your database. Keep your backend. Sync reliably.",
  description:
    "A modular sync engine I designed and published on pub.dev. Local writes become durable operations that reach an existing REST backend with leases, retries, dependency ordering and explicit conflict handling. Teams keep their database, HTTP client and state management.",
  repo: REPO,
  pub: "https://pub.dev/packages/synclane",
  docs: `${REPO}/tree/main/docs/architecture`,
  license: "MIT",
  metrics: [
    { value: "160/160", label: "pub points" },
    { value: "320", label: "automated tests" },
    { value: "6", label: "published packages" },
    { value: "MIT", label: "licence" },
  ],
  highlights: [
    {
      title: "Transactional outbox",
      body: "The app row and its sync operation commit in one SQLite transaction, so a crash can never lose one without the other.",
    },
    {
      title: "Leases, retries, back-off",
      body: "Atomic leases, retry with jitter, Retry-After support and crash recovery for operations stuck mid-flight.",
    },
    {
      title: "Ordering and temporary IDs",
      body: "Operations wait for the entities they reference, and offline IDs are rewritten once the server assigns real ones.",
    },
    {
      title: "Conflicts and pull",
      body: "Idempotency keys, version-based conflict resolvers, cursor-based pull, checkpoints and tombstones.",
    },
  ],
  packages: [
    { name: "synclane", version: "1.1.0", purpose: "Pure Dart core: operations, state machine, queue, contracts" },
    { name: "synclane_drift", version: "1.1.0", purpose: "Drift (SQLite) storage and transactional outbox" },
    { name: "synclane_dio", version: "1.0.0", purpose: "Dio REST transport, idempotency headers, token refresh" },
    { name: "synclane_flutter", version: "1.0.0", purpose: "Lifecycle and connectivity triggers, listenable status" },
    { name: "synclane_inspector", version: "1.0.1", purpose: "Developer diagnostics UI with redacted exports" },
    { name: "synclane_test", version: "1.1.0", purpose: "In-memory storage, fake clock, storage contract suite" },
  ],
  lifecycle: ["pending", "leased", "sending", "acknowledged"],
};

export const pubUrl = (name: string) => `https://pub.dev/packages/${name}`;
