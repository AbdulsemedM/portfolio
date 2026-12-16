/**
 * What the opening section shows, in order. Names, companies and links come
 * from data/projects.ts; this file holds the wording and the screens.
 */
export interface ShownApp {
  id: string;
  line: string;
  fact?: string;
  /** Straight-on screens, 640 x 1363, in public/images/screens. */
  screens: string[];
  alt: string;
}

const S = "/images/screens";

export const apps: ShownApp[] = [
  {
    id: "commercepal",
    line: "A marketplace for shops and shoppers. Deals, stock, cart and checkout, in one app for businesses and for everyone else.",
    fact: "More than 50,000 downloads on Google Play",
    screens: [`${S}/commercepal-3.webp`, `${S}/commercepal-1.webp`, `${S}/commercepal-2.webp`],
    alt: "CommercePal cart with three items and a checkout button",
  },
  {
    id: "abaymart",
    line: "Browse by category, pay from a mobile wallet, follow the order, and message the store when something's off. Built with my team at Meri Technologies.",
    screens: [`${S}/abaymart-1.webp`, `${S}/abaymart-2.webp`],
    alt: "AbayMart list of shopping categories",
  },
  {
    id: "hudhud-campus",
    line: "One app for parents, students and teachers. Attendance by QR code, marks, homework and notices, and school fees paid from the phone.",
    screens: [`${S}/campus-1.webp`, `${S}/campus-3.webp`, `${S}/campus-2.webp`],
    alt: "HudHud Campus home screen for a parent, with attendance and fees due",
  },
  {
    id: "hudhud-delivery-driver",
    line: "The rider's half of Hudhud Delivery. Take a job, find the door, get paid. A six-digit code proves the parcel reached the right person.",
    screens: [`${S}/driver-2.webp`, `${S}/driver-1.webp`],
    alt: "Hudhud driver app asking for the customer's verification code",
  },
];

export interface ShownSite { id: string; line: string; fact?: string; alt: string }

export const sites: ShownSite[] = [
  {
    id: "abaystock",
    line: "Inventory for shops with more than one warehouse. Scan a barcode at one end, and the count changes at the other.",
    alt: "AbayStock website with a stock dashboard",
  },
  {
    id: "merchant-nation",
    line: "Where a bank's field staff plan visits and report back, and branch managers see the whole territory. I designed, built and deployed all of it.",
    fact: "Used by 200+ field staff across 50+ branches",
    alt: "Merchant Nation Command home page for bank field officers",
  },
];
