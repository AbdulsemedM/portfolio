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
} as const;

export const SEO = {
  title: "Abdulsemed Mussema — Senior Software Engineer",
  description:
    "Abdulsemed Mussema is a senior full-stack and mobile engineer in Addis Ababa, Ethiopia. He builds Flutter, React, Next.js, Angular and Vue apps with Node.js backends and payment integrations, and has shipped apps with 70K+ downloads.",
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
  ],
} as const;

export const SECTION_IDS = {
  about: "about",
  capabilities: "capabilities",
  projects: "work",
  experience: "experience",
  contact: "contact",
} as const;

export const NAV_LINKS = [
  { label: "About", href: `#${SECTION_IDS.about}` },
  { label: "Work", href: `#${SECTION_IDS.projects}` },
  { label: "Experience", href: `#${SECTION_IDS.experience}` },
  { label: "Contact", href: `#${SECTION_IDS.contact}` },
] as const;
