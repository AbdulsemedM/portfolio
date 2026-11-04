"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * A surface with an ember glow that follows the cursor while hovered.
 * Exposes the `group/spot` variant to children.
 */
export function SpotlightCard({
  children,
  className,
  size = 420,
  strength = 0.14,
}: {
  children: ReactNode;
  className?: string;
  size?: number;
  strength?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <div ref={ref} onPointerMove={onMove} className={cn("group/spot relative isolate", className)}>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-500 group-hover/spot:opacity-100"
        style={{
          background: `radial-gradient(${size}px circle at var(--mx, 50%) var(--my, 50%), rgba(229,132,79,${strength}), transparent 65%)`,
        }}
      />
      {children}
    </div>
  );
}
