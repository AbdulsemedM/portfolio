import { SEO, SITE } from "@/lib/constants";
import { experience } from "@/data/experience";
import { projects } from "@/data/projects";
import { techStack } from "@/data/tech-stack";
import { synclane } from "@/data/open-source";

const abs = (path: string) => `${SITE.url}${path}`;

const PERSON_ID = abs("/#person");
const WEBSITE_ID = abs("/#website");

/** One JSON-LD graph: the site, the profile page, the person, and their shipped work. */
export function buildStructuredData() {
  const currentRoles = experience.filter((e) => e.type === "work" && /present/i.test(e.period));
  const education = experience.find((e) => e.type === "education");

  const person = {
    "@type": "Person",
    "@id": PERSON_ID,
    name: SITE.name,
    givenName: SITE.firstName,
    familyName: SITE.name.split(" ").slice(1).join(" "),
    url: SITE.url,
    image: abs("/opengraph-image.png"),
    jobTitle: SITE.title,
    description: SEO.description,
    email: `mailto:${SITE.email}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Addis Ababa",
      addressCountry: "ET",
    },
    worksFor: currentRoles.map((r) => ({ "@type": "Organization", name: r.organization })),
    hasOccupation: currentRoles.map((r) => ({
      "@type": "Occupation",
      name: r.title,
      occupationLocation: { "@type": "City", name: "Addis Ababa" },
    })),
    ...(education && {
      alumniOf: { "@type": "CollegeOrUniversity", name: education.organization },
    }),
    knowsAbout: [
      ...techStack.flatMap((c) => c.items.map((i) => i.name)),
      "Full-stack development",
      "Mobile app development",
      "Payment integrations",
      "Fintech",
      "Engineering management",
      "Offline-first synchronization",
      "Open-source library design",
    ],
    sameAs: [SITE.github, SITE.linkedin],
  };

  const work = {
    "@type": "ItemList",
    "@id": abs("/#work"),
    name: `Products built by ${SITE.name}`,
    itemListElement: projects.map((p, i) => {
      const image = p.media?.shots?.[0] ?? p.media?.web ?? p.media?.icon ?? p.media?.logo;
      return {
        "@type": "ListItem",
        position: i + 1,
        item: {
          "@type": "CreativeWork",
          name: p.title,
          description: p.description,
          ...(p.links[0] && { url: p.links[0].url }),
          ...(image && { image: abs(image) }),
          keywords: p.tags.join(", "),
          creator: { "@id": PERSON_ID },
          ...(p.company !== "other" && {
            sourceOrganization: { "@type": "Organization", name: p.companyLabel },
          }),
        },
      };
    }),
  };

  const library = {
    "@type": "SoftwareSourceCode",
    "@id": abs("/#synclane"),
    name: synclane.name,
    description: synclane.description,
    codeRepository: synclane.repo,
    url: synclane.pub,
    programmingLanguage: "Dart",
    runtimePlatform: "Flutter",
    license: "https://opensource.org/licenses/MIT",
    version: synclane.version,
    author: { "@id": PERSON_ID },
    keywords: "Flutter, Dart, offline-first, sync, outbox, Drift, Dio",
  };

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: SITE.url,
        name: SITE.name,
        description: SEO.description,
        inLanguage: "en",
        publisher: { "@id": PERSON_ID },
      },
      {
        "@type": "ProfilePage",
        "@id": abs("/#profile"),
        url: SITE.url,
        name: SEO.title,
        isPartOf: { "@id": WEBSITE_ID },
        mainEntity: { "@id": PERSON_ID },
        hasPart: [{ "@id": abs("/#work") }, { "@id": abs("/#synclane") }],
        inLanguage: "en",
      },
      person,
      work,
      library,
    ],
  };
}
