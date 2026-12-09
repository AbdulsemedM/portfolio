export type CompanyId = "cbo" | "hudhud" | "meri" | "other";

export interface ProjectLink {
  label: string;
  url: string;
}

export interface ProjectMedia {
  /** Square app icon. */
  icon?: string;
  /** Wide logo, shown on a light tile when there is no icon. */
  logo?: string;
  /** Portrait screenshots (store tiles or raw screens). */
  shots?: string[];
  /** 16:10 capture of the live website. */
  web?: string;
  /** Brand colour used for glows behind the media. */
  tint: string;
}

export interface Project {
  id: string;
  title: string;
  company: CompanyId;
  companyLabel: string;
  description: string;
  tags: string[];
  links: ProjectLink[];
  /** Shown in the large showcase above the list. */
  featured?: boolean;
  badge?: string;
  media?: ProjectMedia;
}

const P = "/images/projects";

const media: Record<string, ProjectMedia> = {
  "hudhud-campus": {
    icon: `${P}/hudhud-campus-icon.webp`,
    shots: [1, 2, 3, 4].map((n) => `${P}/hudhud-campus-${n}.webp`),
    tint: "#4b1a9e",
  },
  ezac: {
    icon: `${P}/ezac-icon.webp`,
    web: `${P}/ezac-web.webp`,
    tint: "#0b6b4f",
  },
  "angler-trading": {
    icon: `${P}/angler-trading-icon.webp`,
    web: `${P}/angler-trading-web.webp`,
    tint: "#4caf2a",
  },
  "merchant-nation": { web: `${P}/merchant-nation-web.webp`, tint: "#1d6fe0" },
  "michu-mizan": { logo: `${P}/michu-mizan-logo.webp`, web: `${P}/michu-mizan-web.webp`, tint: "#13a3e3" },
  vsla: { logo: `${P}/vsla-logo.webp`, tint: "#e5844f" },
  commercepal: {
    icon: `${P}/commercepal-icon.webp`,
    shots: [1, 2, 3].map((n) => `${P}/commercepal-${n}.webp`),
    tint: "#8a1252",
  },
  "hudhud-express": {
    icon: `${P}/hudhud-express-icon.webp`,
    shots: [1, 2, 3].map((n) => `${P}/hudhud-express-${n}.webp`),
    tint: "#e8600f",
  },
  abaymart: {
    icon: `${P}/abaymart-icon.webp`,
    shots: [1, 2, 3].map((n) => `${P}/abaymart-${n}.webp`),
    tint: "#0b7a3e",
  },
  abaystock: { web: `${P}/abaystock-web.webp`, tint: "#1b8a3f" },
  abaycrm: { web: `${P}/abaycrm-web.webp`, tint: "#1b8a3f" },
  "hudhud-delivery": {
    icon: `${P}/hudhud-delivery-icon.webp`,
    shots: [1, 2, 3].map((n) => `${P}/hudhud-delivery-${n}.webp`),
    tint: "#8b78e6",
  },
  "hudhud-delivery-driver": {
    icon: `${P}/hudhud-driver-icon.webp`,
    shots: [1, 2, 3, 4].map((n) => `${P}/hudhud-driver-${n}.webp`),
    tint: "#5a54b0",
  },
  "tina-driver": { icon: `${P}/tina-driver-icon.webp`, tint: "#f5b400" },
  iseey: {
    icon: `${P}/iseey-icon.webp`,
    shots: [1, 2, 3].map((n) => `${P}/iseey-${n}.webp`),
    tint: "#c2410c",
  },
};

