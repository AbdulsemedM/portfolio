import { ScrollProgress } from "@/components/ui/ScrollProgress";
import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/constants";
import { experience } from "@/data/experience";
import { synclane } from "@/data/open-source";
import { articles, articlePath } from "@/data/articles";
import {
  earlierRoles,
  resumeHeadline,
  resumeLanguages,
  resumeOpenSource,
  resumeRecognition,
  resumeSkills,
  resumeSummary,
  roleDetails,
} from "@/data/resume";

export const metadata: Metadata = {
  title: `Résumé · ${SITE.name}`,
  description: `${SITE.name}, ${resumeHeadline}. ${resumeSummary.split(". ")[0]}.`,
  alternates: { canonical: "/resume" },
};

const strip = (url: string) => url.replace(/^https?:\/\//, "").replace(/\/$/, "");

const CONTACT = [
  { label: SITE.email, href: `mailto:${SITE.email}` },
  { label: SITE.phone, href: `tel:${SITE.phone.replace(/\s/g, "")}` },
  { label: strip(SITE.url), href: SITE.url },
  { label: strip(SITE.github), href: SITE.github },
  { label: strip(SITE.linkedin).replace("www.", ""), href: SITE.linkedin },
];

// Print: plain white paper, no site chrome. Screen: the same sheet, centred.
const PRINT_CSS = `
@page { size: A4; margin: 0; }
@media print {
  html, body { background: #fff !important; }
  body::after, .no-print, body > div[aria-hidden="true"] { display: none !important; }
  .sheet { box-shadow: none !important; margin: 0 !important; }
}
`;

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-[3.8mm]">
      <h2 className="mb-[1.8mm] flex items-center gap-[2.5mm] text-[7.6pt] font-semibold uppercase tracking-[0.2em] text-[#b4532a]">
        {title}
        <span className="h-px flex-1 bg-[#e7e1da]" aria-hidden="true" />
      </h2>
      {children}
    </section>
  );
}

function Role({
  title,
  organization,
  period,
  bullets,
  also,
  note,
}: {
  title: string;
  organization: string;
  period: string;
  bullets: string[];
  also?: string;
  /** A single plain line in place of bullets, for brief roles. */
  note?: string;
}) {
  return (
    <div className="mt-[2.6mm] first:mt-0">
      <div className="flex items-baseline justify-between gap-4">
        <h3 className="text-[9.6pt] font-semibold text-[#1c1917]">
          {title}
          <span className="font-normal text-[#57534e]"> · {organization}</span>
        </h3>
        {period && <span className="shrink-0 text-[8.4pt] tabular-nums text-[#57534e]">{period.replace("Present", "present")}</span>}
      </div>
      {note && <p className="mt-[0.6mm] text-[8.8pt] leading-[1.42] text-[#292524]">{note}</p>}
      <ul className="mt-[1mm] space-y-[0.7mm] empty:hidden">
        {bullets.map((b) => (
          <li key={b} className="relative pl-[3.4mm] text-[8.8pt] leading-[1.42] text-[#292524]">
            <span className="absolute left-0 top-[0.62em] h-[1.1mm] w-[1.1mm] rounded-full bg-[#b4532a]" aria-hidden="true" />
            {b}
          </li>
        ))}
      </ul>
      {also && (
        <p className="mt-[0.8mm] pl-[3.4mm] text-[8.3pt] text-[#57534e]">
          <span className="font-medium text-[#44403c]">Also: </span>
          {also}
        </p>
      )}
    </div>
  );
}

