import type { APIRoute } from "astro";
import { BASE_URL, CORE_PAGES, generateUrlset } from "../utils/sitemapCatalog";

const NOINDEX_PREFIXES = [
  "/near/",
  "/commute/",
  "/connectivity/",
  "/west-pune/",
  "/flats-near-",
  "/google-keywords-planner",
];

export const GET: APIRoute = async () => {
  const indexableCorePages = CORE_PAGES.filter((entry) => {
    const path = entry.url.replace(BASE_URL, "");
    return !NOINDEX_PREFIXES.some((prefix) => path.startsWith(prefix));
  });
  const xml = generateUrlset(indexableCorePages);

  return new Response(xml.trim(), {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Access-Control-Allow-Origin": "*",
      "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
      "X-Content-Type-Options": "nosniff",
    },
  });
};
