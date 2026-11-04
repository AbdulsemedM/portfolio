"use client";

import { useRef, useState, type PointerEvent } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import Image from "next/image";
import { projects, companyGroups, type CompanyId, type Project } from "@/data/projects";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { EASE_OUT_EXPO, FadeIn } from "@/components/ui/FadeIn";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { ProjectIcon, ShotsFan, WebFrame, tintGlow } from "@/components/ProjectMedia";
import { SECTION_IDS } from "@/lib/constants";
import { cn } from "@/lib/cn";

type Filter = CompanyId | "all";

const FILTERS: { id: Filter; label: string }[] = [
  { id: "all", label: "All work" },
  ...companyGroups,
];

const featured = projects.filter((p) => p.featured);
const rest = projects.filter((p) => !p.featured);

/* ------------------------------------------------------------------ */
/* Pieces                                                              */
/* ------------------------------------------------------------------ */

function LinkPills({ project, className }: { project: Project; className?: string }) {
  if (project.links.length === 0) return null;
  return (
    <div className={cn("relative z-10 flex flex-wrap gap-2", className)}>
      {project.links.map((link) => (
        <ExternalLink
          key={link.url}
          href={link.url}
          aria-label={`${project.title} — ${link.label}`}
          className="inline-flex items-center gap-1.5 rounded-full border border-line-strong px-3.5 py-1.5 text-xs text-foreground transition-colors duration-300 hover:border-accent hover:bg-accent hover:text-background"
        >
          {link.label}
          <ArrowIcon className="h-3 w-3" />
        </ExternalLink>
      ))}
    </div>
  );
}

function Tags({ tags, className }: { tags: string[]; className?: string }) {
  return (
    <ul className={cn("flex flex-wrap gap-x-3 gap-y-1 font-mono text-xs text-muted", className)}>
      {tags.map((tag, t) => (
        <li key={tag}>
          {tag}
          {t < tags.length - 1 && <span className="ml-3 text-accent/50">/</span>}
        </li>
      ))}
    </ul>
  );
}

/** A large showcase card for the newest launches, with parallax media. */
function FeaturedCard({ project, index }: { project: Project; index: number }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const m = project.media;
  const primary = project.links[0];

  return (
    <FadeIn delay={index * 0.12} className="h-full">
      <article ref={ref} className="h-full" data-cursor={primary ? "Open" : undefined}>
        <SpotlightCard
          strength={0.18}
          className="flex h-full flex-col overflow-hidden rounded-sm border border-line bg-surface/60 transition-colors duration-500 hover:border-accent/40"
        >
          <div
            className="relative aspect-[5/4] overflow-hidden border-b border-line"
            style={tintGlow(m?.tint, "66")}
          >
            {/* Dotted grid behind the media, like a designer's canvas. */}
            <div
              className="absolute inset-0 opacity-[0.35] [background-image:radial-gradient(rgba(237,233,227,0.18)_1px,transparent_1px)] [background-size:18px_18px] [mask-image:radial-gradient(circle_at_center,black,transparent_75%)]"
              aria-hidden="true"
            />
            <motion.div style={{ y }} className="absolute inset-0">
              {m?.shots ? (
                <ShotsFan shots={m.shots} title={project.title} />
              ) : m?.web ? (
                <div className="absolute inset-0 grid place-items-center p-[7%]">
                  <WebFrame
                    src={m.web}
                    title={project.title}
                    url={primary?.url}
                    className="w-full transition-transform duration-700 ease-out-expo group-hover/spot:-rotate-1 group-hover/spot:scale-[1.03]"
                  />
                </div>
              ) : null}
            </motion.div>

            {m?.icon && (
              <ProjectIcon
                project={project}
                className="absolute bottom-5 left-5 z-20 h-14 w-14 animate-bob shadow-[0_16px_40px_-8px_rgba(0,0,0,0.8)] md:h-16 md:w-16"
              />
            )}

            {project.badge && (
              <span className="absolute right-5 top-5 z-20 inline-flex items-center gap-2 rounded-full bg-accent px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-background shadow-[0_0_30px_-4px_rgba(229,132,79,0.9)]">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-background" />
                {project.badge}
              </span>
            )}
          </div>

          <div className="flex flex-1 flex-col p-6 md:p-8">
            <div className="flex items-center justify-between gap-4">
              <span className="label">{project.companyLabel}</span>
              <span className="font-mono text-xs text-accent">F.0{index + 1}</span>
            </div>
            <h3 className="mt-4 font-serif text-4xl leading-none tracking-tight md:text-5xl">
              {primary ? (
                <ExternalLink
                  href={primary.url}
                  className="transition-colors duration-500 after:absolute after:inset-0 after:content-[''] group-hover/spot:text-accent"
                >
                  {project.title}
                </ExternalLink>
              ) : (
                project.title
              )}
            </h3>
            <p className="mt-4 max-w-xl text-pretty leading-relaxed text-muted">{project.description}</p>
            <div className="mt-auto flex flex-col gap-4 pt-6 sm:flex-row sm:items-end sm:justify-between">
              <Tags tags={project.tags} />
              <LinkPills project={project} className="shrink-0" />
            </div>
          </div>
        </SpotlightCard>
      </article>
    </FadeIn>
  );
}

