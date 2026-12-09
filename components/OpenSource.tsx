"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { synclane, pubUrl } from "@/data/open-source";
import { articles, articlePath } from "@/data/articles";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { EASE_OUT_EXPO, FadeIn } from "@/components/ui/FadeIn";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { Magnetic } from "@/components/ui/Magnetic";
import { SECTION_IDS } from "@/lib/constants";
import { cn } from "@/lib/cn";

const lib = synclane;
const writeUp = articles[0];

const CODE = `// The order row and its sync operation commit atomically.
await db.transaction(() async {
  await db.into(db.orders).insert(order);
  await queue.enqueue(
    SyncMutation.create(
      entity: 'orders',
      id: order.id,
      data: order.toJson(),
    ),
    accountId: accountId,
  );
});

await engine.syncNow(); // push with leases and retries, then pull`;

const KEYWORDS = new Set(["await", "async", "final", "const", "return"]);

/** Just enough Dart highlighting for one snippet: comments, strings, keywords, types. */
function highlight(line: string) {
  const parts: { text: string; cls?: string }[] = [];
  const re = /(\/\/.*$)|('[^']*')|\b([A-Za-z_]\w*)\b/g;
  let last = 0;
  for (let m = re.exec(line); m; m = re.exec(line)) {
    if (m.index > last) parts.push({ text: line.slice(last, m.index), cls: "text-muted" });
    if (m[1]) parts.push({ text: m[1], cls: "italic text-subtle" });
    else if (m[2]) parts.push({ text: m[2], cls: "text-[#e2b48e]" });
    else if (KEYWORDS.has(m[3])) parts.push({ text: m[3], cls: "text-accent-soft" });
    else if (/^[A-Z]/.test(m[3])) parts.push({ text: m[3], cls: "text-foreground" });
    else if (line[m.index + m[3].length] === "(") parts.push({ text: m[3], cls: "text-[#f2d3be]" });
    else parts.push({ text: m[3], cls: "text-foreground/75" });
    last = m.index + m[0].length;
  }
  if (last < line.length) parts.push({ text: line.slice(last), cls: "text-muted" });
  return parts;
}

function CodeWindow() {
  const lines = CODE.split("\n");
  return (
    <div className="overflow-hidden rounded-md bg-[#0f0d0c] shadow-[0_30px_80px_-24px_rgba(0,0,0,0.9)] ring-1 ring-white/10">
      <div className="flex items-center gap-1.5 border-b border-white/5 px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-accent" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="ml-3 font-mono text-[11px] text-muted">lib/orders/create_order.dart</span>
      </div>
      <pre
        className="overflow-x-auto p-5 font-mono text-[12.5px] leading-[1.75] [scrollbar-width:thin] md:text-[13px]"
        aria-label="Example: writing a row and its sync operation in one transaction"
      >
        <code>
          {lines.map((line, i) => (
            <Fragment key={i}>
              <span className="mr-5 inline-block w-4 select-none text-right text-subtle/70">{i + 1}</span>
              {highlight(line).map((p, k) => (
                <span key={k} className={p.cls}>
                  {p.text}
                </span>
              ))}
              {"\n"}
            </Fragment>
          ))}
        </code>
      </pre>
    </div>
  );
}

const STEPS: { state: number; note: string; warn?: boolean }[] = [
  { state: 0, note: "enqueued in the same transaction as the row" },
  { state: 1, note: "lease claimed atomically · attempt 1" },
  { state: 2, note: "POST /orders · Idempotency-Key: 7f3c9a…" },
  { state: 0, note: "connection lost · retry in 2.4s with jitter", warn: true },
  { state: 1, note: "lease claimed · attempt 2" },
  { state: 2, note: "POST /orders · same idempotency key, no duplicates" },
  { state: 3, note: "201 Created · server id applied, row re-keyed" },
];

