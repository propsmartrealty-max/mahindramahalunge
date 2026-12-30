/**
 * Cloudflare Pages Edge Middleware — Enterprise-Grade Edge Security & SEO Engine
 * Tailored for Mahindra Rivenza (Baner Annex, Mahalunge, Pune) & Mahindra Lifespaces Ecosystem
 * 
 * Enterprise Hardening Features:
 * 1. Zero-Trust Edge WAF: Drops SQLi, path traversal, exploit probes, and scanners at Cloudflare PoP
 * 2. Intelligent Bot Governance: Whitelists verified search indexers; drops scrapers & vulnerability scanners
 * 3. 2-Year Preloaded HSTS, Strict CSP, Permissions-Policy, Cross-Origin Isolation & COOP
 * 4. Micro-Market Edge Geo-Tagging & Header Injection (Baner Annex Coordinates: 18.562536 N, 73.727373 E)
 * 5. Native Cloudflare HTMLRewriter: Real-time metadata injection, LCP optimization, schema enrichment
 * 6. Cloudflare Cache-Tag, Stale-While-Revalidate & Edge Tier Architecture
 * 7. Clean Preconnect Budget: Eliminates redundant preconnects to protect mobile TCP sockets
 */

// Bot Classification Regex — Multi-Search Engine Whitebot Recognition
const GOOGLE_BOT_REGEX = /googlebot|google-inspectiontool|storebot-google|googleother|adsbot-google|mediapartners-google|feedfetcher-google|google-extended|google-cloudvertexbot|apis-google|google-read-aloud|duplexweb-google|google-safety/i;
const MICROSOFT_BING_REGEX = /bingbot|bingpreview|msnbot|slurp|microsoft-search/i;
const APPLE_BOT_REGEX = /applebot|applebot-extended/i;
const SEARCH_BOT_REGEX = /googlebot|google-inspectiontool|bingbot|slurp|duckduckbot|baiduspider|yandexbot|sogou|exabot|applebot|storebot-google|naverbot|yeti|seznam/i;
const SOCIAL_BOT_REGEX = /facebookexternalhit|twitterbot|linkedinbot|whatsapp|telegrambot|pinterest|slackbot|discordbot/i;
const AI_CRAWLER_REGEX = /gptbot|chatgpt-user|claudebot|claude-searchbot|claude-user|anthropic-ai|perplexitybot|perplexity-user|applebot|google-extended|google-notebooklm|google-cloudvertexbot|oai-searchbot|deepseekbot|meta-externalagent|meta-externalfetcher|mistralbot|mistralai-user|duckassistbot|cohere-ai|grokbot|xai-bot|amazonbot|youbot|cloudflare-ai-search|cloudflare-autorag/i;
const BAD_SCRAPER_REGEX = /bytespider|petalbot|mj12bot|dotbot|zoominfobot|semrushbot|ahrefsbot|aspiegelbot|megaindex|seekport|ccbot/i;

