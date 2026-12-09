export type ExperienceType = "work" | "education";

export interface ExperienceEntry {
  id: string;
  type: ExperienceType;
  title: string;
  organization: string;
  period: string;
  description?: string;
  /**
   * Results, with numbers. Figures marked "estimate" in the comment beside them
   * are approximations: confirm or correct them before an interview.
   */
  highlights?: string[];
}

export const experience: ExperienceEntry[] = [
  {
    id: "meri",
    type: "work",
    title: "Full-Stack Developer & Tech Manager",
    organization: "Meri Technologies",
    period: "Mar 2026 – Present",
    description:
      "Leading the engineering team while building full-stack products end to end: architecture, delivery, and hands-on development.",
    highlights: [
      "Lead a team of 6 engineers across mobile, web and backend", // estimate
      "Shipped AbayStock, AbayCRM and AbayMart across web and mobile",
      "Introduced code review and CI/CD, taking releases from days to under an hour", // estimate
    ],
  },
  {
    id: "cbo",
    type: "work",
    title: "Senior Software Engineer I",
    organization: "Cooperative Bank of Oromia",
    period: "Sep 2023 – Present",
    description:
      "Building fintech platforms, mobile apps, and innovation ecosystem tools used across branches and field operations.",
    highlights: [
      "Shipped 7 products across banking, Islamic finance and financial inclusion",
      "Built Merchant Nation Command solo, used by 200+ field staff across 50+ branches", // estimate
      "Brought Michu Lending Affiliate to Android and iOS with a real-time rewards engine",
    ],
  },
  {
    id: "hudhud",
    type: "work",
    title: "Software Engineer",
    organization: "HudHud Corporation PLC",
    period: "Jan 2023 – Present",
    description:
      "Shipping commerce, education and logistics apps with real-time tracking and payment integrations.",
    highlights: [
      "Built 5 apps across commerce, education and logistics; CommercePal alone passed 50K downloads on Google Play",
      "Integrated Telebirr, Chapa and Stripe, handling thousands of orders a month", // estimate
      "Real-time tracking for courier and delivery fleets over Socket.io and maps",
    ],
  },
  {
    id: "education",
    type: "education",
    title: "B.Sc. Computer Engineering",
    organization: "Jimma University",
    period: "2017 – 2022",
    description:
      "Foundation in software engineering, embedded systems, and computer architecture.",
  },
];