/** What floats beside the cursor while a list row is hovered. */
function PreviewBody({ project }: { project: Project }) {
  const m = project.media;

  if (m?.shots) {
    return (
      <div className="relative h-[280px] w-[360px] overflow-hidden rounded-md border border-line shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9)]" style={tintGlow(m.tint, "77", "#131210")}>
        <ShotsFan shots={m.shots} title={project.title} />
      </div>
    );
  }
  if (m?.web) {
    return (
      <div className="relative w-[400px] rounded-md border border-line p-4 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9)]" style={tintGlow(m.tint, "77", "#131210")}>
        <WebFrame src={m.web} title={project.title} url={project.links[0]?.url} sizes="400px" />
      </div>
    );
  }
  return (
    <div
      className="grid h-[220px] w-[260px] place-items-center rounded-md border border-line shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9)]"
      style={tintGlow(m?.tint, "66", "#131210")}
    >
      <ProjectIcon project={project} className="h-24 w-24 text-4xl shadow-[0_20px_50px_-10px_rgba(0,0,0,0.8)]" />
    </div>
  );
}

/** Inline media for touch screens, where there is no hover preview. */
function InlineMedia({ project }: { project: Project }) {
  const m = project.media;
  if (m?.shots) {
    return (
      <div className="-mx-1 mt-6 flex gap-3 overflow-x-auto px-1 pb-2 [scrollbar-width:none]">
        {m.shots.map((src) => (
          <div key={src} className="relative aspect-[9/16] w-28 shrink-0 overflow-hidden rounded-lg ring-1 ring-white/10">
            <Image src={src} alt="" fill sizes="112px" className="object-cover" />
          </div>
        ))}
      </div>
    );
  }
  if (m?.web) {
    return (
      <div className="mt-6 rounded-md p-3" style={tintGlow(m.tint, "55")}>
        <WebFrame src={m.web} title={project.title} url={project.links[0]?.url} sizes="90vw" />
      </div>
    );
  }
  return null;
}

/* ------------------------------------------------------------------ */
/* Section                                                             */
/* ------------------------------------------------------------------ */

