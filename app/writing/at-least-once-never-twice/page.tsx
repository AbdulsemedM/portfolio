import { ScrollProgress } from "@/components/ui/ScrollProgress";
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

/* ---------- prose building blocks ---------- */

function H2({ n, children }: { n: string; children: React.ReactNode }) {
  return (
    <h2 className="mb-5 mt-16 flex items-baseline gap-4 font-serif text-3xl leading-tight text-foreground md:text-4xl">
      <span className="font-mono text-sm text-accent">{n}</span>
      <span>{children}</span>
    </h2>
  );
}

function P({ children }: { children: React.ReactNode }) {
  return <p className="mb-5 text-pretty text-[17px] leading-[1.75] text-foreground/80">{children}</p>;
}

function C({ children }: { children: React.ReactNode }) {
  return (
    <code className="rounded bg-elevated px-1.5 py-0.5 font-mono text-[0.86em] text-accent-soft">{children}</code>
  );
}

function Code({ file, children }: { file: string; children: string }) {
  return (
    <figure className="my-8 overflow-hidden rounded-md bg-[#0f0d0c] ring-1 ring-white/10">
      <figcaption className="flex items-center gap-1.5 border-b border-white/5 px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-accent" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="ml-3 font-mono text-[11px] text-muted">{file}</span>
      </figcaption>
      <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-[1.75] text-foreground/85">
        <code>{children}</code>
      </pre>
    </figure>
  );
}

function List({ children }: { children: React.ReactNode }) {
  return (
    <ul className="mb-6 space-y-3 text-[17px] leading-[1.7] text-foreground/80 [&>li]:relative [&>li]:pl-6 [&>li]:before:absolute [&>li]:before:left-0 [&>li]:before:top-[0.75em] [&>li]:before:h-1.5 [&>li]:before:w-1.5 [&>li]:before:rounded-full [&>li]:before:bg-accent [&>li]:before:content-['']">
      {children}
    </ul>
  );
}

function Callout({ children }: { children: React.ReactNode }) {
  return (
    <aside className="my-8 border-l-2 border-accent bg-accent/[0.06] px-6 py-5 text-[17px] leading-relaxed text-foreground/90">
      {children}
    </aside>
  );
}

const OUTCOMES = [
  ["2xx", "acknowledged", "Done. The server ID and version are applied to the local row."],
  ["5xx, 408, 429, timeout, no network", "retryScheduled", "Tried again later with the same key."],
  ["401", "pending", "The account pauses until authentication resumes. Nothing is thrown away."],
  ["409, 412", "conflict", "Stored durably and handed to the entity's conflict resolver."],
  ["400, 403, 422, other 4xx", "rejected", "Needs the app's attention. Never retried on its own."],
];

/* ---------- page ---------- */

