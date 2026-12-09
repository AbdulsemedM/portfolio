"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { experience } from "@/data/experience";
import { EASE_OUT_EXPO, FadeIn } from "@/components/ui/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SECTION_IDS } from "@/lib/constants";

export function Experience() {
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 0.75", "end 0.55"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

  return (
    <section
      id={SECTION_IDS.experience}
      className="relative py-24 md:py-36"
      aria-labelledby="experience-heading"
    >
      <div className="container-page">
        <SectionHeading
          id="experience-heading"
          index="05"
          eyebrow="Experience"
          title="Where the work"
          emphasis="has happened."
        />

        <div className="relative">
          {/* The timeline rail, and the ember that fills it as you scroll. */}
          <div className="absolute bottom-0 left-[7px] top-0 w-px bg-line md:left-[11px]" aria-hidden="true" />
          <motion.div
            className="absolute bottom-0 left-[7px] top-0 w-px origin-top bg-gradient-to-b from-accent via-accent to-accent-soft shadow-[0_0_12px_rgba(180,83,42,0.9)] md:left-[11px]"
            style={{ scaleY }}
            aria-hidden="true"
          />

          <ol ref={listRef} className="border-t border-line">
            {experience.map((entry, i) => {
              const current = entry.period.includes("Present");
              return (
                <li key={entry.id} className="group relative border-b border-line">
                  {/* Node on the rail — ignites when the row reaches the viewport. */}
                  <span
                    className="absolute left-0 top-10 grid h-[15px] w-[15px] place-items-center rounded-full border border-line-strong bg-background md:left-1 md:top-12"
                    aria-hidden="true"
                  >
                    <motion.span
                      className={
                        "h-[7px] w-[7px] rounded-full bg-accent shadow-[0_0_14px_rgba(180,83,42,1)] " +
                        (current ? "animate-pulse-dot" : "")
                      }
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true, margin: "-45% 0px -45% 0px" }}
                      transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
                    />
                  </span>

                  <span
                    className="pointer-events-none absolute inset-0 origin-left scale-x-0 bg-gradient-to-r from-accent/[0.07] to-transparent transition-transform duration-700 ease-out-expo group-hover:scale-x-100"
                    aria-hidden="true"
                  />

                  <FadeIn
                    delay={i * 0.06}
                    className="relative grid gap-3 py-9 pl-9 md:grid-cols-12 md:gap-6 md:py-10 md:pl-14"
                  >
                    <div className="md:col-span-3">
                      <p className="font-mono text-sm text-muted transition-colors duration-300 group-hover:text-foreground">
                        {entry.period}
                      </p>
                      {current && (
                        <span className="mt-3 inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
                          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                          Current
                        </span>
                      )}
                      {entry.type === "education" && <span className="label mt-3 block">Education</span>}
                    </div>
                    <div className="md:col-span-4">
                      <h3 className="font-serif text-3xl leading-tight transition-colors duration-500 group-hover:text-accent md:text-4xl">
                        {entry.organization}
                      </h3>
                      <p className="mt-1 text-foreground/80">{entry.title}</p>
                    </div>
                    {(entry.description || entry.highlights) && (
                      <div className="max-w-md md:col-span-5 md:pt-2">
                        {entry.description && <p className="leading-relaxed text-muted">{entry.description}</p>}
                        {entry.highlights && (
                          <ul className="mt-4 space-y-2.5">
                            {entry.highlights.map((h) => (
                              <li key={h} className="flex gap-3 text-[15px] leading-snug text-foreground/85">
                                <span
                                  className="mt-[0.55em] h-1 w-1 shrink-0 rounded-full bg-accent transition-transform duration-500 group-hover:scale-150"
                                  aria-hidden="true"
                                />
                                <span>{h}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    )}
                  </FadeIn>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
