"use client";

import { useEffect, useRef, useState } from "react";
import { SITE } from "@/lib/constants";

const LINKS = [
  ["Work", "#work"],
  ["Engineering", "#engineering"],
  ["All products", "#products"],
  ["About", "#about"],
  ["Résumé", "/resume"],
  ["Contact", "#contact"],
];

/** Steps aside while reading down, comes back on the way up. On phones the links live in a menu. */
export function Header() {
  const [away, setAway] = useState(false);
  const [moved, setMoved] = useState(false);
  const menu = useRef<HTMLDialogElement>(null);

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
    <>
      <header className="top-bar" data-away={away} data-moved={moved}>
        <a href="#top">{SITE.name}</a>
        <nav aria-label="Main" className="wide-only">
          {LINKS.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
        </nav>
        <button type="button" className="menu-button" onClick={() => menu.current?.showModal()}>Menu</button>
      </header>
      <dialog ref={menu} className="menu" aria-label="Menu">
        <div className="menu-top">
          <span>{SITE.name}</span>
          <button type="button" onClick={() => menu.current?.close()}>Close</button>
        </div>
        <nav aria-label="Menu">
          {LINKS.map(([label, href]) => <a key={href} href={href} onClick={() => menu.current?.close()}>{label}</a>)}
        </nav>
      </dialog>
    </>
  );
}