export default function ArticlePage() {
  const published = new Date(article.date).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <>
      <ScrollProgress />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }} />

      <header className="border-b border-line">
        <div className="container-page flex h-16 items-center justify-between md:h-20">
          <Link href="/" className="flex items-baseline gap-1.5 font-serif text-2xl leading-none tracking-tight">
            {SITE.firstName}
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          </Link>
          <Link href="/#open-source" className="link-underline text-sm text-muted transition-colors hover:text-accent">
            ← Back to the portfolio
          </Link>
        </div>
      </header>

      <main className="container-page pb-28 pt-16 md:pt-24">
        <article className="mx-auto max-w-[44rem]">
          <p className="label flex items-center gap-3 text-accent">
            <span className="h-px w-8 bg-accent" />
            Writing · SyncLane
          </p>
          <h1 className="mt-6 text-balance font-serif text-5xl leading-[0.95] tracking-tight text-foreground md:text-7xl">
            At least once, <span className="italic text-gradient-accent">never twice.</span>
          </h1>
          <p className="mt-6 text-pretty text-xl leading-relaxed text-muted">{article.dek}</p>
          <p className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1 border-y border-line py-4 font-mono text-xs text-muted">
            <span className="text-foreground">{SITE.name}</span>
            <span className="text-accent/60">/</span>
            <time dateTime={article.date}>{published}</time>
            <span className="text-accent/60">/</span>
            <span>{article.readingTime}</span>
          </p>

          <div className="mt-12">
            <P>
              A customer in Addis Ababa taps <em>Place order</em>. The request leaves the phone, the network
              drops, and no response ever comes back. Did the server create the order?
            </P>
            <P>
              The app can&apos;t know. Maybe the request never arrived. Maybe it arrived, the order was created,
              and only the response was lost. From the phone, those two failures look exactly the same.
            </P>
            <P>
              That leaves two bad choices. Don&apos;t retry, and you lose orders every time the network blinks.
              Retry blindly, and sometimes you create the order twice, or charge the customer twice. I ran into this
              in every commerce, delivery and payments app I&apos;ve shipped, so I built{" "}
              <a href={synclane.repo} className="text-foreground underline decoration-accent/60 underline-offset-4 hover:text-accent">
                SyncLane
              </a>{" "}
              to solve it once, properly. This is how it works.
            </P>

            <H2 n="00">Exactly once is not on the menu</H2>
            <P>
              Over an unreliable network, no protocol can promise that a message is delivered exactly once. What you
              can build is two weaker guarantees that add up to the behaviour you actually want:
            </P>
            <List>
              <li>
                <strong className="text-foreground">At-least-once delivery.</strong> The client keeps trying until
                it gets a definite answer.
              </li>
              <li>
                <strong className="text-foreground">Idempotent processing.</strong> The server recognises a repeat
                and doesn&apos;t apply it a second time.
              </li>
            </List>
            <P>
              Together they give you the <em>effect</em> of exactly once. SyncLane owns the first half completely,
              and hands your backend everything it needs for the second.
            </P>

            <H2 n="01">Make the write durable first</H2>
            <P>
              An operation that only lives in memory dies with the app. So the first rule is that a change and the
              intent to sync it reach the disk together. The Drift adapter keeps SyncLane&apos;s tables in the same
              SQLite database as your app data, so both go into one transaction:
            </P>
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
            <P>
              Either both rows commit or neither does. This is the transactional outbox pattern, moved onto the
              phone. A crash between &quot;saved locally&quot; and &quot;queued for sync&quot; simply can&apos;t
              happen, because there is no in-between.
            </P>

            <H2 n="02">Give every operation an identity at birth</H2>
            <P>
              When an operation is created it gets an ID and an idempotency key, and both are fixed for life. The key
              goes out as the <C>Idempotency-Key</C> header on every attempt: the first try, every retry, and every
              attempt after a crash.
            </P>
            <P>
              One detail matters more than it looks. Apps customise requests through a request builder, but the
              engine always overwrites the account, idempotency key and operation ID with the operation&apos;s own
              values, whatever the builder returns. A bug in app code can&apos;t make a retry look like a brand-new
              request.
            </P>

            <H2 n="03">Claim it before you send it</H2>
            <P>
              A phone runs code in more than one place: the main isolate, background tasks, a sync triggered by
              connectivity coming back. Two of them must never send the same operation at once, each thinking
              it&apos;s first.
            </P>
            <P>
              So a worker takes a <strong className="text-foreground">lease</strong> before sending: an owner and an
              expiry, stored on the operation row itself. Claiming is a single atomic <C>UPDATE</C>, with no separate
              locks table. Every operation also carries a <C>revision</C> that goes up on each write, and every write
              is conditional on it:
            </P>
            <Code file="synclane_drift (simplified)">{`UPDATE synclane_operations
SET    status = ?, revision = revision + 1, ...
WHERE  id = ? AND revision = ?`}</Code>
            <P>
              That one condition handles the nastiest case. Worker A sends a request and its lease expires while it
              waits. Recovery hands the operation back to the queue. When A&apos;s late response finally arrives, its
              write fails the revision check and is dropped. The operation goes out again with the same key, and the
              server deduplicates it.
            </P>
            <P>
              The same mechanism covers crashes. At startup and at the beginning of every sync, expired leases are
              recovered. Only expired ones, because a lease that is still valid may belong to a live background
              worker. A recovered operation keeps its ID, its idempotency key and its attempt count.
            </P>

            <H2 n="04">Read the answer carefully</H2>
            <P>
              The transport returns a response for every HTTP status, and only throws when there is no status at all.
              Deciding what a status means is the engine&apos;s job:
            </P>
            <div className="my-8 overflow-x-auto rounded-md border border-line">
              <table className="w-full min-w-[34rem] text-left text-[15px]">
                <thead className="bg-surface">
                  <tr>
                    {["Response", "Next state", "What happens"].map((h) => (
                      <th key={h} className="label px-4 py-3 font-normal">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {OUTCOMES.map(([res, state, note]) => (
                    <tr key={state} className="border-t border-line align-top">
                      <td className="px-4 py-3 font-mono text-[13px] text-foreground">{res}</td>
                      <td className="px-4 py-3 font-mono text-[13px] text-accent-soft">{state}</td>
                      <td className="px-4 py-3 text-muted">{note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <P>
              Notice the 401 row. An expired token isn&apos;t the operation&apos;s fault, so the operation isn&apos;t
              punished for it. The account pauses, and everything resumes once the user is signed back in.
            </P>

            <H2 n="05">Back off politely</H2>
            <P>
              Retries use exponential back-off, <C>min(maxDelay, baseDelay · 2^(n−1))</C>, shortened by a random
              jitter of up to 50% so that a thousand phones regaining signal at the same moment don&apos;t stampede
              the API. A <C>Retry-After</C> header from the server takes precedence. The default number of attempts
              is unlimited, because an offline-first device can legitimately be offline for days.
            </P>
            <P>
              Each operation is attempted at most once per sync run, so a run always finishes, even with zero-delay
              retries.
            </P>

            <H2 n="06">The server&apos;s half of the deal</H2>
            <P>
              At-least-once means the server will sometimes see the same request twice. The fix is small: remember
              the keys you&apos;ve processed, in the same transaction as the business effect. Here is one way to do
              it with Node.js and PostgreSQL:
            </P>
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
            <P>
              Because the key and the order commit together, a crash halfway through leaves neither behind, and the
              retry starts clean. Replaying the stored response matters too: the app still receives the server ID it
              needs to re-key its local row.
            </P>
            <Callout>
              <strong className="text-foreground">The contract in one sentence:</strong> SyncLane will deliver every
              operation at least once with a stable key; your backend must deduplicate on that key.
            </Callout>

            <H2 n="07">Order matters too</H2>
            <P>
              Duplicates aren&apos;t the only thing retries can break. Send an update before the create it follows,
              and the server rejects it. SyncLane chains operations on the same entity, and an operation also waits
              for the create of every entity its references point to, so an order is never sent with a customer ID
              the server has never seen. IDs created offline are rewritten to the server&apos;s IDs once the create is
              acknowledged, both in request paths and in reference fields.
            </P>

            <H2 n="08">How I know it works</H2>
            <P>Claims about reliability are cheap. SyncLane ships with 320 automated tests, including:</P>
            <List>
              <li>a state-machine test that pins every allowed and forbidden transition, all 8×8 of them;</li>
              <li>
                a storage contract suite that every storage adapter must pass, so the Drift and in-memory storages
                behave identically;
              </li>
              <li>
                end-to-end tests against a real HTTP backend, with app restarts, lost responses, crashes and
                conflicts.
              </li>
            </List>

            <H2 n="09">Try it</H2>
            <Code file="pubspec.yaml">{`dependencies:
  synclane: ^1.1.0
  synclane_drift: ^1.1.0
  synclane_dio: ^1.0.0`}</Code>
            <P>
              SyncLane is MIT licensed and split into six packages, so you only take what you need. If you build
              for users whose network can&apos;t be trusted, I&apos;d love to hear how it goes. Issues and pull
              requests are welcome.
            </P>

            <div className="mt-10 flex flex-wrap gap-3">
              <a href={synclane.pub} target="_blank" rel="noopener noreferrer" className="btn-solid">
                SyncLane on pub.dev ↗
              </a>
              <a href={synclane.repo} target="_blank" rel="noopener noreferrer" className="btn-outline">
                Source on GitHub
              </a>
              <a href={synclane.docs} target="_blank" rel="noopener noreferrer" className="btn-outline">
                Architecture docs
              </a>
            </div>

            <ul className="mt-10 flex flex-wrap gap-x-5 gap-y-2 font-mono text-xs text-muted">
              {synclane.packages.map((p) => (
                <li key={p.name}>
                  <a href={pubUrl(p.name)} target="_blank" rel="noopener noreferrer" className="hover:text-accent">
                    {p.name} {p.version}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <footer className="mt-20 border-t border-line pt-8">
            <p className="label">Written by</p>
            <p className="mt-3 font-serif text-3xl">
              {SITE.name}
              <span className="text-accent">.</span>
            </p>
            <p className="mt-2 max-w-lg text-muted">
              {SITE.title} in {SITE.location}, and author of SyncLane. Open to senior roles, remote or with
              relocation.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/" className="btn-outline">
                See my work
              </Link>
              <a href={`mailto:${SITE.email}`} className="btn-solid">
                Get in touch
              </a>
            </div>
          </footer>
        </article>
      </main>
    </>
  );
}