export function Projects() {
  const [filter, setFilter] = useState<Filter>("all");
  const [hovered, setHovered] = useState<Project | null>(null);
  const visible = filter === "all" ? rest : rest.filter((p) => p.company === filter);

  // Floating preview follows the cursor on a spring and leans into horizontal motion.
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 260, damping: 30, mass: 0.6 });
  const sy = useSpring(py, { stiffness: 260, damping: 30, mass: 0.6 });
  const rotate = useTransform(useVelocity(sx), [-1600, 1600], [-9, 9], { clamp: true });

  const onListMove = (e: PointerEvent<HTMLOListElement>) => {
    if (e.pointerType !== "mouse") return;
    const flip = e.clientX > window.innerWidth * 0.55;
    px.set(e.clientX + (flip ? -430 : 36));
    py.set(e.clientY - 140);
  };

  return (
    <section
      id={SECTION_IDS.projects}
      className="relative overflow-x-clip py-24 md:py-36"
      aria-labelledby="work-heading"
    >
      <div
        className="pointer-events-none absolute right-0 top-40 h-[640px] w-[640px] translate-x-1/3 rounded-full bg-[radial-gradient(circle,rgba(229,132,79,0.1),transparent_65%)]"
        aria-hidden="true"
      />

      <div className="container-page relative">
        <SectionHeading
          id="work-heading"
          index="03"
          eyebrow="Selected work"
          title="Products in production,"
          emphasis="not on a whiteboard."
          aside={
            <p className="max-w-sm text-muted">
              Shipped products across banking, faith-based finance, education, commerce and
              logistics — most of them live in app stores today.
            </p>
          }
        />

        {/* ---- Latest launches ---- */}
        <FadeIn className="mb-6 flex items-center gap-3">
          <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-accent" />
          <span className="label text-foreground/80">Latest launches</span>
        </FadeIn>
        <div className="grid gap-6 lg:grid-cols-2">
          {featured.map((p, i) => (
            <FeaturedCard key={p.id} project={p} index={i} />
          ))}
        </div>

        {/* ---- Everything else ---- */}
        <div className="mb-8 mt-24 flex flex-col gap-8 md:mt-32">
          <FadeIn>
            <p className="label mb-3">The archive</p>
            <p className="font-serif text-4xl leading-none md:text-5xl">
              More from the <span className="italic text-gradient-accent">workshop</span>
            </p>
          </FadeIn>
          <div
            className="flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none]"
            role="tablist"
            aria-label="Filter projects by company"
          >
            {FILTERS.map((f) => {
              const count = f.id === "all" ? rest.length : rest.filter((p) => p.company === f.id).length;
              const selected = filter === f.id;
              return (
                <button
                  key={f.id}
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setFilter(f.id)}
                  className={cn(
                    "relative shrink-0 rounded-full border px-4 py-2 text-sm transition-colors duration-300",
                    selected
                      ? "border-accent text-background"
                      : "border-line-strong text-muted hover:border-accent/60 hover:text-foreground"
                  )}
                >
                  {selected && (
                    <motion.span
                      layoutId="filter-pill"
                      className="absolute inset-0 rounded-full bg-accent shadow-[0_0_24px_-6px_rgba(229,132,79,0.9)]"
                      transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
                    />
                  )}
                  <span className="relative">
                    {f.label}
                    <sup className="ml-1 font-mono text-[10px]">{count}</sup>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <ol
          className="border-t border-line"
          onPointerMove={onListMove}
          onPointerLeave={() => setHovered(null)}
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((project, i) => {
              const primary = project.links[0];
              return (
                <motion.li
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, transition: { duration: 0.2 } }}
                  transition={{ duration: 0.6, delay: i * 0.03, ease: EASE_OUT_EXPO }}
                  onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(project)}
                  data-cursor={primary ? "Open" : undefined}
                  className="group relative border-b border-line"
                >
                  {/* Ember wash and edge bar that sweep in on hover. */}
                  <span
                    className="pointer-events-none absolute inset-0 origin-left scale-x-0 bg-gradient-to-r from-accent/[0.09] to-transparent transition-transform duration-700 ease-out-expo group-hover:scale-x-100"
                    aria-hidden="true"
                  />
                  <span
                    className="pointer-events-none absolute inset-y-0 left-0 w-[2px] origin-top scale-y-0 bg-accent transition-transform duration-500 ease-out-expo group-hover:scale-y-100"
                    aria-hidden="true"
                  />

                  <article className="relative grid gap-4 py-8 md:grid-cols-12 md:gap-6 md:px-4 md:py-10">
                    <span className="font-mono text-xs text-subtle transition-colors duration-300 group-hover:text-accent md:col-span-1 md:pt-4">
                      {String(i + 1).padStart(2, "0")}
                    </span>

                    <div className="md:col-span-6">
                      <div className="flex items-center gap-4">
                        <ProjectIcon
                          project={project}
                          className="h-11 w-11 text-lg transition-transform duration-700 ease-out-expo group-hover:-rotate-6 group-hover:scale-110 md:h-12 md:w-12"
                        />
                        <h3 className="font-serif text-4xl leading-none tracking-tight transition-colors duration-500 group-hover:text-accent md:text-5xl">
                          {/* The link's ::after stretches over the whole row; the title text itself slides. */}
                          {primary ? (
                            <ExternalLink href={primary.url} className="after:absolute after:inset-0 after:content-['']">
                              <span className="inline-block transition-transform duration-700 ease-out-expo group-hover:translate-x-2">
                                {project.title}
                              </span>
                            </ExternalLink>
                          ) : (
                            <span className="inline-block transition-transform duration-700 ease-out-expo group-hover:translate-x-2">
                              {project.title}
                            </span>
                          )}
                        </h3>
                      </div>
                      <p className="mt-4 max-w-xl text-pretty leading-relaxed text-muted">
                        {project.description}
                      </p>
                      <div className="[@media(hover:hover)_and_(pointer:fine)]:hidden">
                        <InlineMedia project={project} />
                      </div>
                    </div>

                    <div className="flex flex-col gap-4 md:col-span-5 md:items-end md:pt-2 md:text-right">
                      <span className="label">{project.companyLabel}</span>
                      <Tags tags={project.tags} className="md:justify-end" />
                      <LinkPills project={project} className="mt-1 md:justify-end" />
                    </div>
                  </article>
                </motion.li>
              );
            })}
          </AnimatePresence>
        </ol>
      </div>

      {/* Cursor-following preview (mouse only). */}
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-40 hidden [@media(hover:hover)_and_(pointer:fine)]:block"
        style={{ x: sx, y: sy, rotate }}
        aria-hidden="true"
      >
        <AnimatePresence mode="popLayout">
          {hovered && (
            <motion.div
              key={hovered.id}
              initial={{ opacity: 0, scale: 0.8, clipPath: "inset(50% 0 50% 0)" }}
              animate={{ opacity: 1, scale: 1, clipPath: "inset(0% 0 0% 0)" }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
            >
              <PreviewBody project={hovered} />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
