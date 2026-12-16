import Image from "next/image";
import { sites } from "@/data/showcase";
import { projects } from "@/data/projects";
import { ExternalLink } from "@/components/ui/ExternalLink";

export function Sites() {
  return (
    <section className="sites" aria-labelledby="sites-heading">
      <h2 id="sites-heading">And the bigger screens.</h2>
      {sites.map((s) => {
        const p = projects.find((x) => x.id === s.id)!;
        return (
          <article key={s.id} className="site">
            <div className="pane">
              <Image src={p.media!.web!} alt={s.alt} width={1280} height={800} sizes="(max-width: 899px) 92vw, 80vw" />
            </div>
            <div className="site-words">
              <h3>{p.title}</h3>
              <div>
                <p className="app-line">{s.line}</p>
                {s.fact && <p className="fact">{s.fact}</p>}
                <p className="for">Made at {p.companyLabel}</p>
                <p className="actions">
                  {p.links.map((l) => (
                    <ExternalLink key={l.url} href={l.url} className="button" aria-label={`${p.title}: ${l.label}`}>
                      {l.label}
                    </ExternalLink>
                  ))}
                </p>
              </div>
            </div>
          </article>
        );
      })}
    </section>
  );
}
