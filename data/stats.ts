export interface Stat {
  id: string;
  value: number;
  suffix: string;
  label: string;
  /** One-line context shown under the number. */
  note: string;
}

export const stats: Stat[] = [
  { id: "years", value: 4, suffix: "+", label: "Years", note: "Shipping to production" },
  { id: "downloads", value: 50, suffix: "K+", label: "App Downloads", note: "CommercePal on Google Play" },
  { id: "companies", value: 5, suffix: "+", label: "Companies", note: "Banking, commerce & logistics" },
];
