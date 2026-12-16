import { SITE } from "@/lib/constants";

const LAYERS = [
  ["The screen", "What people touch"],
  ["The logic", "What decides, retries and recovers"],
  ["The data", "What has to be right every time"],
];

export function Opening() {
  return (
    <section id="top" className="opening" data-opening aria-label="Introduction">
      <div className="opening-words">
        <h1 className="arrive">I build every layer of it.</h1>
        <p className="lead arrive">
          I&apos;m {SITE.name}, a senior software engineer. Banking, shopping and delivery products, made whole: the
          screen, the logic and the data underneath.
        </p>
        <p className="actions arrive">
          <a className="button button-solid" href="#work">See the work</a>
          <a className="button" href={`mailto:${SITE.email}`}>Contact me</a>
        </p>
      </div>
      <div aria-hidden="true">
        {LAYERS.map(([name, what]) => (
          <p key={name} className="tag" data-tag data-on="false"><i /><b>{name}</b><span>{what}</span></p>
        ))}
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="opening-still" src="/images/layers-still.webp" alt="" width={1100} height={1100} loading="lazy" />
    </section>
  );
}
