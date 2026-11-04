"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { EASE_OUT_EXPO } from "@/components/ui/FadeIn";

/**
 * Oversized outlined wordmark that bleeds off the page. Moving the cursor
 * anywhere over the footer pours ember light into the letters beneath it.
 */
export function FooterWordmark({ text }: { text: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const area = el?.closest("footer");
    if (!el || !area) return;

    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
      el.style.setProperty("--r", "280px");
    };
    const onLeave = () => el.style.setProperty("--r", "0px");

    area.addEventListener("pointermove", onMove);
    area.addEventListener("pointerleave", onLeave);
    return () => {
      area.removeEventListener("pointermove", onMove);
      area.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  const type =
    "whitespace-nowrap text-center font-serif text-[22vw] leading-[0.75] tracking-tightest";

  return (
    <motion.div
      ref={ref}
      className="pointer-events-none relative mt-10 select-none [transition:--r_0.7s_cubic-bezier(0.16,1,0.3,1)]"
      initial={{ y: "35%", opacity: 0 }}
      whileInView={{ y: "0%", opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1.4, ease: EASE_OUT_EXPO }}
      aria-hidden="true"
    >
      <p className={`${type} text-transparent`} style={{ WebkitTextStroke: "1px rgba(237, 233, 227, 0.2)" }}>
        {text}
      </p>
      <p
        className={`${type} absolute inset-0 bg-gradient-to-b from-accent-soft via-accent to-[#9a3f12] bg-clip-text text-transparent`}
        style={{
          WebkitMaskImage:
            "radial-gradient(circle var(--r) at var(--mx, 50%) var(--my, 50%), black 0%, rgba(0,0,0,0.6) 40%, transparent 100%)",
          maskImage:
            "radial-gradient(circle var(--r) at var(--mx, 50%) var(--my, 50%), black 0%, rgba(0,0,0,0.6) 40%, transparent 100%)",
        }}
      >
        {text}
      </p>
    </motion.div>
  );
}
