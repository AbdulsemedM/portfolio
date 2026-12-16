"use client";

import { useEffect, useRef } from "react";
import { apps } from "@/data/showcase";

/**
 * Wraps the opening and the apps, and puts the 3D scene behind them. The text
 * is ordinary server-rendered HTML; without WebGL or JavaScript every app
 * still shows its own picture.
 */
export function World({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = root.current, cv = canvas.current;
    if (!el || !cv) return;
    let stop = () => {}, gone = false;
    (async () => {
      try {
        // The layers have words drawn on them, so wait for the typeface too.
        const [{ runStage }] = await Promise.all([
          import("@/lib/stage/run"),
          document.fonts.load(`600 80px ${getComputedStyle(cv).fontFamily.split(",")[0]}`).catch(() => []),
        ]);
        if (gone) return;
        stop = runStage({
          canvas: cv,
          opening: el.querySelector<HTMLElement>("[data-opening]")!,
          blocks: Array.from(el.querySelectorAll<HTMLElement>("[data-app]")),
          tags: Array.from(el.querySelectorAll<HTMLElement>("[data-tag]")),
          screens: apps.map((a) => a.screens),
          onReady: () => { el.dataset.stage = "on"; },
        });
      } catch {
        el.dataset.stage = "off";
      }
    })();
    return () => { gone = true; stop(); delete el.dataset.stage; };
  }, []);

  return (
    <div ref={root} className="world">
      <div className="stage-track" aria-hidden="true">
        <div className="stage"><canvas ref={canvas} /></div>
      </div>
      {children}
    </div>
  );
}
