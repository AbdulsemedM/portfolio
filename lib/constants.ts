export const SITE = {
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://abdulsemedm.vercel.app").replace(/\/$/, ""),
  name: "Abdulsemed Mussema",
  firstName: "Abdulsemed",
  title: "Senior Software Engineer",
  shortTitle: "Senior Software Engineer",
  email: "abdumussema22@gmail.com",
  phone: "+251 94 651 4836",
  github: "https://github.com/AbdulsemedM",
  linkedin: "https://www.linkedin.com/in/abdulsemedm",
  location: "Addis Ababa, Ethiopia",
  resumePath: "/resume.pdf",
  /** Name the file gets when downloaded: recruiters keep dozens of "resume.pdf". */
  resumeFileName: "Abdulsemed-Mussema-Senior-Software-Engineer.pdf",
} as const;

export const SEO = {
  title: "Abdulsemed Mussema · Senior Software Engineer",
  description:
    "Abdulsemed Mussema is a senior full-stack and mobile engineer in Addis Ababa, Ethiopia. He builds Flutter, React, Next.js, Angular and Vue apps with Node.js backends and payment integrations, has shipped apps with 70K+ downloads, and is the author of SyncLane, an open-source offline-first sync engine for Flutter on pub.dev.",
  keywords: [
    "Abdulsemed Mussema",
    "Senior Software Engineer",
    "Full-stack developer Ethiopia",
    "Software engineer Addis Ababa",
    "Flutter developer Ethiopia",
    "React developer",
    "Next.js developer",
    "Angular developer",
    "Vue developer",
    "Node.js developer",
    "Mobile app developer Ethiopia",
    "Tech manager",
    "Fintech engineer",
    "E-commerce app developer",
    "Payment integration Telebirr Chapa",
    "Hire software engineer Ethiopia",
    "SyncLane",
    "Flutter offline-first sync",
    "Dart package author",
    "Open-source Flutter library",
  ],
} as const;

export const SECTION_IDS = {
  about: "about",
  capabilities: "capabilities",
  projects: "work",
  openSource: "open-source",
  experience: "experience",
  contact: "contact",
} as const;

export const NAV_LINKS = [
  { label: "About", href: `#${SECTION_IDS.about}` },
  { label: "Work", href: `#${SECTION_IDS.projects}` },
  { label: "Open source", href: `#${SECTION_IDS.openSource}` },
  { label: "Experience", href: `#${SECTION_IDS.experience}` },
  { label: "Contact", href: `#${SECTION_IDS.contact}` },
] as const;
