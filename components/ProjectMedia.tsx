import Image from "next/image";
import type { CSSProperties } from "react";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/cn";

/** App icon, wide logo on a light tile, or an ember monogram as a last resort. */
export function ProjectIcon({ project, className }: { project: Project; className?: string }) {
  const m = project.media;
  const base = "relative block shrink-0 overflow-hidden rounded-[24%] ring-1 ring-white/10";

  if (m?.icon) {
    return (
      <span className={cn(base, className)}>
        <Image src={m.icon} alt="" fill sizes="96px" className="object-cover" />
      </span>
    );
  }
  if (m?.logo) {
    return (
      <span className={cn(base, "bg-[#f6f3ee]", className)}>
        <Image src={m.logo} alt="" fill sizes="96px" className="object-contain p-[12%]" />
      </span>
    );
  }

  const initials = project.title
    .split(/\s+/)
    .filter((w) => /^[A-Za-z]/.test(w))
    .slice(0, 2)
    .map((w) => w[0])
    .join("");

  return (
    <span
      className={cn(
        base,
        "grid place-items-center bg-gradient-to-br from-accent via-[#c9622f] to-[#6e2a0b] font-serif text-background",
        className
      )}
    >
      {initials}
    </span>
  );
}

/** Up to three screenshots fanned like a hand of cards; spreads when its spotlight group is hovered. */
export function ShotsFan({ shots, title, className }: { shots: string[]; title: string; className?: string }) {
  const list = shots.slice(0, 3);
  // Put the hero screen in the middle of the fan.
  const arranged = list.length === 3 ? [list[1], list[0], list[2]] : list;
  const mid = (arranged.length - 1) / 2;

  return (
    <div className={cn("relative h-full w-full", className)}>
      {arranged.map((src, i) => {
        const o = i - mid;
        return (
          <div
            key={src}
            className="absolute left-1/2 top-1/2 aspect-[9/16] w-[30%] overflow-hidden rounded-[9%/5%] bg-elevated shadow-[0_30px_60px_-18px_rgba(0,0,0,0.85)] ring-1 ring-white/10 transition-transform duration-700 ease-out-expo [transform:translate(-50%,-50%)_translateX(calc(var(--o)*62%))_translateY(calc(var(--a)*7%))_rotate(calc(var(--o)*7deg))] group-hover/spot:[transform:translate(-50%,-50%)_translateX(calc(var(--o)*96%))_translateY(calc(var(--a)*3%))_rotate(calc(var(--o)*10deg))]"
            style={{ "--o": o, "--a": Math.abs(o), zIndex: 10 - Math.abs(o) * 2 } as CSSProperties}
          >
            <Image
              src={src}
              alt={o === 0 ? `${title} app screenshot` : ""}
              fill
              sizes="(min-width: 1024px) 16vw, 30vw"
              className="object-cover"
            />
          </div>
        );
      })}
    </div>
  );
}

/** A website capture inside minimal browser chrome. */
export function WebFrame({
  src,
  title,
  url,
  className,
  sizes = "(min-width: 1024px) 40vw, 90vw",
}: {
  src: string;
  title: string;
  url?: string;
  className?: string;
  sizes?: string;
}) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-md bg-elevated shadow-[0_30px_80px_-20px_rgba(0,0,0,0.85)] ring-1 ring-white/10",
        className
      )}
    >
      <div className="flex items-center gap-1.5 border-b border-white/5 px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-accent" />
        <span className="h-2 w-2 rounded-full bg-white/15" />
        <span className="h-2 w-2 rounded-full bg-white/15" />
        {url && (
          <span className="ml-3 truncate rounded-full bg-white/5 px-2.5 py-0.5 font-mono text-[10px] text-muted">
            {url.replace(/^https?:\/\//, "").replace(/\/$/, "")}
          </span>
        )}
      </div>
      <div className="relative aspect-[16/10]">
        <Image src={src} alt={`${title} website`} fill sizes={sizes} className="object-cover object-top" />
      </div>
    </div>
  );
}

/** Soft brand-coloured light behind a project's media. */
export function tintGlow(tint = "#e5844f", strength = "55", base?: string): CSSProperties {
  const glow = `radial-gradient(circle at 50% 65%, ${tint}${strength}, transparent 62%), radial-gradient(circle at 50% 120%, rgba(229,132,79,0.25), transparent 60%)`;
  return { background: base ? `${glow}, ${base}` : glow };
}
