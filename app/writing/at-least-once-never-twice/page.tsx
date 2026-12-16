import "../../layers.css";
import "../../reading.css";
import type { Metadata } from "next";
import Link from "next/link";
import { articles, articlePath } from "@/data/articles";
import { synclane, pubUrl } from "@/data/open-source";
import { SITE } from "@/lib/constants";

const article = articles.find((a) => a.slug === "at-least-once-never-twice")!;
const path = articlePath(article.slug);

export const metadata: Metadata = {
  title: `${article.title} · ${SITE.name}`,
  description: article.dek,
  alternates: { canonical: path },
  openGraph: {
    title: article.title,
    description: article.dek,
    url: path,
    type: "article",
    publishedTime: article.date,
    authors: [SITE.name],
    tags: article.tags,
  },
  twitter: { card: "summary_large_image", title: article.title, description: article.dek },
};

const articleLd = {
  "@context": "https://schema.org",
  "@type": "TechArticle",
  headline: article.title,
  description: article.dek,
  datePublished: article.date,
  url: `${SITE.url}${path}`,
  author: { "@type": "Person", name: SITE.name, url: SITE.url },
  about: { "@type": "SoftwareSourceCode", name: synclane.name, codeRepository: synclane.repo },
  keywords: article.tags.join(", "),
};

function Code({ file, children }: { file: string; children: string }) {
  return (
    <figure className="plate code">
      <figcaption>{file}</figcaption>
      <pre tabIndex={0} aria-label={file}><code>{children}</code></pre>
    </figure>
  );
}

const OUTCOMES = [
  ["2xx", "acknowledged", "Done. The server ID and version are applied to the local row."],
  ["5xx, 408, 429, timeout, no network", "retryScheduled", "Tried again later with the same key."],
  ["401", "pending", "The account pauses until authentication resumes. Nothing is thrown away."],
  ["409, 412", "conflict", "Stored durably and handed to the entity's conflict resolver."],
  ["400, 403, 422, other 4xx", "rejected", "Needs the app's attention. Never retried on its own."],
];

