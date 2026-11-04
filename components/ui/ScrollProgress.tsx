"use client";

import { motion, useScroll, useSpring } from "framer-motion";

/** Thin ember bar at the very top that fills as the page is read. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[70] h-[2px] origin-left bg-gradient-to-r from-accent via-accent-soft to-accent shadow-[0_0_12px_rgba(229,132,79,0.8)]"
    />
  );
}
