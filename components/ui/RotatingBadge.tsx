"use client";

import { useId, type ReactNode } from "react";
import { cn } from "@/lib/cn";

/** A circular stamp whose text slowly orbits a centre glyph. */
export function RotatingBadge({
  text,
  center = "✦",
  className,
}: {
  text: string;
  center?: ReactNode;
  className?: string;
}) {
  const id = `badge-${useId().replace(/:/g, "")}`;

  return (
    <span
      className={cn(
        "relative grid h-32 w-32 place-items-center rounded-full bg-accent text-background shadow-[0_0_60px_-10px_rgba(229,132,79,0.7)]",
        className
      )}
    >
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full animate-spin-slow" aria-hidden="true">
        <defs>
          <path id={id} d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
        </defs>
        <text className="fill-current font-mono uppercase" style={{ fontSize: 8.2, letterSpacing: "0.12em" }}>
          <textPath href={`#${id}`} textLength="236" lengthAdjust="spacing">
            {text}
          </textPath>
        </text>
      </svg>
      <span className="relative font-serif text-3xl leading-none transition-transform duration-700 ease-out-expo group-hover:rotate-[135deg]">
        {center}
      </span>
    </span>
  );
}
