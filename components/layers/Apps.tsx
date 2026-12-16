import Image from "next/image";
import { apps } from "@/data/showcase";
import { projects } from "@/data/projects";
import { ExternalLink } from "@/components/ui/ExternalLink";

export function Apps() {
  return (
    <section id="work" aria-labelledby="work-heading">
      <div className="first-layer">
        <h2 id="work-heading">First, the screen.</h2>
        <p className="lead">It&apos;s the part people judge. Here are four of the apps I&apos;ve shipped.</p>
      </div>
      {apps.map((a) => {
        const p = projects.find((x) => x.id === a.id)!;
        return (
          <article key={a.id} className="app" data-app>
            <div className="app-words">
              <h3>{p.title}</h3>
              <p className="app-line">{a.line}</p>
              {a.fact && <p className="fact">{a.fact}</p>}
              <p className="for">Made at {p.companyLabel}</p>
              <p className="actions">
                {p.links.filter((l) => l.label !== "GitHub").map((l) => (
                  <ExternalLink key={l.url} href={l.url} className="button" aria-label={`${p.title}: ${l.label}`}>
                    {l.label}
                  </ExternalLink>
                ))}
              </p>
            </div>
            <div className="app-phones">
              {a.screens.slice(0, 2).map((src, i) => (
                <span key={src} className="flat-phone">
                  <Image src={src} alt={i ? "" : a.alt} width={640} height={1363} sizes="(max-width: 899px) 60vw, 1px" />
                </span>
              ))}
            </div>
          </article>
        );
      })}
    </section>
  );
}
