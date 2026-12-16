"use client";

import { useEffect, useState } from "react";
import { SITE } from "@/lib/constants";

/** Steps aside while reading down, comes back on the way up. */
export function Header() {
  const [away, setAway] = useState(false);
  const [moved, setMoved] = useState(false);

  useEffect(() => {
    let last = scrollY;
    const onScroll = () => {
      const y = scrollY;
      setMoved(y > 40);
      if (Math.abs(y - last) < 6) return;
      setAway(y > last && y > 120);
      last = y;
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="top-bar" data-away={away} data-moved={moved}>
      <a href="#top">{SITE.name}</a>
      <nav aria-label="Main">
        <a href="#work">Work</a>
        <a href="#engineering" className="wide-only">Engineering</a>
        <a href="/resume" className="wide-only">Résumé</a>
        <a href={`mailto:${SITE.email}`}>Contact</a>
      </nav>
    </header>
  );
}