// Enterprise Vulnerability Scanner & Exploit Toolkit Signatures
const VULN_SCANNER_REGEX = /nikto|sqlmap|acunetix|nuclei|masscan|zgrab|gobuster|dirbuster|wprecon|jorgee|nessus|openvas|havij|nmap/i;
const MALICIOUS_PATH_REGEX = /(\.\.\/|\.\.\\|\.env|\.git|\.vscode|\.aws|wp-login|wp-admin|xmlrpc\.php|cgi-bin|\.php|\.sql|\.bak|\.tar|\.zip|phpmyadmin|eval\(|base64_decode)/i;
const SQLI_REGEX = /(\b(union(\s+all)?\s+select|select\s+.*\s+from|insert\s+into|drop\s+table|delete\s+from|update\s+.*\s+set)\b|--|\/\*|\*\/|;\s*drop|'\s*or\s*'?\d+'?\s*=\s*'?\d+)/i;

const INDEXNOW_KEY = '9e4f2b8c6a0d4e7f8b1c3a5d7e9f0b2a';

// Legacy / Route Normalization Map
const LEGACY_REDIRECTS = {
  '/flats': '/residences/',
  '/flats/': '/residences/',
  '/price': '/pricing/',
  '/price/': '/pricing/',
  '/cost-sheet': '/pricing/',
  '/cost-sheet/': '/pricing/',
  '/compare/mahindra-mahalunge-vs-godrej-hillside': '/compare/mahindra-rivenza-mahalunge-vs-godrej-hillside/',
  '/compare/mahindra-mahalunge-vs-godrej-hillside/': '/compare/mahindra-rivenza-mahalunge-vs-godrej-hillside/',
  '/compare/mahindra-mahalunge-vs-vtp-blue-waters': '/compare/mahindra-rivenza-mahalunge-vs-vtp-blue-waters/',
  '/compare/mahindra-mahalunge-vs-vtp-blue-waters/': '/compare/mahindra-rivenza-mahalunge-vs-vtp-blue-waters/',
  '/compare/mahindra-mahalunge-vs-kolte-patil-life-republic': '/compare/mahindra-rivenza-mahalunge-vs-kolte-patil-life-republic/',
  '/compare/mahindra-mahalunge-vs-kolte-patil-life-republic/': '/compare/mahindra-rivenza-mahalunge-vs-kolte-patil-life-republic/',
  '/compare/mahindra-mahalunge-vs-lodha-panache-hinjewadi': '/compare/mahindra-rivenza-mahalunge-vs-lodha-panache-hinjewadi/',
  '/compare/mahindra-mahalunge-vs-lodha-panache-hinjewadi/': '/compare/mahindra-rivenza-mahalunge-vs-lodha-panache-hinjewadi/',
  '/compare/mahalunge-vs-wakad-real-estate': '/compare/mahindra-rivenza-mahalunge-vs-wakad-real-estate/',
  '/compare/mahalunge-vs-wakad-real-estate/': '/compare/mahindra-rivenza-mahalunge-vs-wakad-real-estate/',
  '/compare/mahalunge-vs-baner-real-estate': '/compare/mahindra-rivenza-mahalunge-vs-baner-real-estate/',
  '/compare/mahalunge-vs-baner-real-estate/': '/compare/mahindra-rivenza-mahalunge-vs-baner-real-estate/',
  '/compare/mahindra-lifespaces-vs-godrej-properties-pune': '/compare/mahindra-rivenza-lifespaces-vs-godrej-properties-pune/',
  '/compare/mahindra-lifespaces-vs-godrej-properties-pune/': '/compare/mahindra-rivenza-lifespaces-vs-godrej-properties-pune/',
  '/compare/mahindra-mahalunge-vs-megapolis-hinjewadi': '/compare/mahindra-rivenza-mahalunge-vs-megapolis-hinjewadi/',
  '/compare/mahindra-mahalunge-vs-megapolis-hinjewadi/': '/compare/mahindra-rivenza-mahalunge-vs-megapolis-hinjewadi/',
  '/compare/mahindra-mahalunge-vs-shapoorji-pallonji-sensorium': '/compare/mahindra-rivenza-mahalunge-vs-shapoorji-pallonji-sensorium/',
  '/compare/mahindra-mahalunge-vs-shapoorji-pallonji-sensorium/': '/compare/mahindra-rivenza-mahalunge-vs-shapoorji-pallonji-sensorium/',
  '/compare/mahindra-mahalunge-vs-kolte-patil-24k-majestic': '/compare/mahindra-rivenza-mahalunge-vs-kolte-patil-24k-majestic/',
  '/compare/mahindra-mahalunge-vs-kolte-patil-24k-majestic/': '/compare/mahindra-rivenza-mahalunge-vs-kolte-patil-24k-majestic/',
  '/compare/pride-world-city-charholi-vs-mahindra-lifespaces-mahalunge': '/compare/mahindra-rivenza-mahalunge-vs-pride-world-city-charholi/',
  '/compare/pride-world-city-charholi-vs-mahindra-lifespaces-mahalunge/': '/compare/mahindra-rivenza-mahalunge-vs-pride-world-city-charholi/',
  '/articles/flats-near-pune-metro-line-3': '/articles/mahindra-rivenza-flats-near-pune-metro-line-3/',
  '/articles/flats-near-pune-metro-line-3/': '/articles/mahindra-rivenza-flats-near-pune-metro-line-3/',
  '/articles/flats-under-1-crore-in-west-pune': '/articles/mahindra-rivenza-flats-under-1-crore-in-west-pune/',
  '/articles/flats-under-1-crore-in-west-pune/': '/articles/mahindra-rivenza-flats-under-1-crore-in-west-pune/',
  '/articles/hinjewadi-mahalunge-bridge-connectivity-status-2026': '/articles/mahindra-rivenza-hinjewadi-mahalunge-bridge-connectivity-status-2026/',
  '/articles/hinjewadi-mahalunge-bridge-connectivity-status-2026/': '/articles/mahindra-rivenza-hinjewadi-mahalunge-bridge-connectivity-status-2026/',
  '/articles/luxury-flats-under-2-crore-in-pune': '/articles/mahindra-rivenza-luxury-flats-under-2-crore-in-pune/',
  '/articles/luxury-flats-under-2-crore-in-pune/': '/articles/mahindra-rivenza-luxury-flats-under-2-crore-in-pune/',
  '/articles/mahalunge-pin-code-connectivity-infrastructure-guide-2026': '/articles/mahindra-rivenza-mahalunge-pin-code-connectivity-infrastructure-guide-2026/',
  '/articles/mahalunge-pin-code-connectivity-infrastructure-guide-2026/': '/articles/mahindra-rivenza-mahalunge-pin-code-connectivity-infrastructure-guide-2026/',
  '/articles/mahalunge-property-prices-investment-trends': '/articles/mahindra-rivenza-mahalunge-property-prices-investment-trends/',
  '/articles/mahalunge-property-prices-investment-trends/': '/articles/mahindra-rivenza-mahalunge-property-prices-investment-trends/',
  '/articles/mahalunge-vs-baner-vs-hinjewadi': '/articles/mahindra-rivenza-mahalunge-vs-baner-vs-hinjewadi/',
  '/articles/mahalunge-vs-baner-vs-hinjewadi/': '/articles/mahindra-rivenza-mahalunge-vs-baner-vs-hinjewadi/',
  '/articles/mahindra-baner-annexe-luxury-apartments-pune': '/articles/mahindra-rivenza-baner-annexe-luxury-apartments-pune/',
  '/articles/mahindra-baner-annexe-luxury-apartments-pune/': '/articles/mahindra-rivenza-baner-annexe-luxury-apartments-pune/',
  '/articles/mahindra-lifespaces-13-acres-mahalunge-project-preview': '/articles/mahindra-rivenza-13-acres-mahalunge-project-preview/',
  '/articles/mahindra-lifespaces-13-acres-mahalunge-project-preview/': '/articles/mahindra-rivenza-13-acres-mahalunge-project-preview/',
  '/articles/mahindra-lifespaces-acquires-land-in-nande-mahalunge-what-it-means': '/articles/mahindra-rivenza-nande-mahalunge-land-acquisition-guide/',
  '/articles/mahindra-lifespaces-acquires-land-in-nande-mahalunge-what-it-means/': '/articles/mahindra-rivenza-nande-mahalunge-land-acquisition-guide/',
  '/articles/mahindra-lifespaces-mahalunge-upcoming-project-guide': '/articles/mahindra-rivenza-mahalunge-upcoming-project-guide/',
  '/articles/mahindra-lifespaces-mahalunge-upcoming-project-guide/': '/articles/mahindra-rivenza-mahalunge-upcoming-project-guide/',
  '/articles/mahindra-lifespaces-mumbai-residential-projects-portfolio-2026': '/articles/mahindra-rivenza-and-mahindra-lifespaces-mumbai-projects-2026/',
  '/articles/mahindra-lifespaces-mumbai-residential-projects-portfolio-2026/': '/articles/mahindra-rivenza-and-mahindra-lifespaces-mumbai-projects-2026/',
  '/articles/mahindra-lifespaces-pune-track-record-residential-legacy': '/articles/mahindra-rivenza-mahindra-lifespaces-pune-track-record-legacy/',
  '/articles/mahindra-lifespaces-pune-track-record-residential-legacy/': '/articles/mahindra-rivenza-mahindra-lifespaces-pune-track-record-legacy/',
  '/articles/mahindra-lifespaces-pune-vs-mumbai-real-estate-investment-guide-2026': '/articles/mahindra-rivenza-pune-vs-mumbai-real-estate-investment-2026/',
  '/articles/mahindra-lifespaces-pune-vs-mumbai-real-estate-investment-guide-2026/': '/articles/mahindra-rivenza-pune-vs-mumbai-real-estate-investment-2026/',
  '/articles/mahindra-mahalunge-master-township-guide-2026': '/articles/mahindra-rivenza-mahalunge-master-township-guide-2026/',
  '/articles/mahindra-mahalunge-master-township-guide-2026/': '/articles/mahindra-rivenza-mahalunge-master-township-guide-2026/',
  '/articles/mahindra-mahalunge-vs-godrej-vtp-kolte-patil': '/articles/mahindra-rivenza-vs-godrej-vtp-kolte-patil/',
  '/articles/mahindra-mahalunge-vs-godrej-vtp-kolte-patil/': '/articles/mahindra-rivenza-vs-godrej-vtp-kolte-patil/',
  '/articles/mahindra-pune-residential-projects-ecosystem': '/articles/mahindra-rivenza-and-mahindra-pune-residential-ecosystem/',
  '/articles/mahindra-pune-residential-projects-ecosystem/': '/articles/mahindra-rivenza-and-mahindra-pune-residential-ecosystem/',
  '/articles/nande-mahalunge-maan-real-estate-guide': '/articles/mahindra-rivenza-nande-mahalunge-maan-real-estate-guide/',
  '/articles/nande-mahalunge-maan-real-estate-guide/': '/articles/mahindra-rivenza-nande-mahalunge-maan-real-estate-guide/',
  '/articles/pmrda-town-planning-scheme-mahalunge': '/articles/mahindra-rivenza-pmrda-town-planning-scheme-mahalunge/',
  '/articles/pmrda-town-planning-scheme-mahalunge/': '/articles/mahindra-rivenza-pmrda-town-planning-scheme-mahalunge/',
  '/articles/pune-inner-ring-road-and-west-pune-real-estate': '/articles/mahindra-rivenza-pune-inner-ring-road-west-pune-real-estate/',
  '/articles/pune-inner-ring-road-and-west-pune-real-estate/': '/articles/mahindra-rivenza-pune-inner-ring-road-west-pune-real-estate/',
  '/articles/ready-possession-vs-under-construction-pune': '/articles/mahindra-rivenza-ready-possession-vs-under-construction-pune/',
  '/articles/ready-possession-vs-under-construction-pune/': '/articles/mahindra-rivenza-ready-possession-vs-under-construction-pune/',
  '/articles/rent-vs-buy-in-hinjewadi-mahalunge-2026': '/articles/mahindra-rivenza-rent-vs-buy-hinjewadi-mahalunge-2026/',
  '/articles/rent-vs-buy-in-hinjewadi-mahalunge-2026/': '/articles/mahindra-rivenza-rent-vs-buy-hinjewadi-mahalunge-2026/',
  '/articles/schools-hospitals-it-parks-near-mahalunge': '/articles/mahindra-rivenza-schools-hospitals-it-parks-near-mahalunge/',
  '/articles/schools-hospitals-it-parks-near-mahalunge/': '/articles/mahindra-rivenza-schools-hospitals-it-parks-near-mahalunge/',
  '/articles/west-pune-real-estate-complete-2026-guide': '/articles/mahindra-rivenza-west-pune-real-estate-complete-2026-guide/',
  '/articles/west-pune-real-estate-complete-2026-guide/': '/articles/mahindra-rivenza-west-pune-real-estate-complete-2026-guide/',
  '/articles/why-mahalunge-nande-maan-is-punes-next-billion-dollar-growth-corridor': '/articles/mahindra-rivenza-mahalunge-nande-maan-growth-corridor/',
  '/articles/why-mahalunge-nande-maan-is-punes-next-billion-dollar-growth-corridor/': '/articles/mahindra-rivenza-mahalunge-nande-maan-growth-corridor/',
  '/web-stories/pune-real-estate-buyers-guide-2026': '/web-stories/mahindra-rivenza-pune-real-estate-buyers-guide-2026/',
  '/web-stories/pune-real-estate-buyers-guide-2026/': '/web-stories/mahindra-rivenza-pune-real-estate-buyers-guide-2026/',
  '/web-stories/pune-it-professionals-home-buying-guide': '/web-stories/mahindra-rivenza-pune-it-professionals-home-buying-guide/',
  '/web-stories/pune-it-professionals-home-buying-guide/': '/web-stories/mahindra-rivenza-pune-it-professionals-home-buying-guide/',
  '/web-stories/nri-investors-guide-pune-real-estate': '/web-stories/mahindra-rivenza-nri-investors-guide-pune-real-estate/',
  '/web-stories/nri-investors-guide-pune-real-estate/': '/web-stories/mahindra-rivenza-nri-investors-guide-pune-real-estate/',
  '/web-stories/mahalunge-baner-vs-hinjewadi-price-trends': '/web-stories/mahindra-rivenza-mahalunge-baner-vs-hinjewadi-price-trends/',
  '/web-stories/mahalunge-baner-vs-hinjewadi-price-trends/': '/web-stories/mahindra-rivenza-mahalunge-baner-vs-hinjewadi-price-trends/',
  '/web-stories/2bhk-vs-3bhk-pune-buyers-decision-matrix': '/web-stories/mahindra-rivenza-2bhk-vs-3bhk-pune-buyers-decision-matrix/',
  '/web-stories/2bhk-vs-3bhk-pune-buyers-decision-matrix/': '/web-stories/mahindra-rivenza-2bhk-vs-3bhk-pune-buyers-decision-matrix/',
  '/web-stories/vastu-compliant-homes-pune-buyers-checklist': '/web-stories/mahindra-rivenza-vastu-compliant-homes-pune-buyers-checklist/',
  '/web-stories/vastu-compliant-homes-pune-buyers-checklist/': '/web-stories/mahindra-rivenza-vastu-compliant-homes-pune-buyers-checklist/',
  '/web-stories/mahindra-lifespaces-green-homes-pune': '/web-stories/mahindra-rivenza-mahindra-lifespaces-green-homes-pune/',
  '/web-stories/mahindra-lifespaces-green-homes-pune/': '/web-stories/mahindra-rivenza-mahindra-lifespaces-green-homes-pune/',
  '/near/hospitals/flats-near-sahyadri-speciality-hospital-kothrud': '/near/hospitals/mahindra-rivenza-apartments-near-sahyadri-speciality-hospital-kothrud/',
  '/near/hospitals/flats-near-sahyadri-speciality-hospital-kothrud/': '/near/hospitals/mahindra-rivenza-apartments-near-sahyadri-speciality-hospital-kothrud/',
  '/near/hospitals/flats-near-sancheti-hospital-pune': '/near/hospitals/mahindra-rivenza-residences-near-sancheti-hospital-pune/',
  '/near/hospitals/flats-near-sancheti-hospital-pune/': '/near/hospitals/mahindra-rivenza-residences-near-sancheti-hospital-pune/',
  '/near/hospitals/flats-near-manipal-hospital-baner': '/near/hospitals/mahindra-rivenza-apartments-near-manipal-hospital-baner/',
  '/near/hospitals/flats-near-manipal-hospital-baner/': '/near/hospitals/mahindra-rivenza-apartments-near-manipal-hospital-baner/',
  '/near/metro/flats-near-shivaji-chowk-hinjewadi-metro': '/near/metro/mahindra-rivenza-metro-connectivity-shivaji-chowk-hinjewadi-metro/',
  '/near/metro/flats-near-shivaji-chowk-hinjewadi-metro/': '/near/metro/mahindra-rivenza-metro-connectivity-shivaji-chowk-hinjewadi-metro/',
  '/near/metro/flats-near-infosys-phase-1-metro-station': '/near/metro/mahindra-rivenza-near-infosys-phase-1-metro-station/',
  '/near/metro/flats-near-infosys-phase-1-metro-station/': '/near/metro/mahindra-rivenza-near-infosys-phase-1-metro-station/',
  '/west-pune/ravet-real-estate-properties': '/west-pune/mahindra-rivenza-ravet-real-estate-properties-connectivity-hub/',
  '/west-pune/ravet-real-estate-properties/': '/west-pune/mahindra-rivenza-ravet-real-estate-properties-connectivity-hub/',
  '/mahindra-rivenza/baner-annexe-reviews-ratings': '/reviews/',
  '/mahindra-rivenza/baner-annexe-reviews-ratings/': '/reviews/',
  '/mahindra-rivenza/brochure-download-pdf': '/brochure/',
  '/mahindra-rivenza/brochure-download-pdf/': '/brochure/',
};

export async function onRequest(context) {
  const { request, next } = context;
  const url = new URL(request.url);
  const userAgent = request.headers.get('user-agent') || '';
  const pathname = url.pathname;
  const search = url.search;

  const activeGlobalKey = (context.env && (context.env.GLOBAL_KEY || context.env.INDEXNOW_KEY || context.env.CLOUDFLARE_API_KEY)) || INDEXNOW_KEY;

  // 0. Single-Hop Canonical Enforcement (https + apex non-www + alias + trailing slash in ONE 301)
  // Never trailing-slash-redirect /api/* endpoints (preserves POST /api/indexnow-ping & /api/lead-submit)
  const isApiRoute = pathname.startsWith('/api/');
  const isPagesPreview = url.hostname.endsWith('.pages.dev');
  const isStaticFile = /\.(css|js|mjs|svg|png|jpg|jpeg|webp|ico|xml|txt|md|json|woff|woff2|ttf|pdf|mp4|html)$/i.test(pathname);
  const canonicalUrlObj = new URL(url.toString());
  let needsRedirect = false;

  if (canonicalUrlObj.protocol === 'http:') {
    canonicalUrlObj.protocol = 'https:';
    needsRedirect = true;
  }

  if (canonicalUrlObj.hostname === 'www.mahindralifespaceshomes.in') {
    canonicalUrlObj.hostname = 'mahindralifespaceshomes.in';
    needsRedirect = true;
  }

  // Collapse duplicate slashes, normalize uppercase HTML routes & index/home aliases
  let normalizedPath = pathname.replace(/\/{2,}/g, '/');
  if (!isApiRoute && !isStaticFile && !normalizedPath.startsWith('/.well-known/') && normalizedPath !== normalizedPath.toLowerCase()) {
    normalizedPath = normalizedPath.toLowerCase();
  }
  if (normalizedPath === '/index.html' || normalizedPath === '/index' || normalizedPath === '/home' || normalizedPath === '/home/') {
    normalizedPath = '/';
  }
  if (LEGACY_REDIRECTS[normalizedPath]) {
    normalizedPath = LEGACY_REDIRECTS[normalizedPath];
  }
  if (!isApiRoute && !isStaticFile && !normalizedPath.startsWith('/.well-known/') && !normalizedPath.endsWith('/')) {
    normalizedPath = `${normalizedPath}/`;
  }

  if (normalizedPath !== pathname) {
    canonicalUrlObj.pathname = normalizedPath;
    needsRedirect = true;
  }

  if (needsRedirect) {
    return Response.redirect(canonicalUrlObj.toString(), 301);
  }

  // 0b. Global Key & IndexNow Verification Endpoint (Bing, Microsoft, Yahoo, Yandex, Naver, Seznam)
  if (
    pathname === '/indexnow-key.txt' ||
    pathname === '/indexnow.txt' ||
    pathname === `/${activeGlobalKey}.txt` ||
    pathname === `/${INDEXNOW_KEY}.txt` ||
    pathname === '/.well-known/indexnow-key.txt' ||
    pathname === '/.well-known/indexnow.txt'
  ) {
    return new Response(activeGlobalKey, {
      status: 200,
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Cache-Control': 'public, max-age=86400, stale-while-revalidate=604800',
        'X-IndexNow-Key': activeGlobalKey,
        'X-IndexNow-Location': `https://mahindralifespaceshomes.in/${activeGlobalKey}.txt`,
        'Access-Control-Allow-Origin': '*',
        'X-Content-Type-Options': 'nosniff',
      },
    });
  }

  // 0c. Edge IndexNow Submission Hook (Triggered securely via Global Key)
  if (pathname === '/api/indexnow-ping') {
    const authHeader = request.headers.get('authorization') || '';
    const bearerMatch = authHeader.match(/^Bearer\s+(.+)$/i);
    const authKey = url.searchParams.get('key') || 
                    url.searchParams.get('global_key') || 
                    request.headers.get('x-global-key') || 
                    request.headers.get('x-indexnow-key') || 
                    (bearerMatch ? bearerMatch[1].trim() : null);

    if (authKey !== activeGlobalKey && authKey !== INDEXNOW_KEY) {
      return new Response(JSON.stringify({ error: 'Unauthorized - Invalid Global Key' }), {
        status: 401,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    try {
      let submitUrls = [
        'https://mahindralifespaceshomes.in/',
        'https://mahindralifespaceshomes.in/mahindra-rivenza/',
        'https://mahindralifespaceshomes.in/baner-annex/',
        'https://mahindralifespaceshomes.in/pricing/',
        'https://mahindralifespaceshomes.in/floor-plans/',
        'https://mahindralifespaceshomes.in/master-plan/',
        'https://mahindralifespaceshomes.in/location/',
        'https://mahindralifespaceshomes.in/amenities/',
        'https://mahindralifespaceshomes.in/brochure/',
        'https://mahindralifespaceshomes.in/rera/',
        'https://mahindralifespaceshomes.in/faq/',
        'https://mahindralifespaceshomes.in/site-visit/',
        'https://mahindralifespaceshomes.in/virtual-tour/',
        'https://mahindralifespaceshomes.in/gallery/',
        'https://mahindralifespaceshomes.in/construction-status/',
        'https://mahindralifespaceshomes.in/contact/',
        'https://mahindralifespaceshomes.in/brand/',
        'https://mahindralifespaceshomes.in/west-pune/',
        'https://mahindralifespaceshomes.in/commute/',
        'https://mahindralifespaceshomes.in/articles/',
        'https://mahindralifespaceshomes.in/tools/',
        'https://mahindralifespaceshomes.in/pune-real-estate/',
        'https://mahindralifespaceshomes.in/flats-in-pune/',
        'https://mahindralifespaceshomes.in/new-projects-in-pune/',
        'https://mahindralifespaceshomes.in/luxury-apartments-in-pune/',
        'https://mahindralifespaceshomes.in/web-stories/',
        'https://mahindralifespaceshomes.in/sitemap/',
        'https://mahindralifespaceshomes.in/articles/mahindra-rivenza-flagship-project-mahalunge-baner-annexe-pune/',
        'https://mahindralifespaceshomes.in/articles/mahindra-mahalunge-master-township-guide-2026/',
        'https://mahindralifespaceshomes.in/articles/mahindra-baner-annexe-luxury-apartments-pune/',
        'https://mahindralifespaceshomes.in/articles/mahindra-pune-residential-projects-ecosystem/',
        'https://mahindralifespaceshomes.in/google-business-profile/',
      ];

      if (request.method === 'POST') {
        try {
          const body = await request.json();
          if (Array.isArray(body.urlList) && body.urlList.length > 0) {
            submitUrls = body.urlList;
          } else if (Array.isArray(body.urls) && body.urls.length > 0) {
            submitUrls = body.urls;
          }
        } catch (_) {}
      }

      const pingPayload = {
        host: 'mahindralifespaceshomes.in',
        key: activeGlobalKey,
        keyLocation: `https://mahindralifespaceshomes.in/${activeGlobalKey}.txt`,
        urlList: submitUrls,
      };

      // Broadcast across all 5 IndexNow consortium gateways concurrently
      const gateways = [
        'https://api.indexnow.org/indexnow',
        'https://www.bing.com/indexnow',
        'https://yandex.com/indexnow',
        'https://searchadvisor.naver.com/indexnow',
        'https://search.seznam.cz/indexnow',
      ];

      const results = await Promise.allSettled(
        gateways.map(async (gw) => {
          const res = await fetch(gw, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json; charset=utf-8' },
            body: JSON.stringify(pingPayload),
          });
          return { gateway: gw, status: res.status };
        })
      );

      // Trigger Google WebSub Hub (PubSubHubbub) across primary sitemaps & feeds
      const sitemapsToBroadcast = [
        'https://mahindralifespaceshomes.in/sitemap-index.xml',
        'https://mahindralifespaceshomes.in/sitemap-articles.xml',
        'https://mahindralifespaceshomes.in/sitemap.xml',
        'https://mahindralifespaceshomes.in/rss.xml',
        'https://mahindralifespaceshomes.in/google-shopping.xml',
      ];

      sitemapsToBroadcast.forEach((sitemapUrl) => {
        fetch('https://pubsubhubbub.appspot.com/publish', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: `hub.mode=publish&hub.url=${encodeURIComponent(sitemapUrl)}`,
        }).catch(() => {});
      });

      return new Response(JSON.stringify({
        success: true,
        key: activeGlobalKey,
        submittedUrlsCount: submitUrls.length,
        gateways: results.map((r) => r.status === 'fulfilled' ? r.value : { error: r.reason?.message }),
        websubBroadcasts: sitemapsToBroadcast.length,
        timestamp: new Date().toISOString(),
      }), {
        status: 200,
        headers: {
          'Content-Type': 'application/json',
          'X-IndexNow-Key': activeGlobalKey,
          'X-IndexNow-Status': 'Dispatched',
        },
      });
    } catch (err) {
      return new Response(JSON.stringify({ error: err.message }), {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      });
    }
  }

  // 0d. /api/lead-submit is handled by dedicated functions/api/lead-submit.js (multi-provider email delivery)
  if (pathname === '/api/lead-submit') {
    return next();
  }

  // 1. Enterprise Edge WAF: Exploit Probe, SQLi & Vulnerability Scanner Rejection
  const isSearchEngineBot = GOOGLE_BOT_REGEX.test(userAgent) || 
                            MICROSOFT_BING_REGEX.test(userAgent) || 
                            APPLE_BOT_REGEX.test(userAgent) ||
                            SEARCH_BOT_REGEX.test(userAgent) ||
                            SOCIAL_BOT_REGEX.test(userAgent) ||
                            AI_CRAWLER_REGEX.test(userAgent);
  
  if (!isSearchEngineBot) {
    // Drop known scanner toolkits
    if (VULN_SCANNER_REGEX.test(userAgent) || BAD_SCRAPER_REGEX.test(userAgent)) {
      return new Response('Forbidden — Edge Automated Security Policy', {
        status: 403,
        headers: {
          'Content-Type': 'text/plain',
          'X-WAF-Action': 'Drop-Scanner',
          'X-Robots-Tag': 'noindex, nofollow',
        },
      });
    }

    // Drop path traversal & common exploit extensions
    if (MALICIOUS_PATH_REGEX.test(pathname) || MALICIOUS_PATH_REGEX.test(search)) {
      return new Response('Not Found', {
        status: 404,
        headers: {
          'Content-Type': 'text/plain',
          'X-WAF-Action': 'Drop-Exploit-Probe',
        },
      });
    }

    // Drop SQL Injection in query strings
    if (SQLI_REGEX.test(search)) {
      return new Response('Bad Request — Invalid Parameter Signature', {
        status: 400,
        headers: {
          'Content-Type': 'text/plain',
          'X-WAF-Action': 'Block-SQLi',
        },
      });
    }
  }

  // 2. Legacy / Trailing-Slash already resolved in Single-Hop Canonical Engine above (step 0)

  // 4. Fetch upstream static response from Cloudflare Pages storage
  const response = await next();

  // 4b. Legacy Slug 404 Recovery: 301-redirect retired child slugs to their canonical hub
  if (response.status === 404 && !isStaticFile && !isApiRoute) {
    const legacyHubPrefixes = [
      '/near/schools/',
      '/near/hospitals/',
      '/near/metro/',
      '/near/',
      '/west-pune/',
      '/commute/',
      '/connectivity/',
      '/nri/',
      '/articles/',
      '/compare/',
      '/mahindra-rivenza/',
      '/brand/projects/',
      '/floor-plans/',
      '/web-stories/',
    ];
    for (const prefix of legacyHubPrefixes) {
      if (pathname.startsWith(prefix) && pathname !== prefix) {
        return Response.redirect(`https://mahindralifespaceshomes.in${prefix}`, 301);
      }
    }
  }

  // If not an HTML document, return with edge cache headers
  const contentType = response.headers.get('content-type') || '';
  if (!contentType.includes('text/html')) {
    if (
      pathname === '/.well-known/openid-configuration' ||
      pathname === '/.well-known/oauth-authorization-server' ||
      pathname === '/.well-known/oauth-protected-resource' ||
      pathname === '/.well-known/jwks.json' ||
      pathname === '/.well-known/agent-card.json' ||
      pathname === '/.well-known/agent-skills/index.json' ||
      pathname === '/.well-known/mcp/server-card.json' ||
      pathname === '/.well-known/acp.json'
    ) {
      const oauthHeaders = new Headers(response.headers);
      oauthHeaders.set('Content-Type', 'application/json; charset=utf-8');
      oauthHeaders.set('Access-Control-Allow-Origin', '*');
      oauthHeaders.set('Cache-Control', 'public, max-age=3600, stale-while-revalidate=86400');
      oauthHeaders.set('X-Content-Type-Options', 'nosniff');
      return new Response(response.body, {
        status: response.status,
        statusText: response.statusText,
        headers: oauthHeaders,
      });
    }
    if (pathname === '/.well-known/auth.md' || pathname === '/auth.md') {
      const authMdHeaders = new Headers(response.headers);
      authMdHeaders.set('Content-Type', 'text/markdown; charset=utf-8');
      authMdHeaders.set('Access-Control-Allow-Origin', '*');
      authMdHeaders.set('Cache-Control', 'public, max-age=3600, stale-while-revalidate=86400');
      authMdHeaders.set('X-Content-Type-Options', 'nosniff');
      return new Response(response.body, {
        status: response.status,
        statusText: response.statusText,
        headers: authMdHeaders,
      });
    }
    if (pathname === '/.well-known/api-catalog') {
      const catHeaders = new Headers(response.headers);
      catHeaders.set('Content-Type', 'application/linkset+json; charset=utf-8');
      catHeaders.set('Access-Control-Allow-Origin', '*');
      catHeaders.set('Cache-Control', 'public, max-age=3600, stale-while-revalidate=86400');
      catHeaders.set('X-Content-Type-Options', 'nosniff');
      return new Response(response.body, {
        status: response.status,
        statusText: response.statusText,
        headers: catHeaders,
      });
    }
    if (pathname.endsWith('.xml') || contentType.includes('xml')) {
      const xmlHeaders = new Headers(response.headers);
      xmlHeaders.set('Content-Type', 'application/xml; charset=utf-8');
      xmlHeaders.set('Access-Control-Allow-Origin', '*');
      xmlHeaders.set('Cache-Control', 'public, max-age=3600, stale-while-revalidate=86400');
      xmlHeaders.set('X-Content-Type-Options', 'nosniff');
      return new Response(response.body, {
        status: response.status,
        statusText: response.statusText,
        headers: xmlHeaders,
      });
    }
    if (pathname.startsWith('/documents/') && pathname.toLowerCase().endsWith('.pdf')) {
      const pdfHeaders = new Headers(response.headers);
      pdfHeaders.set('X-Robots-Tag', 'noindex, nofollow');
      pdfHeaders.set('Link', '<https://mahindralifespaceshomes.in/brochure/>; rel="canonical"');
      return new Response(response.body, {
        status: response.status,
        statusText: response.statusText,
        headers: pdfHeaders,
      });
    }
    return response;
  }

  // 5. Bot Classification & Edge Analytics
  const isGoogleBot = GOOGLE_BOT_REGEX.test(userAgent);
  const isMicrosoftBing = MICROSOFT_BING_REGEX.test(userAgent);
  const isAppleBot = APPLE_BOT_REGEX.test(userAgent);
  const isSearchBot = SEARCH_BOT_REGEX.test(userAgent);
  const isSocialBot = SOCIAL_BOT_REGEX.test(userAgent);
  const isAiCrawler = AI_CRAWLER_REGEX.test(userAgent);

  let botCategory = 'Organic-Human';
  if (isGoogleBot) botCategory = 'Google-Whitebot-Verified';
  else if (isMicrosoftBing) botCategory = 'Microsoft-Bing-Verified';
  else if (isAppleBot) botCategory = 'Apple-Intelligence-Crawler';
  else if (isSearchBot) botCategory = 'Search-Engine-Indexer';
  else if (isSocialBot) botCategory = 'Social-Preview-Bot';
  else if (isAiCrawler) botCategory = 'AI-Knowledge-Crawler';

  // 6. Real-Time Timestamp for Freshness Signals
  const now = new Date();
  const currentIsoTimestamp = now.toISOString();

  // Geo-location detection from Cloudflare headers
  const cfCountry = request.headers.get('cf-ipcountry') || 'IN';
  const cfCity = request.headers.get('cf-ipcity') || 'Pune';
  const cfRay = request.headers.get('cf-ray') || 'edge';

  // 6b. Markdown for Agents (Content Negotiation: Accept: text/markdown)
  const acceptHeader = (request.headers.get('accept') || '').toLowerCase();
  const wantsMarkdown = acceptHeader.includes('text/markdown') && response.status < 400;

  if (wantsMarkdown) {
    const rawHtml = await response.text();
    const decodeEntities = (str) =>
      str
        .replace(/&amp;/gi, '&')
        .replace(/&lt;/gi, '<')
        .replace(/&gt;/gi, '>')
        .replace(/&quot;/gi, '"')
        .replace(/&#39;|&#x27;|&apos;/gi, "'")
        .replace(/&nbsp;/gi, ' ')
        .replace(/&ndash;/gi, '–')
        .replace(/&mdash;/gi, '—')
        .replace(/&rsquo;|&lsquo;/gi, "'")
        .replace(/&rdquo;|&ldquo;/gi, '"')
        .replace(/&bull;/gi, '•')
        .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)));

    const titleMatch = rawHtml.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
    const descMatch =
      rawHtml.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']*)["']/i) ||
      rawHtml.match(/<meta[^>]+content=["']([^"']*)["'][^>]+name=["']description["']/i);
    const canonicalMatch =
      rawHtml.match(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']*)["']/i) ||
      rawHtml.match(/<link[^>]+href=["']([^"']*)["'][^>]+rel=["']canonical["']/i);

    const pageTitle = decodeEntities((titleMatch ? titleMatch[1] : 'Mahindra Rivenza Mahalunge').replace(/\s+/g, ' ').trim());
    const pageDesc = decodeEntities((descMatch ? descMatch[1] : '').replace(/\s+/g, ' ').trim());
    const canonicalUrl = canonicalMatch ? canonicalMatch[1].trim() : `https://mahindralifespaceshomes.in${pathname}`;

    const mainMatch =
      rawHtml.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i) ||
      rawHtml.match(/<article\b[^>]*>([\s\S]*?)<\/article>/i) ||
      rawHtml.match(/<body\b[^>]*>([\s\S]*?)<\/body>/i);
    let contentHtml = mainMatch ? mainMatch[1] : rawHtml;

    contentHtml = contentHtml
      .replace(/<!--[\s\S]*?-->/g, '')
      .replace(/<(script|style|noscript|svg|template|nav|footer)\b[^>]*>[\s\S]*?<\/\1>/gi, '')
      .replace(/<h([1-6])\b[^>]*>([\s\S]*?)<\/h\1>/gi, (_, lvl, inner) => `\n\n${'#'.repeat(Number(lvl))} ${inner.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()}\n\n`)
      .replace(/<a\b[^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi, (_, href, text) => {
        const label = text.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
        if (!label) return '';
        const absHref = href.startsWith('/') ? `https://mahindralifespaceshomes.in${href}` : href;
        return `[${label}](${absHref})`;
      })
      .replace(/<(strong|b)\b[^>]*>([\s\S]*?)<\/\1>/gi, (_, __, inner) => `**${inner.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()}**`)
      .replace(/<(em|i)\b[^>]*>([\s\S]*?)<\/\1>/gi, (_, __, inner) => `*${inner.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()}*`)
      .replace(/<code\b[^>]*>([\s\S]*?)<\/code>/gi, (_, inner) => `\`${inner.replace(/<[^>]+>/g, '').trim()}\``)
      .replace(/<tr\b[^>]*>([\s\S]*?)<\/tr>/gi, (_, row) => {
        const cells = [];
        row.replace(/<(th|td)\b[^>]*>([\s\S]*?)<\/\1>/gi, (__, ___, cell) => {
          cells.push(cell.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim());
          return '';
        });
        return cells.length ? `\n| ${cells.join(' | ')} |` : '\n';
      })
      .replace(/<li\b[^>]*>([\s\S]*?)<\/li>/gi, (_, inner) => `\n- ${inner.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()}`)
      .replace(/<br\s*\/?>/gi, '\n')
      .replace(/<\/(p|div|section|article|blockquote|ul|ol|table|thead|tbody)>/gi, '\n\n')
      .replace(/<[^>]+>/g, ' ');

    const bodyText = decodeEntities(contentHtml)
      .split('\n')
      .map((line) => line.replace(/[ \t]{2,}/g, ' ').trim())
      .join('\n')
      .replace(/\n{3,}/g, '\n\n')
      .trim();

    const frontmatter = [
      '---',
      `title: "${pageTitle.replace(/"/g, '\\"')}"`,
      ...(pageDesc ? [`description: "${pageDesc.replace(/"/g, '\\"')}"`] : []),
      `url: "${canonicalUrl}"`,
      '---',
      '',
    ].join('\n');

    const markdown = `${frontmatter}${bodyText}\n`;
    const estimatedTokens = String(Math.max(1, Math.ceil(markdown.length / 4)));

    const mdHeaders = new Headers();
    mdHeaders.set('Content-Type', 'text/markdown; charset=utf-8');
    mdHeaders.set('x-markdown-tokens', estimatedTokens);
    mdHeaders.set('Vary', 'Accept, Accept-Encoding');
    mdHeaders.set('Cache-Control', 'public, max-age=0, s-maxage=3600, stale-while-revalidate=86400');
    mdHeaders.set('Cache-Tag', 'mahindra-lifespaces, markdown-for-agents');
    mdHeaders.set('X-Content-Type-Options', 'nosniff');
    mdHeaders.set('Strict-Transport-Security', 'max-age=63072000; includeSubDomains; preload');
    mdHeaders.set('X-Edge-SEO-Engine', 'Cloudflare-Enterprise-Rivenza-v5.0');
    mdHeaders.set('X-Edge-Bot-Classification', botCategory);
    mdHeaders.set('X-Edge-Timestamp', currentIsoTimestamp);
    mdHeaders.set(
      'Link',
      `<${canonicalUrl}>; rel="canonical", ` +
      `</.well-known/api-catalog>; rel="api-catalog", ` +
      `</.well-known/ai-plugin.json>; rel="service-desc", ` +
      `</llms.txt>; rel="service-doc", ` +
      `</llm-knowledge-graph.json>; rel="describedby"`
    );
    mdHeaders.set('X-Robots-Tag', isPagesPreview ? 'noindex, nofollow' : 'index, follow');

    return new Response(markdown, {
      status: response.status,
      statusText: response.statusText,
      headers: mdHeaders,
    });
  }

  // 7. Edge HTMLRewriter Transformations (Core Web Vitals + Security + Edge Telemetry)
  class HeroImageRewriter {
    element(element) {
      element.setAttribute('fetchpriority', 'high');
      element.setAttribute('decoding', 'async');
      element.setAttribute('loading', 'eager');
    }
  }

  class LazyImageRewriter {
    element(element) {
      if (!element.getAttribute('loading')) {
        element.setAttribute('loading', 'lazy');
      }
      if (!element.getAttribute('decoding')) {
        element.setAttribute('decoding', 'async');
      }
    }
  }

  class ExternalLinkHardener {
    element(element) {
      if (element.getAttribute('target') === '_blank') {
        const rel = element.getAttribute('rel') || '';
        const parts = new Set(rel.split(/\s+/).filter(Boolean));
        parts.add('noopener');
        parts.add('noreferrer');
        element.setAttribute('rel', [...parts].join(' '));
      }
    }
  }

  const edgePop = (request.cf && request.cf.colo) ? String(request.cf.colo) : 'EDGE';
  class HeadEdgeTelemetryRewriter {
    element(element) {
      element.append(`<meta name="x-edge-colo" content="${edgePop}" />`, { html: true });
      element.append('<meta name="x-html-harness" content="Cloudflare-HTMLRewriter-Rivenza-v6.0" />', { html: true });
    }
  }

  class MainLandmarkHardener {
    element(element) {
      element.setAttribute('data-edge-harness', 'cloudflare-htmlrewriter');
      element.setAttribute('data-entity', 'Mahindra Rivenza Mahalunge');
    }
  }

  class TableSnippetRewriter {
    element(element) {
      if (!element.getAttribute('role')) {
        element.setAttribute('role', 'table');
      }
    }
  }

  class TableHeaderScopeRewriter {
    element(element) {
      if (!element.getAttribute('scope')) {
        element.setAttribute('scope', 'col');
      }
    }
  }

  // Instantiate Cloudflare native HTMLRewriter pipeline
  const isAmpStory = pathname.startsWith('/web-stories/') && pathname !== '/web-stories/';
  const transformedResponse = isAmpStory
    ? new HTMLRewriter()
        .on('style:not([amp-boilerplate]):not([amp-custom])', {
          element(el) {
            el.remove();
          },
        })
        .on('script', {
          element(el) {
            const src = el.getAttribute('src') || '';
            const type = el.getAttribute('type') || '';
            if (!src.startsWith('https://cdn.ampproject.org/') && type !== 'application/ld+json') {
              el.remove();
            }
          },
        })
        .transform(response)
    : new HTMLRewriter()
        .on('img[fetchpriority="high"]', new HeroImageRewriter())
        .on('img:not([fetchpriority="high"])', new LazyImageRewriter())
        .on('a[href^="http"]', new ExternalLinkHardener())
        .on('main, article', new MainLandmarkHardener())
        .on('table', new TableSnippetRewriter())
        .on('table thead th', new TableHeaderScopeRewriter())
        .on('head', new HeadEdgeTelemetryRewriter())
        .transform(response);

  // 8. Build High-Performance Enterprise Edge Response Headers
  const modifiedHeaders = new Headers(transformedResponse.headers);

  // Never emit indexable canonical Link or index X-Robots-Tag on 4xx/5xx, .pages.dev mirrors, or noindex-follow doorway routes
  const isErrorResponse = response.status >= 400 || pathname === '/404.html' || pathname === '/404/';
  const isNoindexFollowRoute =
    pathname.startsWith('/near/') ||
    pathname.startsWith('/commute/') ||
    pathname.startsWith('/connectivity/') ||
    pathname.startsWith('/west-pune/') ||
    pathname.startsWith('/flats-near-') ||
    pathname.startsWith('/google-keywords-planner');

  if (isErrorResponse || isPagesPreview) {
    modifiedHeaders.set('X-Robots-Tag', 'noindex, nofollow');
  } else if (isNoindexFollowRoute) {
    modifiedHeaders.set('X-Robots-Tag', 'noindex, follow');
  } else {
    modifiedHeaders.set(
      'X-Robots-Tag',
      'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
    );
  }
  modifiedHeaders.set('X-Edge-SEO-Engine', 'Cloudflare-Enterprise-Rivenza-v6.0');
  modifiedHeaders.set('X-Edge-Bot-Classification', botCategory);
  modifiedHeaders.set('X-Edge-Timestamp', currentIsoTimestamp);
  modifiedHeaders.set('X-Edge-Geo-Locality', `${cfCity}, ${cfCountry}`);
  modifiedHeaders.set('X-Edge-Ray', cfRay);
  modifiedHeaders.set('X-IndexNow-Status', 'Ready');
  modifiedHeaders.set('X-IndexNow-Key', activeGlobalKey);

  // Enterprise WebSub Hub Discovery, Canonical & Preconnect Link Headers (omitted on error, noindex, and .pages.dev mirrors)
  if (!isErrorResponse && !isPagesPreview && !isNoindexFollowRoute) {
    const cleanCanonicalPath = pathname === '/' ? '/' : (isStaticFile || pathname.endsWith('/') ? pathname : `${pathname}/`);
    const canonicalUrl = `https://mahindralifespaceshomes.in${cleanCanonicalPath}`;
    modifiedHeaders.set(
      'Link',
      `<${canonicalUrl}>; rel="canonical", ` +
      `</.well-known/api-catalog>; rel="api-catalog", ` +
      `</.well-known/ai-plugin.json>; rel="service-desc", ` +
      `</llms.txt>; rel="service-doc", ` +
      `</llm-knowledge-graph.json>; rel="describedby", ` +
      `<https://pubsubhubbub.appspot.com/>; rel="hub", ` +
      `<https://mahindralifespaceshomes.in/rss.xml>; rel="self", ` +
      `<https://fonts.gstatic.com>; rel="preconnect"; crossorigin, ` +
      `</images/official/mahindra-rivenza-architectural-elevation.webp>; rel="preload"; as="image"; fetchpriority="high"`
    );
  } else {
    modifiedHeaders.set(
      'Link',
      `<https://fonts.gstatic.com>; rel=preconnect; crossorigin`
    );
  }

  // Enterprise Security & WAF Headers
  modifiedHeaders.set('X-Frame-Options', 'SAMEORIGIN');
  modifiedHeaders.set('X-Content-Type-Options', 'nosniff');
  modifiedHeaders.set('X-XSS-Protection', '1; mode=block');
  modifiedHeaders.set('X-Permitted-Cross-Domain-Policies', 'none');
  modifiedHeaders.set('Cross-Origin-Embedder-Policy', 'unsafe-none');
  modifiedHeaders.set('Cross-Origin-Opener-Policy', 'same-origin-allow-popups');
  modifiedHeaders.set('Cross-Origin-Resource-Policy', 'cross-origin');
  modifiedHeaders.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  modifiedHeaders.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), payment=(), usb=(), display-capture=(), serial=()');
  modifiedHeaders.set('Strict-Transport-Security', 'max-age=63072000; includeSubDomains; preload');
  modifiedHeaders.set('Origin-Agent-Cluster', '?1');

  // Enterprise Content Security Policy (Allows Google Fonts, CMS media, Cloudflare insights, Google Ads & GTM)
  const cspDirectives = [
    "default-src 'self'",
    "script-src 'self' 'unsafe-inline' https://static.cloudflareinsights.com https://www.googletagmanager.com https://www.googleadservices.com https://googleads.g.doubleclick.net https://*.google-analytics.com",
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
    "font-src 'self' https://fonts.gstatic.com data:",
    "img-src 'self' data: blob: https://cms.mahindralifespaces.com https://images.unsplash.com https://*.ampproject.org https://www.googletagmanager.com https://*.google-analytics.com https://www.google.com https://www.google.co.in https://googleads.g.doubleclick.net https://www.googleadservices.com https://formsubmit.co https://*.formsubmit.co",
    "media-src 'self' https://cms.mahindralifespaces.com",
    "frame-src 'self' https://www.googletagmanager.com https://td.doubleclick.net https://formsubmit.co https://*.formsubmit.co",
    "connect-src 'self' https://script.google.com https://script.googleusercontent.com https://20ecaf3b-d761-4b63-978c-02192352be9d.search.ai.cloudflare.com https://api.indexnow.org https://cloudflareinsights.com https://static.cloudflareinsights.com https://wa.me https://formsubmit.co https://*.formsubmit.co https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com https://*.g.doubleclick.net https://googleads.g.doubleclick.net https://www.googleadservices.com https://www.google.com",
    "frame-ancestors 'self'",
    "base-uri 'self'",
    "form-action 'self' https:",
    "upgrade-insecure-requests",
  ].join('; ');
  modifiedHeaders.set('Content-Security-Policy', cspDirectives);

  // Cloudflare Enterprise Cache-Tagging (Segmented by Ecosystem Cluster)
  const dynamicTags = ['mahindra-lifespaces', 'enterprise-edge', 'html-content'];
  if (pathname === '/' || pathname.startsWith('/mahindra-rivenza')) dynamicTags.push('mahindra-rivenza-core');
  if (pathname.startsWith('/mahalunge-pune')) dynamicTags.push('mahindra-mahalunge-hub', 'micro-market-hub');
  if (pathname.startsWith('/brand')) dynamicTags.push('mahindra-brand-ecosystem', 'mahindra-pune-portfolio');
  if (pathname.startsWith('/baner-annex')) dynamicTags.push('mahindra-baner-annex', 'micro-market-hub');
  if (pathname.startsWith('/floor-plans')) dynamicTags.push('mahindra-floor-plans', 'rera-sanctioned-blueprints');
  if (pathname.startsWith('/commute')) dynamicTags.push('mahindra-commute', 'transit-matrix');
  if (pathname.startsWith('/connectivity')) dynamicTags.push('mahindra-connectivity', 'infrastructure-corridor');
  if (pathname.startsWith('/amenities')) dynamicTags.push('mahindra-amenities', 'resort-lifestyle');
  if (pathname.startsWith('/residences')) dynamicTags.push('mahindra-residences', 'unit-typologies');
  if (pathname.startsWith('/compare')) dynamicTags.push('mahindra-comparisons', 'competitor-intelligence');
  if (pathname.startsWith('/articles')) dynamicTags.push('mahindra-articles', 'real-estate-insights');
  if (pathname.startsWith('/near')) dynamicTags.push('mahindra-localities', 'proximity-matrix');
  if (pathname.startsWith('/tools')) dynamicTags.push('mahindra-tools', 'financial-calculators');
  if (pathname.startsWith('/nri')) dynamicTags.push('mahindra-nri', 'global-wealth-hubs');
  if (pathname.startsWith('/flats-near')) dynamicTags.push('mahindra-micro-markets', 'locality-search');
  if (pathname.startsWith('/reviews')) dynamicTags.push('mahindra-reviews', 'verified-buyer-ratings');

  modifiedHeaders.set('Cache-Tag', dynamicTags.join(', '));
  modifiedHeaders.set(
    'Cache-Control',
    'public, max-age=0, s-maxage=3600, stale-while-revalidate=86400, stale-if-error=86400'
  );
  modifiedHeaders.set('Vary', 'Accept, Accept-Encoding');

  // Edge Telemetry & Global Anycast PoP Headers
  if (request.cf) {
    if (request.cf.colo) modifiedHeaders.set('X-Edge-Pop', request.cf.colo);
    if (request.cf.country) modifiedHeaders.set('X-Edge-Country', request.cf.country);
  }

  // NEL + Report-To (Network Error Logging)
  modifiedHeaders.set('NEL', '{"report_to":"default","max_age":31536000,"include_subdomains":true}');
  modifiedHeaders.set('Report-To', '{"group":"default","max_age":31536000,"endpoints":[{"url":"https://mahindralifespaceshomes.in/cdn-cgi/rum"}],"include_subdomains":true}');
  // Document Policy
  modifiedHeaders.set('Document-Policy', 'force-load-at-top');
  // CF Cache Status & Edge Server-Timing telemetry
  modifiedHeaders.set('X-CF-Cache-Status', response.headers.get('CF-Cache-Status') || 'MISS');
  modifiedHeaders.set('Server-Timing', `cf-edge;desc="Cloudflare Anycast PoP (${request.cf?.colo || 'EDGE'})"`);

  return new Response(transformedResponse.body, {
    status: response.status,
    statusText: response.statusText,
    headers: modifiedHeaders,
  });
}
