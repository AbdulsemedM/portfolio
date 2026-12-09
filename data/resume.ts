/**
 * Résumé-only content. Titles, organisations, dates, contact details, SyncLane
 * figures and headline stats come from the shared data files, so the résumé,
 * the site and the GitHub profile can't disagree on facts.
 *
 * Bullets follow "did what → with what → result". Figures marked "estimate"
 * are approximations to confirm.
 */

export const resumeHeadline = "Senior Software Engineer · Mobile & Full-Stack";

export const resumeSummary =
  "Senior engineer and tech manager with 4+ years shipping production software for banking, commerce, education and logistics: 17 live products, 70K+ app downloads. I lead an engineering team at Meri Technologies, build banking and Islamic-finance platforms at the Cooperative Bank of Oromia, and author SyncLane, an open-source sync engine for Flutter. I work end to end across Flutter, Next.js, Node.js, Go, Spring Boot and PostgreSQL.";

export interface RoleDetail {
  bullets: string[];
  /** One line of smaller work, shown after the bullets. */
  also?: string;
}

/** Keyed by the `id` in data/experience.ts. */
export const roleDetails: Record<string, RoleDetail> = {
  meri: {
    bullets: [
      "Lead a team of 6 engineers across mobile, web and backend: architecture, code review, planning and delivery.", // estimate: team size
      "Shipped AbayStock, a multi-vendor inventory platform with live stock across warehouses and barcode workflows, and AbayCRM, a bilingual multi-tenant CRM with a public REST API and webhooks (Next.js, TypeScript, PostgreSQL).",
      "Shipped AbayMart, a Flutter shopping app with Telebirr payments, live order tracking and in-app chat.",
      "Introduced code review and CI/CD, taking releases from days to under an hour.", // estimate
    ],
  },
  cbo: {
    bullets: [
      "Built the TAS Corporate Portal, a multi-tenant platform where companies approve loans, FX, transfers and RTGS under a maker-checker signatory matrix; its Spring Boot core isolates tenant data and routes approved requests to core banking.",
      "Architected a modular Flutter super-app (Riverpod, GoRouter, clean architecture) hosting mini-apps with role-based UI.",
      "Built Merchant Nation Command solo, a field-operations platform (Next.js, Node.js, PostgreSQL on AWS) used by 200+ field staff across 50+ branches.", // estimate: usage
      "Delivered Islamic finance: Michu-Mizan MSME financing (Murabaha, Musharakah) and the Zakat & Awqaf hub, with QR zakat payment and waqf giving in 5 languages.",
    ],
    also: "VSLA savings app (offline-first) · Michu Lending Affiliate (Android, iOS) · Cooperatives Management System · DxValley",
  },
  hudhud: {
    bullets: [
      "Built CommercePal, a B2B and B2C commerce app (Flutter, Bloc, Firebase, Stripe) with 50K+ downloads on Google Play.",
      "Built HudHud Campus (QR-verified attendance, fee payments), Hudhud Delivery customer and driver apps, and the HudHud Express courier app with real-time status over Socket.io.",
      "Replaced third-party services with in-house ones: Google and Facebook sign-in over custom OAuth, and a WebSocket push service instead of Firebase or OneSignal.",
    ],
  },
};

/** Earlier roles that aren't on the site's timeline. */
export const earlierRoles = [
  {
    title: "Software Engineer",
    organization: "FastPayET",
    period: "", // add dates
    bullets: [] as string[],
    note: "Features across several remittance apps, from development to end-user flows.",
  },
];

export const resumeOpenSource = {
  bullets: [
    "Designed and published 6 packages delivering offline writes at least once without duplicates: transactional outbox, atomic leases with revision checks, back-off with jitter and idempotency keys.",
    "320 automated tests, including a storage contract suite and end-to-end tests against a real HTTP backend.",
  ],
};

export const resumeSkills: { label: string; items: string }[] = [
  { label: "Mobile", items: "Flutter, Dart, Riverpod, Bloc, GoRouter, Drift" },
  { label: "Web", items: "Next.js, React, TypeScript, Angular, Vue" },
  { label: "Backend", items: "Node.js, NestJS, Go, Spring Boot, Python" },
  { label: "Data & cloud", items: "PostgreSQL, MongoDB, AWS, Docker" },
  { label: "Payments", items: "Telebirr, Chapa, Stripe, PayPal" },
  { label: "Practice", items: "Multi-tenant, offline-first, real-time, CI/CD" },
];

export const resumeRecognition = [
  "Winner, final-year project, Jimma University",
  "2nd place, Jimma Institute of Technology finals",
  "Winning team, Hack into Bright Ethiopia",
];

export const resumeLanguages = "English (fluent), Amharic (native), Oromiffaa";
