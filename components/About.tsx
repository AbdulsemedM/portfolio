import { SITE, SECTION_IDS } from "@/lib/constants";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollWords } from "@/components/ui/ScrollWords";
import { RotatingBadge } from "@/components/ui/RotatingBadge";
import { LocalTime } from "@/components/ui/LocalTime";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

const PRINCIPLES = [
  {
    title: "Ownership",
    body: "I treat the product as mine — from the data model to the app-store listing to the 2 a.m. incident.",
  },
  {
    title: "Pragmatism",
    body: "The simplest architecture that will survive real users, real payments and real growth.",
  },
  {
    title: "Craft",
    body: "Interfaces that feel considered, code the next engineer is glad to inherit.",
  },
];

const FACTS: { label: string; value: React.ReactNode }[] = [
  {
    label: "Based in",
    value: (
      <>
        {SITE.location}
        <LocalTime className="mt-0.5 block font-mono text-xs text-muted" />
      </>
    ),
  },
  { label: "Focus", value: "Fintech · Commerce · Education · Logistics" },
  { label: "Stack", value: "Flutter · Next.js · Node.js · Postgres" },
  {
    label: "Status",
    value: (
      <span className="inline-flex items-center gap-2 text-accent">
        <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-accent" />
        Open to co-founding
      </span>
    ),
  },
];

export function About() {
  return (
    <section
      id={SECTION_IDS.about}
      className="relative py-24 md:py-36"
      aria-labelledby="about-heading"
    >
      <div
        className="pointer-events-none absolute left-0 top-1/3 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(229,132,79,0.1),transparent_65%)]"
        aria-hidden="true"
      />

      <div className="container-page relative">
        <SectionHeading
          id="about-heading"
          index="01"
          eyebrow="About"
          title="Engineer by trade,"
          emphasis="founder by intent."
        />

        <div className="grid gap-14 lg:grid-cols-12 lg:gap-8">
          <FadeIn className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <SpotlightCard className="overflow-visible rounded-sm border border-line bg-surface/60 p-6 backdrop-blur-sm md:p-8">
                <div className="flex items-start justify-between gap-6">
                  <div>
                    <p className="label">Field notes</p>
                    <p className="mt-3 font-serif text-4xl leading-none">
                      {SITE.firstName}
                      <span className="text-accent">.</span>
                    </p>
                    <p className="mt-2 text-sm text-muted">{SITE.shortTitle}</p>
                  </div>
                  <a
                    href="#contact"
                    className="group -mr-1 -mt-1 shrink-0 lg:-mr-12 lg:-mt-12"
                    aria-label="Jump to contact"
                    data-cursor="Talk"
                  >
                    <RotatingBadge
                      text="Open to co-founding ✦ Addis Ababa ✦ "
                      center="↘"
                      className="h-24 w-24 md:h-32 md:w-32"
                    />
                  </a>
                </div>

                <dl className="mt-8 border-t border-line">
                  {FACTS.map((fact) => (
                    <div key={fact.label} className="grid grid-cols-3 gap-4 border-b border-line py-4 last:border-b-0 last:pb-0">
                      <dt className="label pt-0.5">{fact.label}</dt>
                      <dd className="col-span-2 text-[15px] leading-snug">{fact.value}</dd>
                    </div>
                  ))}
                </dl>
              </SpotlightCard>
            </div>
          </FadeIn>

          <div className="lg:col-span-7 lg:col-start-6">
            <ScrollWords
              className="text-balance font-serif text-3xl leading-[1.2] text-foreground md:text-[2.6rem]"
              segments={[
                { text: "I help teams turn ambitious ideas into reliable products — and I'm looking for the" },
                { text: "right problem", accent: true },
                { text: "to build a company around." },
              ]}
            />

            <FadeIn delay={0.1} className="mt-10 grid gap-6 text-lg leading-relaxed text-muted md:grid-cols-2">
              <p>
                Over four years I&apos;ve shipped banking platforms for the{" "}
                <span className="text-foreground">Cooperative Bank of Oromia</span>, consumer
                apps with <span className="text-accent">50K+ downloads</span>, a digital home for
                Ethiopia&apos;s Zakat &amp; Awqaf Commission, and logistics systems that move real
                parcels across Addis Ababa.
              </p>
              <p>
                I work end-to-end — architecture, implementation, deployment and
                iteration — and communicate like a partner, not a ticket-taker.
                Fast, but never at the expense of work that holds up.
              </p>
            </FadeIn>

            <dl className="mt-14 border-t border-line">
              {PRINCIPLES.map((p, i) => (
                <FadeIn
                  key={p.title}
                  delay={0.1 + i * 0.08}
                  className="group relative grid gap-2 overflow-hidden border-b border-line py-6 sm:grid-cols-12 sm:gap-6"
                >
                  <span
                    className="pointer-events-none absolute inset-0 origin-left scale-x-0 bg-gradient-to-r from-accent/[0.08] to-transparent transition-transform duration-700 ease-out-expo group-hover:scale-x-100"
                    aria-hidden="true"
                  />
                  <dt className="relative flex items-baseline gap-3 sm:col-span-4">
                    <span className="font-mono text-xs text-subtle transition-colors duration-300 group-hover:text-accent">
                      0{i + 1}
                    </span>
                    <span className="font-serif text-2xl transition-transform duration-500 ease-out-expo group-hover:translate-x-1.5">
                      {p.title}
                    </span>
                  </dt>
                  <dd className="relative text-muted transition-colors duration-500 group-hover:text-foreground/90 sm:col-span-8 sm:pt-1.5">
                    {p.body}
                  </dd>
                </FadeIn>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
