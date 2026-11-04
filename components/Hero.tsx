"use client";

import { useEffect, useRef } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";
import { SITE } from "@/lib/constants";
import { stats } from "@/data/stats";
import { EASE_OUT_EXPO, RevealLine } from "@/components/ui/FadeIn";
import { LocalTime } from "@/components/ui/LocalTime";
import { Odometer } from "@/components/ui/Odometer";
import { Magnetic } from "@/components/ui/Magnetic";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { cn } from "@/lib/cn";

/** A soft ember light that trails the cursor across the hero. */
function Spotlight() {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(70);
  const y = useMotionValue(30);
  const sx = useSpring(x, { stiffness: 60, damping: 20 });
  const sy = useSpring(y, { stiffness: 60, damping: 20 });
  const background = useMotionTemplate`radial-gradient(640px circle at ${sx}% ${sy}%, rgba(229,132,79,0.2), transparent 70%)`;

  useEffect(() => {
    const el = ref.current?.parentElement;
    if (!el) return;
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      x.set(((e.clientX - r.left) / r.width) * 100);
      y.set(((e.clientY - r.top) / r.height) * 100);
    };
    el.addEventListener("pointermove", onMove);
    return () => el.removeEventListener("pointermove", onMove);
  }, [x, y]);

  return (
    <motion.div
      ref={ref}
      className="pointer-events-none absolute inset-0"
      style={{ background }}
      aria-hidden="true"
    />
  );
}

/** Two slow-drifting ember clouds that give the dark hero some weather. */
function Aurora() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="absolute -right-[15%] -top-[25%] h-[70vmax] w-[70vmax] animate-float-a rounded-full bg-[radial-gradient(circle,rgba(229,132,79,0.2),transparent_62%)]" />
      <div className="absolute -bottom-[40%] -left-[20%] h-[60vmax] w-[60vmax] animate-float-b rounded-full bg-[radial-gradient(circle,rgba(242,180,140,0.1),transparent_60%)]" />
    </div>
  );
}

/** Hand-drawn ember stroke that scribbles itself under a word. */
function Scribble() {
  return (
    <svg
      viewBox="0 0 300 24"
      preserveAspectRatio="none"
      className="pointer-events-none absolute -bottom-[0.04em] left-0 h-[0.14em] w-full overflow-visible"
      aria-hidden="true"
    >
      <motion.path
        d="M3 16 C 60 6, 120 4, 180 9 S 270 18, 297 7"
        fill="none"
        stroke="#e5844f"
        strokeWidth="5"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.1, delay: 1.35, ease: EASE_OUT_EXPO }}
        style={{ filter: "drop-shadow(0 0 8px rgba(229,132,79,0.6))" }}
      />
    </svg>
  );
}

const fade = (delay: number) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1, delay, ease: EASE_OUT_EXPO },
});

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col overflow-hidden pt-24 md:pt-28"
      aria-label="Introduction"
    >
      <Aurora />
      <Spotlight />

      {/* Faint vertical column guides that draw down on load, like a layout grid left visible. */}
      <div
        className="container-page pointer-events-none absolute inset-0 hidden grid-cols-12 lg:grid"
        aria-hidden="true"
      >
        {Array.from({ length: 12 }).map((_, i) => (
          <motion.div
            key={i}
            className="origin-top border-l border-line last:border-r"
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ duration: 1.6, delay: 0.1 + i * 0.05, ease: EASE_OUT_EXPO }}
          />
        ))}
      </div>

      <div className="container-page relative flex flex-1 flex-col">
        <motion.div
          {...fade(0.3)}
          className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-b border-line pb-5"
        >
          <span className="label flex items-center gap-2.5 text-foreground/80">
            <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-accent" />
            Open to co-founding &amp; select projects
          </span>
          <span className="label hidden sm:inline">{SITE.location}</span>
          <LocalTime className="label" />
        </motion.div>

        <div className="flex flex-1 flex-col justify-center py-12 md:py-14">
          <motion.p {...fade(0.4)} className="label mb-8 flex items-center gap-3 text-accent">
            <span className="h-px w-8 bg-accent" />
            {SITE.name} — {SITE.shortTitle}
          </motion.p>

          <h1 className="font-serif text-[15vw] leading-[0.88] tracking-tightest text-foreground sm:text-[12vw] lg:text-[9.5rem] xl:text-[11rem]">
            <RevealLine animateOnMount delay={0.45}>
              I build products
            </RevealLine>
            <RevealLine animateOnMount delay={0.55} className="pb-[0.16em]">
              people{" "}
              <span className="relative inline-block italic">
                <span className="text-gradient-accent">actually</span>
                <Scribble />
              </span>{" "}
              use.
            </RevealLine>
          </h1>

          <div className="mt-8 grid gap-10 md:mt-10 lg:grid-cols-12">
            <motion.p
              {...fade(0.9)}
              className="max-w-xl text-pretty text-lg leading-relaxed text-muted md:text-xl lg:col-span-6 lg:col-start-1"
            >
              Four years turning ideas into production software across{" "}
              <span className="text-foreground underline decoration-accent/60 decoration-1 underline-offset-4">
                fintech, commerce, education and logistics
              </span>
              {" "}— mobile and web, architecture to launch, with the ownership of
              someone who intends to build companies, not just features.
            </motion.p>

            <motion.div
              {...fade(1)}
              className="flex flex-wrap items-start gap-3 lg:col-span-5 lg:col-start-8 lg:justify-end"
            >
              <Magnetic>
                <a href="#work" className="btn-solid group">
                  View selected work
                  <span className="transition-transform duration-500 ease-out-expo group-hover:translate-y-0.5">
                    ↓
                  </span>
                </a>
              </Magnetic>
              <Magnetic>
                <a href={`mailto:${SITE.email}`} className="btn-outline">
                  Start a conversation
                </a>
              </Magnetic>
            </motion.div>
          </div>
        </div>

        <motion.ul {...fade(1.15)} className="grid border-t border-line sm:grid-cols-3">
          {stats.map((stat, i) => (
            <li
              key={stat.id}
              className={cn(i > 0 && "border-t border-line sm:border-l sm:border-t-0")}
            >
              <SpotlightCard className="h-full overflow-hidden py-6 sm:px-6 md:px-8 md:py-8">
                <p className="label flex items-center gap-2.5">
                  <span className="text-accent">0{i + 1}</span>
                  <span className="h-px w-5 bg-line-strong transition-all duration-500 group-hover/spot:w-9 group-hover/spot:bg-accent" />
                  {stat.label}
                </p>
                <p className="mt-3 flex items-baseline font-serif text-6xl leading-none tracking-tight transition-colors duration-500 group-hover/spot:text-accent-soft md:text-7xl">
                  <Odometer value={stat.value} delay={1.25 + i * 0.15} />
                  <span className="ml-0.5 italic">
                    <span className="text-gradient-accent">{stat.suffix}</span>
                  </span>
                </p>
                <p className="mt-3 font-mono text-[11px] text-muted">{stat.note}</p>
                {/* Ember meter that fills under each stat. */}
                <motion.span
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 h-[2px] w-full origin-left bg-gradient-to-r from-accent to-transparent"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 1.8, delay: 1.5 + i * 0.15, ease: EASE_OUT_EXPO }}
                />
              </SpotlightCard>
            </li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
