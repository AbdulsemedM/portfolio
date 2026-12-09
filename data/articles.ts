export interface Article {
  slug: string;
  title: string;
  dek: string;
  date: string;
  readingTime: string;
  tags: string[];
}

export const articles: Article[] = [
  {
    slug: "at-least-once-never-twice",
    title: "At least once, never twice",
    dek: "How SyncLane delivers offline writes from a Flutter app to a REST backend without losing them, and without applying them twice.",
    date: "2026-12-09",
    readingTime: "8 min read",
    tags: ["Flutter", "Dart", "Offline-first", "Distributed systems"],
  },
];

export const articlePath = (slug: string) => `/writing/${slug}`;
