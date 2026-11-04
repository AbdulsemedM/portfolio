import { ExternalLink } from "@/components/ui/ExternalLink";
import { LocalTime } from "@/components/ui/LocalTime";
import { FooterWordmark } from "@/components/ui/FooterWordmark";
import { SITE } from "@/lib/constants";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-line pt-14">
      <div className="container-page grid gap-8 text-sm text-muted md:grid-cols-12">
        <p className="md:col-span-4">
          &copy; {year} {SITE.name}
          <br />
          <span className="text-subtle">Designed &amp; built in Addis Ababa <span className="text-accent">✦</span></span>
        </p>
        <p className="md:col-span-3">
          <span className="label block">Local time</span>
          <LocalTime className="mt-1 block text-foreground" />
        </p>
        <ul className="flex gap-6 md:col-span-5 md:justify-end">
          <li>
            <ExternalLink href={SITE.github} className="link-underline hover:text-accent">
              GitHub
            </ExternalLink>
          </li>
          <li>
            <ExternalLink href={SITE.linkedin} className="link-underline hover:text-accent">
              LinkedIn
            </ExternalLink>
          </li>
          <li>
            <a href="#top" className="link-underline hover:text-accent">
              Back to top ↑
            </a>
          </li>
        </ul>
      </div>

      <FooterWordmark text={SITE.firstName} />
    </footer>
  );
}
