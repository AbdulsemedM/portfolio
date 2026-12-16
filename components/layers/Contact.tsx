"use client";

import { useEffect, useRef, useState } from "react";
import { SITE } from "@/lib/constants";
import { ExternalLink } from "@/components/ui/ExternalLink";

const clamp = (t: number) => Math.min(1, Math.max(0, t));

export function Contact() {
  const root = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const el = root.current, cv = canvas.current;
    if (!el || !cv) return;
    let stop = () => {}, gone = false;

    // On a wide screen the view is held while the section passes; on a phone it just scrolls by.
    const wide = matchMedia("(min-width: 900px)");
    const progress = () => {
      const vh = innerHeight;
      if (!wide.matches) return clamp((vh * 0.6 - cv.getBoundingClientRect().top) / (vh * 0.5));
      const box = el.getBoundingClientRect();
      return clamp((vh * 0.3 - box.top) / (vh * 0.3 + (box.height - vh) * 0.82));
    };

    const start = async () => {
      try {
        const [{ runClosing }] = await Promise.all([
          import("@/lib/stage/close"),
          document.fonts.load(`600 80px ${getComputedStyle(cv).fontFamily.split(",")[0]}`).catch(() => []),
        ]);
        if (gone) return;
        stop = runClosing({
          canvas: cv,
          progress,
          onReady: () => { el.dataset.stage = "on"; },
          onLit: (lit) => { el.dataset.lit = String(lit); },
        });
      } catch {
        el.dataset.stage = "off";
      }
    };
    const near = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      near.disconnect();
      start();
    }, { rootMargin: "150% 0px" });
    near.observe(el);
    return () => { gone = true; near.disconnect(); stop(); delete el.dataset.stage; delete el.dataset.lit; };
  }, []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(SITE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch { /* The address is on the page and can be selected. */ }
  };

  return (
    <>
      <section ref={root} className="closing" aria-labelledby="contact-heading">
        {/* Links to #contact land where the phone has closed. */}
        <span id="contact" className="closing-mark" />
        <div className="closing-view">
          <div className="closing-stage" aria-hidden="true">
            <canvas ref={canvas} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="closing-still" src="/images/closing-still.webp" alt="" width={900} height={900} loading="lazy" />
          </div>
          <div className="closing-words">
            <h2 id="contact-heading">What should we make next?</h2>
            <p className="lead">
              I&apos;m open to senior roles, remote or with relocation, and to a few projects on the side.
            </p>
            <p className="actions">
              <a className="button button-solid" href={`mailto:${SITE.email}`}>Email me</a>
              <a className="button" href="/resume">Résumé</a>
            </p>
            <p className="address">
              <span>{SITE.email}</span>
              <button type="button" onClick={copy} aria-live="polite">{copied ? "Copied" : "Copy"}</button>
            </p>
          </div>
        </div>
      </section>
      <footer className="foot">
        <p>{SITE.name}, {SITE.location}</p>
        <ul>
          <li><ExternalLink href={SITE.linkedin}>LinkedIn</ExternalLink></li>
          <li><ExternalLink href={SITE.github}>GitHub</ExternalLink></li>
          <li><a href="#top">Back to the top</a></li>
        </ul>
      </footer>
    </>
  );
}
