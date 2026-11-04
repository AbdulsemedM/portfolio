"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { EASE_OUT_EXPO } from "@/components/ui/FadeIn";
import { cn } from "@/lib/cn";

const COLUMN = Array.from({ length: 30 }, (_, i) => i % 10);

/** Mechanical-counter digits that spin into place when scrolled into view. */
export function Odometer({
  value,
  delay = 0,
  className,
}: {
  value: number;
  delay?: number;
  className?: string;
}) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });
  const reduce = useReducedMotion();
  const digits = String(value).split("").map(Number);

  return (
    <span ref={ref} className={cn("inline-flex", className)}>
      <span className="sr-only">{value}</span>
      <span aria-hidden="true" className="inline-flex">
        {digits.map((digit, i) => (
          <Digit
            key={i}
            digit={digit}
            run={inView}
            instant={!!reduce}
            // Rightmost digits spin further, like a real odometer.
            spins={Math.min(i + 1, 2)}
            delay={delay + i * 0.12}
          />
        ))}
      </span>
    </span>
  );
}

function Digit({
  digit,
  run,
  instant,
  spins,
  delay,
}: {
  digit: number;
  run: boolean;
  instant: boolean;
  spins: number;
  delay: number;
}) {
  const target = `${(-(spins * 10 + digit) / COLUMN.length) * 100}%`;

  return (
    <span className="relative inline-block overflow-hidden" style={{ height: "1.05em", lineHeight: "1.05em" }}>
      {/* Invisible copy sizes the slot to the final digit's width. */}
      <span className="invisible">{digit}</span>
      <motion.span
        className="absolute inset-x-0 top-0 flex flex-col items-center"
        initial={{ y: instant ? target : "0%" }}
        animate={run ? { y: target } : undefined}
        transition={{ duration: instant ? 0 : 2.4, delay, ease: EASE_OUT_EXPO }}
      >
        {COLUMN.map((n, k) => (
          <span key={k} className="block" style={{ height: "1.05em" }}>
            {n}
          </span>
        ))}
      </motion.span>
    </span>
  );
}
