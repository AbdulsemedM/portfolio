"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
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

/** The visual half of a card: fanned screenshots, a browser frame, or a hero icon. */
function Stage({ project }: { project: Project }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const m = project.media;
  const primary = project.links[0];
  const hasScene = !!(m?.shots || m?.web);

  return (
    <div
      ref={ref}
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
        ) : (
          <div className="absolute inset-0 grid place-items-center">
            <ProjectIcon
              project={project}
              className="h-28 w-28 text-5xl shadow-[0_30px_60px_-12px_rgba(0,0,0,0.85)] transition-transform duration-700 ease-out-expo group-hover/spot:-rotate-6 group-hover/spot:scale-110 md:h-36 md:w-36"
            />
          </div>
        )}
      </motion.div>

      {hasScene && (m?.icon || m?.logo) && (
        <ProjectIcon
          project={project}
          className="absolute bottom-5 left-5 z-20 h-14 w-14 animate-bob shadow-[0_16px_40px_-8px_rgba(0,0,0,0.8)] md:h-16 md:w-16"
        />
      )}

      {project.badge && (
        <span className="absolute right-5 top-5 z-20 inline-flex items-center gap-2 rounded-full bg-accent px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-background shadow-[0_0_30px_-4px_rgba(180,83,42,0.9)]">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-background" />
          {project.badge}
        </span>
      )}
    </div>
  );
}

/** A showcase card: media stage on top, story underneath. */
function ProjectCard({ project, label }: { project: Project; label: string }) {
  const primary = project.links[0];

  return (
    <article className="h-full">
      <SpotlightCard
        strength={0.18}
        className="flex h-full flex-col overflow-hidden rounded-sm border border-line bg-surface/60 transition-colors duration-500 hover:border-accent/40"
      >
        <Stage project={project} />

        <div className="flex flex-1 flex-col p-6 md:p-8">
          <div className="flex items-center justify-between gap-4">
            <span className="label">{project.companyLabel}</span>
            <span className="font-mono text-xs text-accent">{label}</span>
          </div>
          <h3 className="mt-4 text-balance font-serif text-4xl leading-none tracking-tight md:text-5xl">
            {primary ? (
              <ExternalLink
                href={primary.url}
                className="transition-colors duration-500 after:absolute after:inset-0 after:content-[''] group-hover/spot:text-accent"
              >
                {project.title}
              </ExternalLink>
            ) : (
              <span className="transition-colors duration-500 group-hover/spot:text-accent">{project.title}</span>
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
  );
}

export function Projects() {
  const [filter, setFilter] = useState<Filter>("all");
  const visible = filter === "all" ? rest : rest.filter((p) => p.company === filter);

  return (
    <section
      id={SECTION_IDS.projects}
      className="relative overflow-x-clip py-24 md:py-36"
      aria-labelledby="work-heading"
    >
      <div
        className="pointer-events-none absolute right-0 top-40 h-[640px] w-[640px] translate-x-1/3 rounded-full bg-[radial-gradient(circle,rgba(180,83,42,0.1),transparent_65%)]"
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
              logistics. Most of them are live in app stores today.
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
            <FadeIn key={p.id} delay={i * 0.12} className="h-full">
              <ProjectCard project={p} label={`F.0${i + 1}`} />
            </FadeIn>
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
                      className="absolute inset-0 rounded-full bg-accent shadow-[0_0_24px_-6px_rgba(180,83,42,0.9)]"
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

        <div className="grid gap-6 lg:grid-cols-2">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((project, i) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.2 } }}
                transition={{ duration: 0.6, delay: (i % 2) * 0.08, ease: EASE_OUT_EXPO }}
                className="h-full"
              >
                <ProjectCard project={project} label={String(i + 1).padStart(2, "0")} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
