"use client";

import { useEffect, useRef, useState } from "react";
import { products, type Product } from "@/data/products";
import { ExternalLink } from "@/components/ui/ExternalLink";

/** How many plates the pile keeps, counting the one on its way out. */
const PILE = 4;

function Face({ p }: { p: Product }) {
  // eslint-disable-next-line @next/next/no-img-element
  if (p.picture) return <img src={p.picture} alt="" width={1200} height={750} />;
  // eslint-disable-next-line @next/next/no-img-element
  if (p.logo) return <span className="face-logo"><img src={p.logo} alt="" /></span>;
  return <span className="face-name">{p.title}</span>;
}

/**
 * Every product. Beside the list lies a pile of pictures: whatever is pointed
 * at, focused, or (with no pointer on the list) in the middle of the screen
 * goes on top of it.
 */
export function Products() {
  const list = useRef<HTMLUListElement>(null);
  /** Someone is choosing rows themselves, with a mouse or the keyboard. */
  const choosing = useRef(false);
  const [pile, setPile] = useState(() => products.slice(0, PILE - 1).map((p) => p.id).reverse());
  const top = pile[pile.length - 1];

  const show = (id: string) =>
    setPile((now) => (now[now.length - 1] === id ? now : [...now.filter((x) => x !== id), id].slice(-PILE)));

  useEffect(() => {
    const el = list.current;
    if (!el || !matchMedia("(min-width: 900px)").matches) return;
    const rows = Array.from(el.children) as HTMLElement[];
    const middle = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting && !choosing.current) show((e.target as HTMLElement).dataset.id!);
    }), { rootMargin: "-46% 0px -53% 0px" });
    rows.forEach((r) => middle.observe(r));
    // Have the pictures ready before anyone points at a row.
    const near = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      near.disconnect();
      products.forEach((p) => { if (p.picture) new Image().src = p.picture; });
    }, { rootMargin: "120% 0px" });
    near.observe(el);
    return () => { middle.disconnect(); near.disconnect(); };
  }, []);

  return (
    <section id="products" className="everything" aria-labelledby="products-heading">
      <div className="section-top">
        <h2 id="products-heading">Put together, eighteen products.</h2>
        <p className="lead">For banks, shops, schools and delivery companies. Open any of them to read more.</p>
      </div>
      <div className="catalogue">
        <ul
          ref={list}
          className="rows"
          onPointerEnter={(e) => { choosing.current = e.pointerType === "mouse"; }}
          onPointerLeave={() => { choosing.current = false; }}
          onBlur={() => { choosing.current = false; }}
        >
          {products.map((p) => (
            <li
              key={p.id}
              data-id={p.id}
              data-top={p.id === top}
              onPointerEnter={(e) => { if (e.pointerType === "mouse") show(p.id); }}
              onFocus={(e) => { if (e.target.matches(":focus-visible")) { choosing.current = true; show(p.id); } }}
            >
              <details>
                <summary>
                  <h3>{p.title}</h3>
                  <span className="row-purpose">{p.purpose}</span>
                  <span className="row-company">{p.companyLabel}</span>
                  <svg className="row-mark" viewBox="0 0 20 20" aria-hidden="true"><path d="M10 2v16M2 10h16" /></svg>
                </summary>
                <div className="row-more">
                  {p.picture && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img className="row-picture" src={p.picture} alt="" width={1200} height={750} loading="lazy" />
                  )}
                  <p>{p.more}</p>
                  <p className="row-built">Built with {p.built}</p>
                  {p.links.length > 0 && (
                    <p className="row-links">
                      {p.links.map((l) => (
                        <ExternalLink key={l.url} href={l.url} aria-label={`${p.title}: ${l.label}`}>{l.label}</ExternalLink>
                      ))}
                    </p>
                  )}
                </div>
              </details>
            </li>
          ))}
        </ul>
        <div className="pile" aria-hidden="true">
          {/* Kept in list order, so a plate that moves in the pile is never re-inserted and its motion carries on. */}
          {products.filter((p) => pile.includes(p.id)).map((p) => (
            <div key={p.id} className="pile-plate" data-depth={pile.length - 1 - pile.indexOf(p.id)}><Face p={p} /></div>
          ))}
        </div>
      </div>
    </section>
  );
}
