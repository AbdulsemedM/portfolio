"use client";

import { useRef } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import { techStack } from "@/data/tech-stack";
import { cn } from "@/lib/cn";

const ITEMS = techStack.flatMap((c) => c.items.map((i) => i.name));

const wrap = (min: number, max: number, v: number) => {
  const range = max - min;
  return ((((v - min) % range) + range) % range) + min;
};

/**
 * One endless row. It drifts on its own, speeds up and flips direction with
 * page scroll, leans into the motion, and slows to a crawl on hover.
 */
function VelocityRow({ baseVelocity, outline = false }: { baseVelocity: number; outline?: boolean }) {
  const reduce = useReducedMotion();
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 400 });
  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 4], { clamp: false });
  const skewX = useTransform(smoothVelocity, [-2500, 2500], [7, -7]);
  const x = useTransform(baseX, (v) => `${wrap(-50, 0, v)}%`);

  const direction = useRef(1);
  const speed = useRef(1);
  const hovered = useRef(false);

  useAnimationFrame((_, delta) => {
    if (reduce) return;
    speed.current += ((hovered.current ? 0.15 : 1) - speed.current) * 0.06;
    const vf = velocityFactor.get();
    if (vf < 0) direction.current = -1;
    else if (vf > 0) direction.current = 1;
    let moveBy = direction.current * baseVelocity * (delta / 1000) * speed.current;
    moveBy += moveBy * Math.abs(vf);
    baseX.set(baseX.get() + moveBy);
  });

  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {ITEMS.map((name, i) => (
        <li key={name} className="flex items-center">
          <span
            className={cn(
              "px-6 font-serif text-4xl transition-colors duration-300 md:px-10 md:text-6xl",
              outline
                ? "text-outline italic hover:text-accent"
                : i % 3 === 1
                  ? "italic text-muted hover:text-accent"
                  : "text-foreground/90 hover:text-accent"
            )}
          >
            {name}
          </span>
          <span className="inline-block animate-spin-slow text-lg text-accent" aria-hidden="true">
            ✦
          </span>
        </li>
      ))}
    </ul>
  );

  return (
    <div
      className="overflow-hidden"
      aria-hidden={outline || undefined}
      onPointerEnter={() => (hovered.current = true)}
      onPointerLeave={() => (hovered.current = false)}
    >
      <motion.div className="flex w-max" style={{ x, skewX: reduce ? 0 : skewX }}>
        {row(false)}
        {row(true)}
      </motion.div>
    </div>
  );
}

/** Endless bands of the tools I work with. */
export function Marquee() {
  return (
    <div
      className="relative flex flex-col gap-4 overflow-hidden border-y border-line bg-gradient-to-b from-transparent via-accent/[0.04] to-transparent py-8 mask-fade-x md:gap-6 md:py-10"
      aria-label="Technologies I work with"
      role="region"
    >
      <VelocityRow baseVelocity={-1.4} />
      <VelocityRow baseVelocity={1.4} outline />
    </div>
  );
}
