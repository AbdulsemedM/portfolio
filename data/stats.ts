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
  { id: "downloads", value: 70, suffix: "K+", label: "App Downloads", note: "Across apps on Google Play & App Store" },
  { id: "companies", value: 6, suffix: "+", label: "Companies", note: "Banking, commerce & logistics" },
  { id: "packages", value: 6, suffix: "", label: "Packages", note: "Open source on pub.dev" },
];