const list: Omit<Project, "media">[] = [
  {
    id: "hudhud-campus",
    title: "HudHud Campus",
    company: "hudhud",
    companyLabel: "HudHud Corporation PLC",
    description:
      "School management platform that connects parents, students, teachers and admins in one app, with QR and location-verified attendance, marks, homework, timetables, online classes, notices, and in-app fee payments with a school wallet.",
    tags: ["Flutter", "Firebase", "Push Notifications", "QR", "Payments"],
    links: [
      {
        label: "Google Play",
        url: "https://play.google.com/store/apps/details?id=com.hudhud.campus",
      },
    ],
    badge: "New",
  },
  {
    id: "ezac",
    title: "Zakat & Awqaf",
    company: "cbo",
    companyLabel: "Ethiopian Zakat & Awqaf Commission",
    description:
      "Ethiopia's digital home for Zakat and Waqf. Calculate zakat with precision, give to verified causes, endow money or land waqf, and follow the impact transparently. Mobile app in Amharic, Afaan Oromo, Somali, Arabic and English.",
    tags: ["Flutter", "Bloc", "Payments", "Maps", "5 Languages"],
    links: [{ label: "Visit Site", url: "https://ezaac.com/" }],
    badge: "New",
  },
  {
    id: "merchant-nation",
    title: "Merchant Nation Command",
    company: "cbo",
    companyLabel: "Cooperative Bank of Oromia",
    description:
      "Full-stack field operations and branch management platform. Solo build with Next.js frontend, Node.js backend, and full cloud deployment.",
    tags: ["Next.js", "Node.js", "TypeScript", "AWS", "PostgreSQL"],
    links: [
      {
        label: "Live Demo",
        url: "https://merchant-nation-2omx.vercel.app",
      },
    ],
  },
  {
    id: "dxvalley",
    title: "DxValley",
    company: "cbo",
    companyLabel: "Cooperative Bank of Oromia",
    description:
      "Innovation and startup ecosystem platform powered by Cooperative Bank of Oromia, connecting entrepreneurs with resources and mentorship.",
    tags: ["Next.js", "React", "Node.js", "PostgreSQL"],
    links: [{ label: "Visit Site", url: "https://dxvalley.com" }],
  },
  {
    id: "cooperatives",
    title: "Bank Cooperatives Management System",
    company: "cbo",
    companyLabel: "Cooperative Bank of Oromia",
    description:
      "Web platform for managing member finances, loans, and communications across local cooperatives, all in one secure place.",
    tags: ["React", "Next.js", "Firebase", "TailwindCSS"],
    links: [
      {
        label: "Innovation Hub",
        url: "https://dxvalley.com/innovationhub",
      },
      {
        label: "GitHub",
        url: "https://github.com/AbdulsemedM/Cooperatives-Management-system",
      },
    ],
  },
  {
    id: "michu-affiliate",
    title: "Michu Lending Affiliate App",
    company: "cbo",
    companyLabel: "Cooperative Bank of Oromia",
    description:
      "Flutter mobile app with a rewards engine for loan referrals and real-time points redemption. Live on Android and iOS.",
    tags: ["Flutter", "Dart", "Firebase", "REST API"],
    links: [],
  },
  {
    id: "vsla",
    title: "VSLA Mobile App",
    company: "cbo",
    companyLabel: "Cooperative Bank of Oromia",
    description:
      "Empowers rural communities with structured savings, loan access, and financial literacy. Member ledger, meetings, and secure loan applications.",
    tags: ["Flutter", "Dart", "Firebase", "Spring Boot", "React"],
    links: [
      {
        label: "Innovation Hub",
        url: "https://dxvalley.com/innovationhub",
      },
      {
        label: "GitHub",
        url: "https://github.com/AbdulsemedM/Saving-Agency",
      },
    ],
  },
  {
    id: "michu-mizan",
    title: "Michu-Mizan",
    company: "cbo",
    companyLabel: "Cooperative Bank of Oromia",
    description:
      "Interest-free, Sharia-compliant financing solutions for Micro, Small, and Medium Enterprises (MSMEs) to support ethical business growth.",
    tags: ["Flutter", "Dart", "Firebase", "Stripe"],
    links: [
      { label: "Website", url: "https://michumizan.com/en" },
      {
        label: "GitHub",
        url: "https://github.com/AbdulsemedM/Is-Fin",
      },
    ],
  },
  {
    id: "commercepal",
    title: "CommercePal",
    company: "hudhud",
    companyLabel: "HudHud Corporation PLC",
    description:
      "Full-featured B2B and B2C e-commerce app with 50K+ downloads on Google Play.",
    tags: ["Flutter", "Firebase", "Stripe", "Bloc"],
    links: [
      {
        label: "Google Play",
        url: "https://play.google.com/store/apps/details?id=com.commercepal.commercepal",
      },
      {
        label: "GitHub",
        url: "https://github.com/AbdulsemedM/Com-Cus",
      },
    ],
  },
  {
    id: "hudhud-express",
    title: "HudHud Express",
    company: "hudhud",
    companyLabel: "HudHud Corporation PLC",
    description:
      "Smart logistics and courier management app. Efficiently manage shipments, track deliveries, scan barcodes, and update order statuses in real time.",
    tags: ["Flutter", "Firebase", "Socket.io", "Stripe"],
    links: [
      {
        label: "Google Play",
        url: "https://play.google.com/store/apps/details?id=com.hudhud.courier",
      },
      {
        label: "GitHub",
        url: "https://github.com/AbdulsemedM/Courier-App",
      },
    ],
  },
  {
    id: "abaymart",
    title: "AbayMart",
    company: "meri",
    companyLabel: "Meri Technologies PLC",
    description:
      "Customer shopping app with Telebirr payments, order tracking, and in-app chat.",
    tags: ["Flutter", "Firebase", "Telebirr", "Node.js"],
    links: [
      { label: "Website", url: "https://abbaymart.com" },
      {
        label: "Google Play",
        url: "https://play.google.com/store/apps/details?id=com.abaymart.user",
      },
    ],
  },
  {
    id: "angler-trading",
    title: "Angler Trading",
    company: "other",
    companyLabel: "Angler Trading PLC",
    description:
      "Corporate site for an Addis Ababa trading house exporting Ethiopian fresh produce and pulses across the Horn of Africa and beyond, with sector pages, an interactive trade-lane network, and quote requests.",
    tags: ["Next.js", "React", "TailwindCSS", "SEO", "Dark Mode"],
    links: [{ label: "Visit Site", url: "https://anglertrading.com/" }],
    badge: "New",
  },
  {
    id: "abaystock",
    title: "AbayStock",
    company: "meri",
    companyLabel: "Meri Technologies PLC",
    description:
      "Multi-vendor inventory platform with live SKU visibility across warehouses, role-based access, barcode workflows, and purchase-to-fulfillment stock tracking.",
    tags: ["Next.js", "TypeScript", "PostgreSQL", "Inventory"],
    links: [{ label: "Visit Site", url: "https://abbaystock.com/" }],
  },
  {
    id: "abaycrm",
    title: "AbayCRM",
    company: "meri",
    companyLabel: "Meri Technologies PLC",
    description:
      "Bilingual (Amharic/English) CRM for Ethiopian retail and e-commerce teams. Unifies online, app, showroom, and phone orders into one customer profile with sales pipelines, follow-ups, and a public REST API with webhooks.",
    tags: ["PostgreSQL", "Multi-tenant", "REST API", "Webhooks"],
    links: [{ label: "Visit Site", url: "https://abbaycrm.com/" }],
  },
  {
    id: "hudhud-delivery",
    title: "Hudhud Delivery",
    company: "hudhud",
    companyLabel: "HudHud Corporation PLC",
    description:
      "On-demand food and parcel delivery app that connects customers with nearby verified drivers, real-time tracking, and affordable 24/7 service.",
    tags: ["Flutter", "Firebase", "Maps", "Real-time"],
    links: [
      {
        label: "App Store",
        url: "https://apps.apple.com/us/app/hudhud-delivery/id1588025471",
      },
    ],
  },
  {
    id: "hudhud-delivery-driver",
    title: "Hudhud Delivery Driver",
    company: "hudhud",
    companyLabel: "HudHud Corporation PLC",
    description:
      "Driver-side companion app for accepting delivery jobs, navigating to customers, and managing food and parcel orders in real time.",
    tags: ["Flutter", "Firebase", "Maps", "Real-time"],
    links: [
      {
        label: "App Store",
        url: "https://apps.apple.com/us/app/hudhud-delivery-driver/id1588025482",
      },
    ],
  },
  {
    id: "tina-driver",
    title: "Tina Driver",
    company: "other",
    companyLabel: "Tina Mart",
    description:
      "Official in-house delivery app for Tina Mart drivers to manage assigned orders, routing, and delivery status updates in real time.",
    tags: ["Flutter", "Firebase", "GitHub Actions"],
    links: [
      {
        label: "Google Play",
        url: "https://play.google.com/store/apps/details?id=com.tina.driver",
      },
    ],
  },
  {
    id: "iseey",
    title: "ISEEY",
    company: "other",
    companyLabel: "ISEEY",
    description:
      "Social discovery app for connecting with people in clubs, bars, and restaurants using location-based check-ins and in-app chat.",
    tags: ["Flutter"],
    links: [
      {
        label: "Google Play",
        url: "https://play.google.com/store/apps/details?id=com.iseey.de",
      },
      { label: "Website", url: "https://iseey.app/" },
    ],
  },
];

/** Display order — anything not listed keeps its place after these. */
const ORDER = [
  "commercepal",
  "abaymart",
  "angler-trading",
  "abaystock",
  "hudhud-delivery",
  "michu-mizan",
  "ezac",
  "merchant-nation",
];

/** Shown in the large showcase above the archive. */
const FEATURED = new Set(["commercepal", "abaymart"]);

const rank = (id: string) => {
  const i = ORDER.indexOf(id);
  return i === -1 ? ORDER.length : i;
};

export const projects: Project[] = [...list]
  .sort((a, b) => rank(a.id) - rank(b.id))
  .map((p) => ({ ...p, featured: FEATURED.has(p.id), media: media[p.id] }));

export const companyGroups: { id: CompanyId; label: string }[] = [
  { id: "cbo", label: "Cooperative Bank of Oromia" },
  { id: "hudhud", label: "HudHud Corporation PLC" },
  { id: "meri", label: "Meri Technologies PLC" },
  { id: "other", label: "Independent & Clients" },
];