export default function ResumePage() {
  const roles = experience.filter((e) => e.type === "work");
  const education = experience.find((e) => e.type === "education");
  const writeUp = articles[0];

  return (
    <main className="min-h-screen bg-[#1a1816] py-10 print:bg-white print:py-0">
      <ScrollProgress />
      <style dangerouslySetInnerHTML={{ __html: PRINT_CSS }} />

      <div className="no-print mx-auto mb-6 flex w-[210mm] max-w-full items-center justify-between px-4 text-sm">
        <Link href="/" className="text-muted transition-colors hover:text-accent">
          ← Portfolio
        </Link>
        <a href={SITE.resumePath} download={SITE.resumeFileName} className="btn-solid !px-5 !py-2.5">
          Download PDF
        </a>
      </div>

      <article
        className="sheet mx-auto h-[297mm] w-[210mm] overflow-hidden bg-white px-[15mm] pb-[12mm] pt-[13mm] font-sans text-[#1c1917] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)]"
        style={{ fontFeatureSettings: '"ss01", "cv11"' }}
      >
        {/* Header */}
        <header className="flex items-end justify-between gap-[8mm] border-b border-[#e7e1da] pb-[3.4mm]">
          <div>
            <h1 className="font-serif text-[27pt] leading-none tracking-tight text-[#1c1917]">
              {SITE.name}
              <span className="text-[#b4532a]">.</span>
            </h1>
            <p className="mt-[1.8mm] text-[10.5pt] font-medium text-[#44403c]">{resumeHeadline}</p>
            <p className="mt-[1.2mm] text-[8.6pt] text-[#57534e]">
              {SITE.location} · <span className="font-medium text-[#b4532a]">Open to remote or relocation</span>
            </p>
          </div>
          <ul className="shrink-0 space-y-[0.4mm] text-right text-[8.3pt] leading-[1.35] text-[#44403c]">
            {CONTACT.map((c) => (
              <li key={c.href}>
                <a href={c.href} className="hover:text-[#b4532a]">
                  {c.label}
                </a>
              </li>
            ))}
          </ul>
        </header>

        <Section title="Summary">
          <p className="text-[8.9pt] leading-[1.5] text-[#292524]">{resumeSummary}</p>
        </Section>

        <Section title="Experience">
          {roles.map((r) => {
            const detail = roleDetails[r.id];
            return (
              <Role
                key={r.id}
                title={r.title}
                organization={r.organization}
                period={r.period}
                bullets={detail?.bullets ?? r.highlights ?? []}
                also={detail?.also}
              />
            );
          })}
          {earlierRoles.map((r) => (
            <Role key={r.organization} {...r} />
          ))}
        </Section>

        <Section title="Open source">
          <div className="flex items-baseline justify-between gap-4">
            <h3 className="text-[9.6pt] font-semibold">
              {synclane.name}
              <span className="font-normal text-[#57534e]"> · offline-first sync engine for Flutter</span>
            </h3>
            <span className="shrink-0 text-[8.4pt] text-[#57534e]">
              <a href={synclane.pub} className="hover:text-[#b4532a]">pub.dev/packages/synclane</a>
            </span>
          </div>
          <p className="mt-[0.6mm] text-[8.3pt] text-[#57534e]">
            {synclane.metrics.map((m) => `${m.value} ${m.label}`).join(" · ")} · Write-up:{" "}
            <a href={`${SITE.url}${articlePath(writeUp.slug)}`} className="text-[#b4532a]">
              {writeUp.title}
            </a>
          </p>
          <ul className="mt-[1mm] space-y-[0.7mm]">
            {resumeOpenSource.bullets.map((b) => (
              <li key={b} className="relative pl-[3.4mm] text-[8.8pt] leading-[1.42] text-[#292524]">
                <span className="absolute left-0 top-[0.62em] h-[1.1mm] w-[1.1mm] rounded-full bg-[#b4532a]" aria-hidden="true" />
                {b}
              </li>
            ))}
          </ul>
        </Section>

        <Section title="Skills">
          <dl className="grid grid-cols-[21mm_1fr_21mm_1fr] gap-x-[3mm] gap-y-[0.7mm] text-[8.6pt] leading-[1.4]">
            {resumeSkills.map((s) => (
              <div key={s.label} className="contents">
                <dt className="font-semibold text-[#44403c]">{s.label}</dt>
                <dd className="text-[#292524]">{s.items}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <div className="grid grid-cols-2 gap-x-[8mm]">
          <Section title="Education">
            {education && (
              <p className="text-[8.8pt] leading-[1.45]">
                <span className="font-semibold">{education.title}</span>
                <br />
                <span className="text-[#57534e]">
                  {education.organization} · {education.period}
                </span>
              </p>
            )}
            <p className="mt-[1.6mm] text-[8.6pt] text-[#292524]">
              <span className="font-semibold text-[#44403c]">Languages: </span>
              {resumeLanguages}
            </p>
          </Section>
          <Section title="Recognition">
            <ul className="space-y-[0.5mm]">
              {resumeRecognition.map((r) => (
                <li key={r} className="text-[8.6pt] leading-[1.4] text-[#292524]">
                  {r}
                </li>
              ))}
            </ul>
          </Section>
        </div>
      </article>
    </main>
  );
}
