"use client";

import { useEffect, useRef } from "react";
import { synclane } from "@/data/open-source";
import { articlePath, articles } from "@/data/articles";
import { ExternalLink } from "@/components/ui/ExternalLink";

/** One payment, followed from the tap to the answer. The order matters: `data-step` in layers.css draws each one. */
const STEPS = [
  {
    title: "Someone taps Pay",
    text: "Before anything is sent, the payment is saved on the phone. Close the app or lose power, and it's still there.",
    phone: "Saved here first", server: "Nothing yet",
  },
  {
    title: "It leaves with a key",
    text: "The key never changes. It's how the server will recognise this payment, however many times it arrives.",
    phone: "Sent", server: "Saved",
  },
  {
    title: "The signal drops",
    text: "The server has the payment, but its answer never gets back. From the phone, that looks exactly like a failure.",
    phone: "No answer", server: "Saved",
  },
  {
    title: "So it tries again",
    text: "SyncLane waits a moment, then sends the same payment with the same key. Without the key, this is where people get charged twice.",
    phone: "Trying again", server: "Knows this key",
  },
  {
    title: "One payment",
    text: "The server knows that key, so it answers again and saves nothing new. Two requests, one charge.",
    phone: "Done", server: "Still saved once",
  },
];

const clamp = (t: number) => Math.min(1, Math.max(0, t));

function Says({ of }: { of: "phone" | "server" }) {
  return <span className="says">{STEPS.map((s, i) => <span key={i} data-for={i + 1}>{s[of]}</span>)}</span>;
}

export function Logic() {
  const root = useRef<HTMLDivElement>(null);
  const plate = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current, card = plate.current;
    if (!el || !card) return;
    const steps = Array.from(el.querySelectorAll<HTMLElement>("[data-step-text]"));
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const narrow = matchMedia("(max-width: 899px)");
    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = innerHeight, box = el.getBoundingClientRect();
      if (box.top > vh * 1.5 || box.bottom < -vh * 0.5) return;
      // The text being read is the one nearest this line.
      const line = narrow.matches ? vh * 0.76 : vh * 0.54;
      let step = 1;
      steps.forEach((s, i) => { if (s.getBoundingClientRect().top < line) step = i + 1; });
      if (el.dataset.step !== String(step)) el.dataset.step = String(step);
      if (still) return;
      // It lies the way it lay in the opening stack, then comes up to be read.
      const t = clamp((vh * 0.74 - box.top) / (vh * 0.72)), k = 1 - (1 - t) ** 3, rest = narrow.matches ? 0 : 1;
      card.style.transform = `translateY(${((1 - k) * 16).toFixed(2)}%) rotateX(${(58 * (1 - k) + 4 * rest * k).toFixed(2)}deg) rotateY(${(-9 * rest * k).toFixed(2)}deg) rotateZ(${(-36 * (1 - k)).toFixed(2)}deg) scale(${(0.8 + 0.2 * k).toFixed(3)})`;
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => { cancelAnimationFrame(raf); removeEventListener("scroll", onScroll); removeEventListener("resize", onScroll); };
  }, []);

  const writeUp = articles[0];

  return (
    <section id="engineering" className="logic" aria-labelledby="logic-heading">
      <div className="section-top">
        <h2 id="logic-heading">Then, the logic.</h2>
        <p className="lead">
          What happens when the signal drops halfway through a payment? I wrote {synclane.name}, an open-source library
          for Flutter, to answer that.
        </p>
      </div>

      <div ref={root} className="follow" data-step="1">
        <ol className="follow-words">
          {STEPS.map((s) => (
            <li key={s.title}>
              <div data-step-text><h3>{s.title}</h3><p className="app-line">{s.text}</p></div>
            </li>
          ))}
        </ol>
        <div className="follow-view" aria-hidden="true">
          <div ref={plate} className="plate follow-plate">
            <div className="wire"><i /><i /></div>
            <div className="end end-phone"><b>The phone</b><p><span className="chip">Payment 7F3A</span><Says of="phone" /></p></div>
            <div className="end end-server"><b>The server</b><p><span className="chip chip-saved">Payment 7F3A</span><Says of="server" /></p></div>
            <span className="chip sent">Payment 7F3A</span>
            <span className="chip reply">Saved</span>
          </div>
        </div>
      </div>

      <div className="proof">
        <dl>
          {synclane.metrics.slice(0, 3).map((m) => (
            <div key={m.label}><dt>{m.label}</dt><dd>{m.value}</dd></div>
          ))}
        </dl>
        <p className="actions">
          <ExternalLink href={synclane.pub} className="button button-solid">{synclane.name} on pub.dev</ExternalLink>
          <ExternalLink href={synclane.repo} className="button" aria-label={`${synclane.name} source code on GitHub`}>Source code</ExternalLink>
        </p>
        <a className="write-up" href={articlePath(writeUp.slug)}>
          <span>I wrote down how it works, {writeUp.readingTime}</span>
          <strong>{writeUp.title}</strong>
        </a>
      </div>
    </section>
  );
}
