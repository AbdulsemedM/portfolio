import { projects, type Project } from "@/data/projects";

/**
 * The full list, in the order it is shown. Names, companies and links come
 * from data/projects.ts; this file holds the wording and which of them have a
 * picture in public/images/products (1200 x 750).
 */
interface Wording {
  id: string;
  /** What it is for, in one short line. */
  purpose: string;
  more: string;
  built: string;
  /** No screens to show: the plate carries a logo, or just the name. */
  plain?: true;
  logo?: string;
}

const wording: Wording[] = [
  {
    id: "commercepal", purpose: "Shopping, for businesses and for everyone else",
    more: "Deals, product pages, cart and checkout in one app. It has passed 50,000 downloads on Google Play.",
    built: "Flutter, Bloc, Firebase, Stripe",
  },
  {
    id: "abaymart", purpose: "Shopping, with the store one message away",
    more: "Browse by category, pay from a mobile wallet, follow the order, and chat with the store inside the app.",
    built: "Flutter, Firebase, Node.js, Telebirr",
  },
  {
    id: "abaystock", purpose: "One stock count across every warehouse",
    more: "Live quantities in each warehouse, barcode scanning, a role for each member of staff, and a trail from the purchase to the order that left the door.",
    built: "Next.js, TypeScript, PostgreSQL",
  },
  {
    id: "abaycrm", purpose: "Every customer and every order in one place",
    more: "Orders from the website, the app, the showroom and the phone end up on one customer profile, with sales pipelines, follow-ups and an API other systems can connect to.",
    built: "PostgreSQL, REST API, webhooks",
  },
  {
    id: "merchant-nation", purpose: "Field work for a bank's branches",
    more: "Visit plans, merchant records and reports for more than 200 field staff. I designed, built and deployed it on my own.",
    built: "Next.js, Node.js, TypeScript, PostgreSQL, AWS",
  },
  {
    id: "michu-mizan", purpose: "Interest-free financing for small businesses",
    more: "Sharia-compliant financing for micro, small and medium businesses, with the price agreed before anything is bought.",
    built: "Flutter, Firebase",
  },
  {
    id: "ezac", purpose: "Zakat and lasting charity, from a phone",
    more: "Work out what you owe, give to verified causes, set aside money or land as waqf, and see where it went. The app speaks five languages.",
    built: "Flutter, Bloc, maps, payments",
  },
  {
    id: "michu-affiliate", purpose: "Rewards for bringing in a borrower",
    more: "People who refer a loan earn points, and can spend them straight away. On Android and iOS.",
    built: "Flutter, Firebase, REST API", plain: true,
  },
  {
    id: "vsla", purpose: "The ledger of a village savings group",
    more: "Members' savings, meetings and loan requests, kept in one shared record for rural savings groups.",
    built: "Flutter, Spring Boot, React, Firebase", plain: true, logo: "/images/projects/vsla-logo.webp",
  },
  {
    id: "cooperatives", purpose: "The books of local cooperatives",
    more: "Member finances, loans and messages for local cooperatives, in one place on the web.",
    built: "Next.js, React, Firebase", plain: true,
  },
  {
    id: "dxvalley", purpose: "Where a bank meets startups",
    more: "The home of the bank's innovation programme, connecting founders with resources and mentors.",
    built: "Next.js, React, Node.js, PostgreSQL",
  },
  {
    id: "hudhud-campus", purpose: "One app for a whole school",
    more: "Attendance by QR code and location, marks, homework, timetables, online classes and notices. Parents pay the fees in the same app.",
    built: "Flutter, Firebase",
  },
  {
    id: "hudhud-delivery", purpose: "Food and parcels, brought to the door",
    more: "Matches a customer with a verified driver nearby, then shows the delivery moving on the map. Day and night.",
    built: "Flutter, Firebase, maps",
  },
  {
    id: "hudhud-delivery-driver", purpose: "The driver's side of the same delivery",
    more: "Accept a job, find the customer, hand over the order, and see what the day earned.",
    built: "Flutter, Firebase, maps",
  },
  {
    id: "hudhud-express", purpose: "Courier shipments, scanned and tracked",
    more: "Couriers scan a barcode, update the status, and everyone waiting for the parcel sees it at once.",
    built: "Flutter, Firebase, Socket.io, Stripe",
  },
  {
    id: "tina-driver", purpose: "Deliveries by a shop's own drivers",
    more: "Assigned orders, the route to each one, and a status the shop can follow. For the drivers of Tina Mart.",
    built: "Flutter, Firebase, GitHub Actions", plain: true, logo: "/images/projects/tina-driver-icon.webp",
  },
  {
    id: "angler-trading", purpose: "The website of a food exporter",
    more: "Fresh produce and pulses, sold across the Horn of Africa and beyond. Pages for each sector, a map of trade routes to explore, and quote requests.",
    built: "Next.js, React, Tailwind CSS",
  },
  {
    id: "iseey", purpose: "Meeting people in the same room",
    more: "Check in at a bar, club or restaurant, see who else is there, and start a chat.",
    built: "Flutter",
  },
];

export type Product = Omit<Wording, "plain"> & Pick<Project, "title" | "companyLabel" | "links"> & { picture?: string };

export const products: Product[] = wording.map(({ plain, ...w }) => {
  const { title, companyLabel, links } = projects.find((p) => p.id === w.id)!;
  return { ...w, title, companyLabel, links, picture: plain ? undefined : `/images/products/${w.id}.webp` };
});
