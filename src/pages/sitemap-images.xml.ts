import type { APIRoute } from "astro";
import { ALL_SITEMAP_ENTRIES, BASE_URL, generateUrlset } from "../utils/sitemapCatalog";

const INDEXABLE_CATEGORIES = new Set([
  "core",
  "residences",
  "comparisons",
  "projects",
  "articles",
  "nri",
  "floorplans",
  "stories",
]);

const NOINDEX_PREFIXES = [
  "/near/",
  "/commute/",
  "/connectivity/",
  "/west-pune/",
  "/flats-near-",
  "/google-keywords-planner",
];

export const GET: APIRoute = async () => {
  // Filter only indexable entries that have image metadata (never noindex doorway pages)
  const entriesWithImages = ALL_SITEMAP_ENTRIES.filter((e) => {
    const path = e.url.replace(BASE_URL, "");
    return (
      INDEXABLE_CATEGORIES.has(e.category) &&
      !NOINDEX_PREFIXES.some((prefix) => path.startsWith(prefix)) &&
      e.images &&
      e.images.length > 0
    );
  });
  const xml = generateUrlset(entriesWithImages);

  return new Response(xml.trim(), {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Access-Control-Allow-Origin": "*",
      "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
      "X-Content-Type-Options": "nosniff",
    },
  });
};
