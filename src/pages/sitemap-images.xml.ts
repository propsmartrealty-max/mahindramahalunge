import type { APIRoute } from "astro";
import { ALL_SITEMAP_ENTRIES, generateUrlset } from "../utils/sitemapCatalog";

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

export const GET: APIRoute = async () => {
  // Filter only indexable entries that have image metadata (never noindex doorway pages)
  const entriesWithImages = ALL_SITEMAP_ENTRIES.filter(
    (e) =>
      INDEXABLE_CATEGORIES.has(e.category) &&
      !e.url.includes("/google-keywords-planner") &&
      e.images &&
      e.images.length > 0,
  );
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