/** A live trace of one operation moving through the engine, including a failed attempt. */
function LifecycleTrace() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-20% 0px" });
  const reduce = useReducedMotion();
  const [step, setStep] = useState(STEPS.length - 1);

  useEffect(() => {
    if (!inView || reduce) return;
    setStep(0);
    const id = setInterval(() => setStep((s) => (s + 1) % (STEPS.length + 1)), 1500);
    return () => clearInterval(id);
  }, [inView, reduce]);

  const current = STEPS[Math.min(step, STEPS.length - 1)];

  return (
    <div ref={ref} className="rounded-md border border-line bg-background/60 p-5">
      <div className="flex items-center justify-between gap-4">
        <p className="label">Operation trace</p>
        <p className="font-mono text-[11px] text-subtle">orders.create · op_c1</p>
      </div>

      <ol className="mt-5 grid grid-cols-4 gap-2" aria-label="Operation lifecycle">
        {lib.lifecycle.map((state, i) => {
          const active = current.state === i;
          const done = current.state > i;
          return (
            <li key={state} className="relative">
              <div
                className={cn(
                  "h-1 rounded-full transition-colors duration-500",
                  active ? (current.warn ? "bg-[#e2b48e]" : "bg-accent") : done ? "bg-accent/50" : "bg-line-strong"
                )}
              />
              <p
                className={cn(
                  "mt-2.5 truncate font-mono text-[9.5px] uppercase tracking-[0.04em] transition-colors duration-500 sm:text-[11px] sm:tracking-[0.12em]",
                  active ? "text-foreground" : done ? "text-accent-soft/80" : "text-subtle"
                )}
              >
                {state}
              </p>
              {active && (
                <motion.span
                  layoutId="trace-dot"
                  className={cn(
                    "absolute -top-[3px] left-0 h-2.5 w-2.5 rounded-full",
                    current.warn
                      ? "bg-[#e2b48e] shadow-[0_0_14px_rgba(226,180,142,0.9)]"
                      : "bg-accent shadow-[0_0_14px_rgba(180,83,42,1)]"
                  )}
                  transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
                />
              )}
            </li>
          );
        })}
      </ol>

      <div className="mt-4 h-5 overflow-hidden font-mono text-[12px]" aria-live="off">
        <motion.p
            key={step}
            initial={{ y: 12, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
            className={cn("truncate", current.warn ? "text-[#e2b48e]" : current.state === 3 ? "text-accent-soft" : "text-muted")}
          >
            <span className="text-subtle">{">"} </span>
            {current.note}
          </motion.p>
      </div>
    </div>
  );
}

function Monogram({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "relative grid shrink-0 place-items-center overflow-hidden rounded-[24%] bg-gradient-to-br from-accent via-[#943f1b] to-[#3a1a0c] ring-1 ring-white/10",
        className
      )}
      aria-hidden="true"
    >
      <svg viewBox="0 0 48 48" className="h-[60%] w-[60%]" fill="none" stroke="#f6efe8" strokeWidth="3.2" strokeLinecap="round">
        {/* Two lanes merging into one: offline writes joining the server. */}
        <path d="M6 14h10c8 0 9 10 17 10h3" opacity="0.6" />
        <path d="M6 34h10c8 0 9-10 17-10" />
        <path d="M36 17l7 7-7 7" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

export function OpenSource() {
  return (
    <section
      id={SECTION_IDS.openSource}
      className="relative overflow-x-clip py-24 md:py-36"
      aria-labelledby="oss-heading"
    >
      <div
        className="pointer-events-none absolute left-0 top-1/4 h-[640px] w-[640px] -translate-x-1/3 rounded-full bg-[radial-gradient(circle,rgba(180,83,42,0.12),transparent_65%)]"
        aria-hidden="true"
      />

      <div className="container-page relative">
        <SectionHeading
          id="oss-heading"
          index="04"
          eyebrow="Open source"
          title="Infrastructure other"
          emphasis="engineers build on."
          aside={
            <p className="max-w-sm text-muted">
              Offline-first is the hardest part of the apps I ship in Ethiopia, where the network drops
              mid-payment. So I turned the solution into a library anyone can install.
            </p>
          }
        />

        <FadeIn>
          <SpotlightCard
            strength={0.16}
            size={620}
            className="overflow-hidden rounded-sm border border-line bg-surface/60 transition-colors duration-500 hover:border-accent/40"
          >
            {/* Header: identity and calls to action. */}
            <div className="flex flex-col gap-8 border-b border-line p-6 md:p-10 lg:flex-row lg:items-end lg:justify-between">
              <div className="flex items-center gap-5 md:gap-6">
                <Monogram className="h-16 w-16 animate-bob shadow-[0_20px_50px_-12px_rgba(180,83,42,0.7)] md:h-20 md:w-20" />
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="inline-flex items-center gap-2 rounded-full bg-accent px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-background shadow-[0_0_30px_-4px_rgba(180,83,42,0.9)]">
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-background" />
                      Published
                    </span>
                    <span className="rounded-full border border-line-strong px-3 py-1 font-mono text-[11px] text-muted">
                      v{lib.version} · {lib.status}
                    </span>
                  </div>
                  <h3 className="mt-3 font-serif text-5xl leading-none tracking-tight md:text-7xl">
                    {lib.name}
                    <span className="text-accent">.</span>
                  </h3>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Magnetic>
                  <ExternalLink href={lib.pub} className="btn-solid group" aria-label="SyncLane on pub.dev">
                    pub.dev
                    <ArrowIcon className="h-3.5 w-3.5 transition-transform duration-500 ease-out-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </ExternalLink>
                </Magnetic>
                <Magnetic>
                  <ExternalLink href={lib.repo} className="btn-outline" aria-label="SyncLane source on GitHub">
                    Source on GitHub
                  </ExternalLink>
                </Magnetic>
                <ExternalLink
                  href={lib.docs}
                  className="link-underline px-2 text-sm text-muted transition-colors hover:text-accent"
                >
                  Architecture docs
                </ExternalLink>
              </div>
            </div>

            <div className="grid gap-12 p-6 md:p-10 lg:grid-cols-12 lg:gap-10">
              {/* Story and proof. */}
              <div className="min-w-0 lg:col-span-5">
                <p className="text-balance font-serif text-2xl italic leading-snug text-foreground md:text-3xl">
                  {lib.tagline}
                </p>
                <p className="mt-5 text-pretty leading-relaxed text-muted">{lib.description}</p>

                <dl className="mt-8 grid grid-cols-2 border-l border-t border-line">
                  {lib.metrics.map((m) => (
                    <div key={m.label} className="group flex flex-col-reverse border-b border-r border-line p-4 md:p-5">
                      <dt className="label mt-2">{m.label}</dt>
                      <dd className="font-serif text-3xl leading-none text-foreground transition-colors duration-500 group-hover:text-accent-soft md:text-4xl">
                        {m.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* Code and a live trace. */}
              <div className="flex min-w-0 flex-col gap-4 lg:col-span-7">
                <CodeWindow />
                <LifecycleTrace />
              </div>
            </div>

            {/* What makes it hard, in four lines. */}
            <dl className="grid border-t border-line sm:grid-cols-2 lg:grid-cols-4">
              {lib.highlights.map((h, i) => (
                <div
                  key={h.title}
                  className={cn(
                    "group relative p-6 md:p-8",
                    i > 0 && "border-t border-line sm:border-t-0",
                    i % 2 === 1 && "sm:border-l",
                    i >= 2 && "sm:border-t lg:border-t-0",
                    i === 2 && "lg:border-l"
                  )}
                >
                  <span
                    className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-accent transition-transform duration-700 ease-out-expo group-hover:scale-x-100"
                    aria-hidden="true"
                  />
                  <dt className="flex items-baseline gap-3">
                    <span className="font-mono text-xs text-subtle transition-colors group-hover:text-accent">
                      0{i + 1}
                    </span>
                    <span className="font-serif text-xl">{h.title}</span>
                  </dt>
                  <dd className="mt-2 text-sm leading-relaxed text-muted">{h.body}</dd>
                </div>
              ))}
            </dl>
          </SpotlightCard>
        </FadeIn>

        {/* The write-up: how delivery stays reliable. */}
        <FadeIn delay={0.05} className="mt-6">
          <Link
            href={articlePath(writeUp.slug)}
            className="group flex flex-col gap-4 rounded-sm border border-line bg-surface/40 p-6 transition-colors duration-500 hover:border-accent/50 hover:bg-surface md:flex-row md:items-center md:justify-between md:p-8"
          >
            <span>
              <span className="label text-accent">Write-up · {writeUp.readingTime}</span>
              <span className="mt-2 block font-serif text-3xl leading-tight md:text-4xl">
                {writeUp.title}
                <span className="italic text-accent">.</span>
              </span>
              <span className="mt-2 block max-w-2xl text-muted">{writeUp.dek}</span>
            </span>
            <span className="inline-flex shrink-0 items-center gap-2 text-sm text-foreground transition-colors group-hover:text-accent">
              Read the article
              <span className="transition-transform duration-500 ease-out-expo group-hover:translate-x-1">→</span>
            </span>
          </Link>
        </FadeIn>

        {/* The packages, each one a link to pub.dev. */}
        <FadeIn delay={0.1} className="mt-6">
          <ul className="grid gap-px overflow-hidden rounded-sm border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {lib.packages.map((pkg) => (
              <li key={pkg.name} className="bg-background">
                <ExternalLink
                  href={pubUrl(pkg.name)}
                  aria-label={`${pkg.name} ${pkg.version} on pub.dev`}
                  className="group flex h-full flex-col gap-2 p-5 transition-colors duration-500 hover:bg-surface md:p-6"
                >
                  <span className="flex items-center justify-between gap-3">
                    <span className="font-mono text-sm text-foreground transition-colors group-hover:text-accent-soft">
                      {pkg.name}
                    </span>
                    <span className="flex items-center gap-2 font-mono text-[11px] text-subtle">
                      {pkg.version}
                      <ArrowIcon className="h-3 w-3 transition-transform duration-500 ease-out-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                    </span>
                  </span>
                  <span className="text-sm leading-relaxed text-muted">{pkg.purpose}</span>
                </ExternalLink>
              </li>
            ))}
          </ul>
        </FadeIn>
      </div>
    </section>
  );
}
