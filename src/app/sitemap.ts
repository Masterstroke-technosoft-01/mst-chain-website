import type { MetadataRoute } from "next";
import { getPosts } from "./blogs/_lib/cms";
import { getEvents } from "./All-events/_lib/cms";
import { USE_CASES, USECASES_BASE_PATH } from "./usecases/_lib/catalog";
import { SITE_URL } from "@/lib/site";

export const revalidate = 3600;

type Entry = MetadataRoute.Sitemap[number];

/** Static pages. /launch is deliberately left out: it is a 404 at its own URL. */
const STATIC_ROUTES: { path: string; priority: number; changeFrequency: Entry["changeFrequency"] }[] = [
  { path: "/", priority: 1, changeFrequency: "weekly" },
  { path: "/technology", priority: 0.9, changeFrequency: "monthly" },
  { path: "/protocol", priority: 0.9, changeFrequency: "monthly" },
  { path: "/developer-hub", priority: 0.9, changeFrequency: "monthly" },
  { path: "/enterprise", priority: 0.9, changeFrequency: "monthly" },
  { path: "/interoperability", priority: 0.8, changeFrequency: "monthly" },
  { path: "/validator", priority: 0.8, changeFrequency: "monthly" },
  { path: "/institutions", priority: 0.8, changeFrequency: "monthly" },
  { path: "/government-public-sector", priority: 0.8, changeFrequency: "monthly" },
  { path: "/education-academics", priority: 0.8, changeFrequency: "monthly" },
  { path: "/grants", priority: 0.7, changeFrequency: "monthly" },
  { path: "/mst-dao", priority: 0.7, changeFrequency: "monthly" },
  { path: "/communities", priority: 0.7, changeFrequency: "monthly" },
  { path: "/ambassador", priority: 0.7, changeFrequency: "monthly" },
  { path: "/ambassador/apply", priority: 0.5, changeFrequency: "yearly" },
  { path: "/about-us", priority: 0.7, changeFrequency: "monthly" },
  { path: "/contact", priority: 0.7, changeFrequency: "yearly" },
  { path: "/blogs", priority: 0.8, changeFrequency: "daily" },
  { path: "/All-events", priority: 0.7, changeFrequency: "weekly" },
  { path: "/All-events/corporate", priority: 0.6, changeFrequency: "weekly" },
  { path: "/All-events/universities", priority: 0.6, changeFrequency: "weekly" },
  { path: "/legal/privacy", priority: 0.3, changeFrequency: "yearly" },
  { path: "/legal/terms", priority: 0.3, changeFrequency: "yearly" },
  { path: "/legal/notice", priority: 0.3, changeFrequency: "yearly" },
];

const url = (path: string) => `${SITE_URL}${path === "/" ? "" : path}`;

const toDate = (value: string | Date | null | undefined) => {
  if (!value) return undefined;
  const d = value instanceof Date ? value : new Date(value);
  return Number.isNaN(d.getTime()) ? undefined : d;
};

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  const staticEntries: Entry[] = STATIC_ROUTES.map((r) => ({
    url: url(r.path),
    lastModified: now,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));

  // Only use-case pages that actually exist (live: true).
  const useCaseEntries: Entry[] = USE_CASES.filter((u) => u.live).map((u) => ({
    url: url(`${USECASES_BASE_PATH}/${u.slug}`),
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  // CMS content: a CMS outage must not break the sitemap, so fall back to none.
  const [posts, events] = await Promise.all([
    getPosts().catch(() => []),
    getEvents().catch(() => []),
  ]);

  const postEntries: Entry[] = posts.map((p) => ({
    url: url(`/blogs/${p.slug}`),
    lastModified: toDate(p.date) ?? now,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  const eventEntries: Entry[] = events.map((e) => ({
    url: url(`/All-events/${e.slug}`),
    lastModified: toDate(e.date) ?? now,
    changeFrequency: "monthly",
    priority: 0.5,
  }));

  // De-duplicate in case the CMS returns the same slug twice.
  const seen = new Set<string>();
  return [...staticEntries, ...useCaseEntries, ...postEntries, ...eventEntries].filter((e) =>
    seen.has(e.url) ? false : (seen.add(e.url), true),
  );
}
