"use client";

import { useEffect, useRef } from "react";
import { projects } from "@/data/projects";
import { ExternalLink } from "@/components/ui/ExternalLink";

const at = (i: number) => ({ "--i": i }) as React.CSSProperties;

/** 50 branches, four people each: the 200 field staff who use it. */
function Branches() {
  return (
    <figure>
      <div className="branches">
        {Array.from({ length: 50 }, (_, i) => <span key={i} style={at(i)}><i /><i /><i /><i /></span>)}
      </div>
      <figcaption>One square is a branch. One dot is a person in the field.</figcaption>
    </figure>
  );
}

/** Murabaha: cost plus an agreed profit, fixed, then paid in parts. */
function Price() {
  return (
    <figure>
      <div className="price">
        <div className="price-row"><span className="cost">What the goods cost</span><span className="profit">Agreed profit</span></div>
        <div className="price-row price-parts">{Array.from({ length: 6 }, (_, i) => <span key={i} style={at(i)} />)}</div>
      </div>
      <figcaption>The price is fixed on day one, then paid back in parts. Both rows are always the same length.</figcaption>
    </figure>
  );
}

/** Zakat on savings is 2.5%, which is one part in forty. */
function Fortieth() {
  return (
    <figure>
      <div className="fortieth">{Array.from({ length: 40 }, (_, i) => <span key={i} style={at(i)} />)}</div>
      <figcaption>Forty squares of savings. One of them is zakat.</figcaption>
    </figure>
  );
}

const RECORDS = [
  {
    id: "merchant-nation", made: "Made at", drawing: <Branches />,
    text: "Visits, merchants and reports from more than 50 branches, kept as one set of records. Administrators, branch managers and field teams each work from their own view of it.",
  },
  {
    id: "michu-mizan", made: "Made at", drawing: <Price />,
    text: "Interest-free financing for small businesses. The bank buys the goods and sells them on at a price agreed up front, and that price never moves.",
  },
  {
    id: "ezac", made: "Made for the", drawing: <Fortieth />,
    text: "It works out what someone owes, takes it to verified causes, and shows them where it went. In five languages.",
  },
];

export function Records() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const items = Array.from(root.current?.querySelectorAll<HTMLElement>(".record") ?? []);
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      (e.target as HTMLElement).dataset.drawn = "true";
      io.unobserve(e.target);
    }), { threshold: 0.35 });
    items.forEach((el) => {
      // Already on screen at load: leave it finished rather than blink.
      if (el.getBoundingClientRect().top < innerHeight) return;
      el.dataset.drawn = "false";
      io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <section className="data" aria-labelledby="data-heading">
      <div className="section-top">
        <h2 id="data-heading">And under{"\u00a0"}it, the data.</h2>
        <p className="lead">In a bank, almost right is wrong. These three keep the kind of records people depend on.</p>
      </div>
      <div ref={root} className="records">
        {RECORDS.map((r, i) => {
          const p = projects.find((x) => x.id === r.id)!;
          return (
            <article key={r.id} className="plate record" style={at(i)}>
              <div className="record-words">
                <h3>{p.title}</h3>
                <p className="app-line">{r.text}</p>
                <p className="for">{r.made} {p.companyLabel}</p>
                <p className="actions">
                  {p.links.filter((l) => l.label !== "GitHub").map((l) => (
                    <ExternalLink key={l.url} href={l.url} className="button" aria-label={`${p.title}: ${l.label}`}>{l.label}</ExternalLink>
                  ))}
                </p>
              </div>
              {r.drawing}
            </article>
          );
        })}
      </div>
    </section>
  );
}
