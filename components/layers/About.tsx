import { experience } from "@/data/experience";
import { earlierRoles, resumeRecognition, resumeSkills } from "@/data/resume";

const MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];
const today = new Date();
const NOW = today.getFullYear() + today.getMonth() / 12;
const FROM = 2017;

/** "Sep 2023 – Present" or "2017 – 2022", as positions on the year line (0 to 1). */
function span(period: string) {
  const read = (s: string, end: boolean) => {
    if (/present/i.test(s)) return NOW;
    const year = Number(s.match(/\d{4}/)![0]), month = MONTHS.indexOf(s.trim().slice(0, 3).toLowerCase());
    return month < 0 ? year + (end ? 1 : 0) : year + month / 12;
  };
  const [a, b] = period.split("–");
  const at = (y: number) => (y - FROM) / (NOW - FROM);
  return { from: at(read(a, false)), to: at(read(b, true)) };
}

/** What each one amounts to. Titles, organisations and dates come from data/experience.ts. */
const SAID: Record<string, string> = {
  meri: "I lead six engineers across mobile, web and backend. We brought in code review and automatic releases, and getting a change out went from days to under an hour.",
  cbo: "Seven products so far, across banking, Islamic finance and savings. I built Merchant Nation Command alone, and more than 200 field staff use it.",
  hudhud: "Five apps for shopping, schools and delivery, with payments that handle thousands of orders a month.",
  education: "Software engineering, embedded systems and computer architecture.",
};

const YEARS = Array.from({ length: Math.floor(NOW) - FROM + 1 }, (_, i) => FROM + i);

export function About() {
  const before = earlierRoles[0];
  return (
    <section id="about" className="about" aria-labelledby="about-heading">
      <div className="section-top">
        <h2 id="about-heading">And the person who makes them.</h2>
      </div>

      <div className="about-words">
        <p>
          I&apos;ve been shipping software for more than four years. I treat a product as mine, from the data model to the
          store listing to the incident at 2 a.m.
        </p>
        <p>
          I look for the simplest design that will survive real users and real payments. These days I do that in three
          places at once, each one added on top of the last.
        </p>
      </div>

      <div className="career">
        <p className="years" aria-hidden="true">
          {YEARS.map((y) => <span key={y} style={{ left: `${((y - FROM) / (NOW - FROM)) * 100}%` }}>{y}</span>)}
        </p>
        <ol>
          {experience.map((e) => {
            const s = span(e.period);
            return (
              <li key={e.id}>
                <div>
                  <h3>{e.organization}</h3>
                  <p className="role">{e.title}<span>{e.period}</span></p>
                  <p className="role-text">{SAID[e.id]}</p>
                </div>
                <div className="bar" aria-hidden="true">
                  <i data-past={s.to < 1} style={{ left: `${s.from * 100}%`, width: `${(s.to - s.from) * 100}%` }} />
                </div>
              </li>
            );
          })}
        </ol>
      </div>

      <div className="about-more">
        <div>
          <h3>Along the way</h3>
          <ul>
            <li>{before.title} at {before.organization}, on apps for sending money home</li>
            {resumeRecognition.map((r) => <li key={r}>{r}</li>)}
          </ul>
        </div>
        <div>
          <h3>What I work with</h3>
          <dl>{resumeSkills.map((s) => <div key={s.label}><dt>{s.label}</dt><dd>{s.items}</dd></div>)}</dl>
        </div>
      </div>
    </section>
  );
}