export default function ArticlePage() {
  const published = new Date(article.date).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="layers">
      <div className="read-so-far" aria-hidden="true" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }} />

      <header className="reading-bar">
        <Link href="/">{SITE.name}</Link>
        <Link href="/#engineering">Back to the portfolio</Link>
      </header>

      <main>
        <div className="reading-top">
          <h1>At least once, never twice</h1>
          <p className="lead">{article.dek}</p>
          <p className="by"><time dateTime={article.date}>{published}</time>, {article.readingTime}</p>
        </div>

        <article className="light reading-page">
          <div className="prose">
            <p>
              A customer in Addis Ababa taps <em>Place order</em>. The request leaves the phone, the network
              drops, and no response ever comes back. Did the server create the order?
            </p>
            <p>
              The app can&apos;t know. Maybe the request never arrived. Maybe it arrived, the order was created,
              and only the response was lost. From the phone, those two failures look exactly the same.
            </p>
            <p>
              That leaves two bad choices. Don&apos;t retry, and you lose orders every time the network blinks.
              Retry blindly, and sometimes you create the order twice, or charge the customer twice. I ran into this
              in every commerce, delivery and payments app I&apos;ve shipped, so I built{" "}
              <a href={synclane.repo}>
                SyncLane
              </a>{" "}
              to solve it once, properly. This is how it works.
            </p>

            <h2>Exactly once is not on the menu</h2>
            <p>
              Over an unreliable network, no protocol can promise that a message is delivered exactly once. What you
              can build is two weaker guarantees that add up to the behaviour you actually want:
            </p>
            <ul>
              <li>
                <strong>At-least-once delivery.</strong> The client keeps trying until
                it gets a definite answer.
              </li>
              <li>
                <strong>Idempotent processing.</strong> The server recognises a repeat
                and doesn&apos;t apply it a second time.
              </li>
            </ul>
            <p>
              Together they give you the <em>effect</em> of exactly once. SyncLane owns the first half completely,
              and hands your backend everything it needs for the second.
            </p>

            <h2>Make the write durable first</h2>
            <p>
              An operation that only lives in memory dies with the app. So the first rule is that a change and the
              intent to sync it reach the disk together. The Drift adapter keeps SyncLane&apos;s tables in the same
              SQLite database as your app data, so both go into one transaction:
            </p>
            <Code file="create_order.dart">{`await db.transaction(() async {
  await db.into(db.orders).insert(order);
  await queue.enqueue(
    SyncMutation.create(
      entity: 'orders',
      id: order.id,
      data: order.toJson(),
    ),
    accountId: accountId,
  );
});`}</Code>
            <p>
              Either both rows commit or neither does. This is the transactional outbox pattern, moved onto the
              phone. A crash between &quot;saved locally&quot; and &quot;queued for sync&quot; simply can&apos;t
              happen, because there is no in-between.
            </p>

            <h2>Give every operation an identity at birth</h2>
            <p>
              When an operation is created it gets an ID and an idempotency key, and both are fixed for life. The key
              goes out as the <code>Idempotency-Key</code> header on every attempt: the first try, every retry, and every
              attempt after a crash.
            </p>
            <p>
              One detail matters more than it looks. Apps customise requests through a request builder, but the
              engine always overwrites the account, idempotency key and operation ID with the operation&apos;s own
              values, whatever the builder returns. A bug in app code can&apos;t make a retry look like a brand-new
              request.
            </p>

            <h2>Claim it before you send it</h2>
            <p>
              A phone runs code in more than one place: the main isolate, background tasks, a sync triggered by
              connectivity coming back. Two of them must never send the same operation at once, each thinking
              it&apos;s first.
            </p>
            <p>
              So a worker takes a <strong>lease</strong> before sending: an owner and an
              expiry, stored on the operation row itself. Claiming is a single atomic <code>UPDATE</code>, with no separate
              locks table. Every operation also carries a <code>revision</code> that goes up on each write, and every write
              is conditional on it:
            </p>
            <Code file="synclane_drift (simplified)">{`UPDATE synclane_operations
SET    status = ?, revision = revision + 1, ...
WHERE  id = ? AND revision = ?`}</Code>
            <p>
              That one condition handles the nastiest case. Worker A sends a request and its lease expires while it
              waits. Recovery hands the operation back to the queue. When A&apos;s late response finally arrives, its
              write fails the revision check and is dropped. The operation goes out again with the same key, and the
              server deduplicates it.
            </p>
            <p>
              The same mechanism covers crashes. At startup and at the beginning of every sync, expired leases are
              recovered. Only expired ones, because a lease that is still valid may belong to a live background
              worker. A recovered operation keeps its ID, its idempotency key and its attempt count.
            </p>

            <h2>Read the answer carefully</h2>
            <p>
              The transport returns a response for every HTTP status, and only throws when there is no status at all.
              Deciding what a status means is the engine&apos;s job:
            </p>
            <div className="outcomes" tabIndex={0} role="region" aria-label="What each response means">
              <table>
                <thead>
                  <tr>{["Response", "Next state", "What happens"].map((h) => <th key={h} scope="col">{h}</th>)}</tr>
                </thead>
                <tbody>
                  {OUTCOMES.map(([res, state, note]) => (
                    <tr key={state}><td>{res}</td><td><code>{state}</code></td><td>{note}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              Notice the 401 row. An expired token isn&apos;t the operation&apos;s fault, so the operation isn&apos;t
              punished for it. The account pauses, and everything resumes once the user is signed back in.
            </p>

            <h2>Back off politely</h2>
            <p>
              Retries use exponential back-off, <code>min(maxDelay, baseDelay · 2^(n−1))</code>, shortened by a random
              jitter of up to 50% so that a thousand phones regaining signal at the same moment don&apos;t stampede
              the API. A <code>Retry-After</code> header from the server takes precedence. The default number of attempts
              is unlimited, because an offline-first device can legitimately be offline for days.
            </p>
            <p>
              Each operation is attempted at most once per sync run, so a run always finishes, even with zero-delay
              retries.
            </p>

            <h2>The server&apos;s half of the deal</h2>
            <p>
              At-least-once means the server will sometimes see the same request twice. The fix is small: remember
              the keys you&apos;ve processed, in the same transaction as the business effect. Here is one way to do
              it with Node.js and PostgreSQL:
            </p>
            <Code file="server/orders.ts (illustrative)">{`app.post("/orders", async (req, res) => {
  const key = req.get("Idempotency-Key");

  const result = await db.tx(async (t) => {
    // Claim the key. A concurrent duplicate blocks here until we commit.
    const claimed = await t.oneOrNone(
      \`INSERT INTO idempotency_keys (key) VALUES ($1)
       ON CONFLICT (key) DO NOTHING RETURNING key\`,
      [key],
    );

    // Seen before: replay the original answer instead of acting again.
    if (!claimed) {
      return t.one("SELECT status, body FROM idempotency_keys WHERE key = $1", [key]);
    }

    const order = await t.one("INSERT INTO orders (...) VALUES (...) RETURNING *", [/* ... */]);
    await t.none(
      "UPDATE idempotency_keys SET status = 201, body = $2 WHERE key = $1",
      [key, order],
    );
    return { status: 201, body: order };
  });

  res.status(result.status).json(result.body);
});`}</Code>
            <p>
              Because the key and the order commit together, a crash halfway through leaves neither behind, and the
              retry starts clean. Replaying the stored response matters too: the app still receives the server ID it
              needs to re-key its local row.
            </p>
            <p className="contract">
              SyncLane will deliver every
              operation at least once with a stable key; your backend must deduplicate on that key.
            </p>

            <h2>Order matters too</h2>
            <p>
              Duplicates aren&apos;t the only thing retries can break. Send an update before the create it follows,
              and the server rejects it. SyncLane chains operations on the same entity, and an operation also waits
              for the create of every entity its references point to, so an order is never sent with a customer ID
              the server has never seen. IDs created offline are rewritten to the server&apos;s IDs once the create is
              acknowledged, both in request paths and in reference fields.
            </p>

            <h2>How I know it works</h2>
            <p>Claims about reliability are cheap. SyncLane ships with 320 automated tests, including:</p>
            <ul>
              <li>a state-machine test that pins every allowed and forbidden transition, all 8×8 of them;</li>
              <li>
                a storage contract suite that every storage adapter must pass, so the Drift and in-memory storages
                behave identically;
              </li>
              <li>
                end-to-end tests against a real HTTP backend, with app restarts, lost responses, crashes and
                conflicts.
              </li>
            </ul>

            <h2>Try it</h2>
            <Code file="pubspec.yaml">{`dependencies:
  synclane: ^1.1.0
  synclane_drift: ^1.1.0
  synclane_dio: ^1.0.0`}</Code>
            <p>
              SyncLane is MIT licensed and split into six packages, so you only take what you need. If you build
              for users whose network can&apos;t be trusted, I&apos;d love to hear how it goes. Issues and pull
              requests are welcome.
            </p>

            <div className="actions">
              <a href={synclane.pub} target="_blank" rel="noopener noreferrer" className="button button-solid">SyncLane on pub.dev</a>
              <a href={synclane.repo} target="_blank" rel="noopener noreferrer" className="button">Source code</a>
              <a href={synclane.docs} target="_blank" rel="noopener noreferrer" className="button">Architecture docs</a>
            </div>

            <h2>The packages</h2>
            <ul className="packages">
              {synclane.packages.map((p) => (
                <li key={p.name}>
                  <a href={pubUrl(p.name)} target="_blank" rel="noopener noreferrer">{p.name} {p.version}</a>
                </li>
              ))}
            </ul>
          </div>
        </article>
      </main>

      <footer className="reading-end">
        <h2>Written by {SITE.name}</h2>
        <p className="lead">
          {SITE.title} in {SITE.location}, and author of SyncLane. Open to senior roles, remote or with relocation.
        </p>
        <p className="actions">
          <a href={`mailto:${SITE.email}`} className="button button-solid">Email me</a>
          <Link href="/" className="button">See my work</Link>
        </p>
      </footer>
    </div>
  );
}
