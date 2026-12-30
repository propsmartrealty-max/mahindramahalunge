// sitemapCatalog.ts - Google Pro Master Sitemap Data & XML Generators
// Enterprise-Grade XML Sitemaps with Google Image Schema & Multi-Cluster Indexing

export interface SitemapImage {
  loc: string;
  title: string;
  caption?: string;
  geo?: string;
}

export interface SitemapEntry {
  url: string;
  title: string;
  category:
    | "core"
    | "residences"
    | "locations"
    | "techparks"
    | "schools"
    | "hospitals"
    | "metro"
    | "nri"
    | "stories"
    | "connectivity"
    | "comparisons"
    | "projects"
    | "articles"
    | "floorplans"
    | "commute";
  priority: number;
  changefreq: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly";
  lastmod?: string;
  images?: SitemapImage[];
}

import { execSync } from "node:child_process";

export const BASE_URL = "https://mahindralifespaceshomes.in";

function resolveStableLastmod(): string {
  if (process.env.SITE_LASTMOD && /^\d{4}-\d{2}-\d{2}$/.test(process.env.SITE_LASTMOD)) {
    return process.env.SITE_LASTMOD;
  }
  try {
    const gitDate = execSync("git log -1 --format=%cs", { stdio: ["ignore", "pipe", "ignore"] })
      .toString()
      .trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(gitDate)) {
      return gitDate;
    }
  } catch (_) {}
  return new Date().toISOString().split("T")[0];
}

export const CURRENT_DATE = resolveStableLastmod(); // Stable YYYY-MM-DD from latest commit or SITE_LASTMOD

import { schoolData } from "../data/pSeoSchools";
import { nriPortalsData } from "../data/pSeoNriPortals";
import { hospitalData } from "../data/pSeoHospitals";
import { metroData } from "../data/pSeoMetroStations";
import { webStoriesData } from "../data/pSeoWebStories";
import { westPuneLocalityData } from "../data/pSeoWestPuneLocalities";
import { floorPlansData } from "../data/pSeoFloorPlans";
import { commuteMatrixData } from "../data/pSeoCommuteMatrix";
import { techParkData } from "../data/pSeoTechParks";
import { connectivityData } from "../data/pSeoConnectivity";
import { rievenzaCorridorData } from "../data/pSeoMahindraRivenzaCorridor";
import { brandProjectData } from "../data/pSeoBrandProjects";
import { CURATION_COLLECTIONS } from "../data/pSeoCurations";

// Shared Project Images for Google Image Sitemap Indexation
export const PRIMARY_IMAGES: SitemapImage[] = [
  {
    loc: "https://mahindralifespaceshomes.in/images/official/mahindra-rivenza-architectural-elevation.webp",
    title: "Mahindra Rivenza - 13.46-Acre Landmark Architectural Elevation",
    caption:
      "Official architectural elevation of Mahindra Rivenza at Baner Annex, Mahalunge, Pune",
    geo: "Mahalunge, Baner Annex, Pune, Maharashtra, India",
  },
  {
    loc: "https://mahindralifespaceshomes.in/images/official/master-plan-layout-cad.webp",
    title: "Mahindra Rivenza Official Emblem Logo",
    caption: "Official brand logo of Mahindra Rivenza by Mahindra Lifespaces",
    geo: "Pune, Maharashtra, India",
  },
  {
    loc: "https://mahindralifespaceshomes.in/images/official/swimming-pool-sunken-aqua-bar.webp",
    title: "Resort Swimming Pool with Sunken Aqua Bar",
    caption:
      "Temperature-regulated infinity resort pool with sunken aqua bar at Mahindra Rivenza",
    geo: "Mahalunge, Baner Annex, Pune, India",
  },
  {
    loc: "https://mahindralifespaceshomes.in/images/official/multipurpose-sports-arena.webp",
    title: "Multipurpose Championship Sports Arena",
    caption: "All-weather multisport court at Mahindra Rivenza",
    geo: "Mahalunge, Baner Annex, Pune, India",
  },
  {
    loc: "https://mahindralifespaceshomes.in/images/official/yoga-lawn-biophilic-gardens.webp",
    title: "Mindful Yoga Lawn & Biophilic Gardens",
    caption: "Open-sky meditation and yoga meadows at Mahindra Rivenza",
    geo: "Mahalunge, Baner Annex, Pune, India",
  },
  {
    loc: "https://mahindralifespaceshomes.in/images/official/floodlit-futsal-football-turf.webp",
    title: "Floodlit Futsal Arena & Football Turf",
    caption: "FIFA-standard turf futsal court at Mahindra Rivenza",
    geo: "Mahalunge, Baner Annex, Pune, India",
  },
  {
    loc: "https://mahindralifespaceshomes.in/images/official/floor-plan-2bhk-premium-687sqft.webp",
    title: "Official Sanctioned Architectural CAD Floor Plan",
    caption:
      "MahaRERA sanctioned architectural layout blueprint for Mahindra Rivenza",
    geo: "Pune, Maharashtra, India",
  },
];

// 01. CORE TRANSACTIONAL & LANDING HUBS
export const CORE_PAGES: SitemapEntry[] = [
  {
    url: `${BASE_URL}/`,
    title: "Mahindra Rivenza Mahalunge Pune | Luxury 2, 3 & 4 BHK",
    category: "core",
    priority: 1.0,
    changefreq: "daily",
    images: PRIMARY_IMAGES,
  },
  {
    url: `${BASE_URL}/mahindra-rivenza/`,
    title: "Mahindra Rivenza - Project Overview & Blueprint Showcase",
    category: "core",
    priority: 1.0,
    changefreq: "daily",
    images: PRIMARY_IMAGES.slice(0, 3),
  },
  {
    url: `${BASE_URL}/pricing/`,
    title: "Mahindra Rivenza Pricing, Cost Sheet & Inventory Matrix",
    category: "core",
    priority: 0.98,
    changefreq: "daily",
    images: [PRIMARY_IMAGES[0]],
  },
  {
    url: `${BASE_URL}/floor-plans/`,
    title: "Mahindra Rivenza Architectural Floor Plans PDF & Master Layout",
    category: "core",
    priority: 0.95,
    changefreq: "daily",
    images: [PRIMARY_IMAGES[6], PRIMARY_IMAGES[0]],
  },
  {
    url: `${BASE_URL}/master-plan/`,
    title: "13.46-Acre Township Master Layout & 9+ Acres Greens Blueprint",
    category: "core",
    priority: 0.95,
    changefreq: "daily",
    images: [PRIMARY_IMAGES[0], PRIMARY_IMAGES[2]],
  },
  {
    url: `${BASE_URL}/location/`,
    title: "Strategic Location in Baner Annex, Mahalunge & Hinjewadi Corridor",
    category: "core",
    priority: 0.9,
    changefreq: "weekly",
    images: [PRIMARY_IMAGES[0]],
  },
  {
    url: `${BASE_URL}/amenities/`,
    title: "2.65 Lakh+ Sq.Ft. Lifestyle Amenities & ~44,000 Sq.Ft. Clubhouses",
    category: "core",
    priority: 0.9,
    changefreq: "weekly",
    images: PRIMARY_IMAGES.slice(2, 6),
  },
  {
    url: `${BASE_URL}/brochure/`,
    title: "Project Brochure PDF, Floor Plan Kit & Payment Schedule",
    category: "core",
    priority: 0.92,
    changefreq: "daily",
    images: [PRIMARY_IMAGES[0]],
  },
  {
    url: `${BASE_URL}/rera/`,
    title: "MahaRERA Compliance: PR1261012602102 & PM1261012602103",
    category: "core",
    priority: 0.88,
    changefreq: "monthly",
    images: [
      {
        loc: "https://mahindralifespaceshomes.in/images/official/maharera-certificate-phase-1-pr1261012602102.webp",
        title: "MahaRERA Phase 1 Registration Certificate PR1261012602102",
        caption:
          "MahaRERA official registration barcode for Mahindra Rivenza Phase 1",
      },
      {
        loc: "https://mahindralifespaceshomes.in/images/official/maharera-certificate-phase-2-pm1261012602103.webp",
        title: "MahaRERA Phase 2 Registration Certificate PM1261012602103",
        caption:
          "MahaRERA official registration barcode for Mahindra Rivenza Phase 2",
      },
    ],
  },
  {
    url: `${BASE_URL}/faq/`,
    title: "Frequently Asked Questions — Possession, RERA, Price & Booking",
    category: "core",
    priority: 0.85,
    changefreq: "weekly",
  },
  {
    url: `${BASE_URL}/reviews/`,
    title: "Mahindra Rivenza Reviews [Official 4.9 ★ Rating & Buyer Feedback]",
    category: "core",
    priority: 0.95,
    changefreq: "daily",
    images: [PRIMARY_IMAGES[0], PRIMARY_IMAGES[2]],
  },
  {
    url: `${BASE_URL}/brand/`,
    title:
      "Mahindra Lifespaces Developers Ltd. — Pune Portfolio & Track Record",
    category: "core",
    priority: 0.85,
    changefreq: "monthly",
    images: [PRIMARY_IMAGES[1]],
  },
  {
    url: `${BASE_URL}/curations/`,
    title: "Mahindra Rivenza & Pune Real Estate Curations (10 Buyer-Intent Guides)",
    category: "core",
    priority: 0.94,
    changefreq: "weekly",
    images: [PRIMARY_IMAGES[0], PRIMARY_IMAGES[2]],
  },
  ...CURATION_COLLECTIONS.map((curation) => ({
    url: `${BASE_URL}/curations/${curation.slug}/`,
    title: curation.title,
    category: "core" as const,
    priority: 0.9,
    changefreq: "weekly" as const,
    images: [PRIMARY_IMAGES[0]],
  })),
  {
    url: `${BASE_URL}/west-pune/`,
    title: "West Pune Real Estate Investment & Growth Corridor Hub",
    category: "core",
    priority: 0.85,
    changefreq: "weekly",
  },
  {
    url: `${BASE_URL}/articles/`,
    title: "Mahalunge & West Pune Research Insights, Market Reports & Guides",
    category: "core",
    priority: 0.85,
    changefreq: "daily",
  },
  {
    url: `${BASE_URL}/baner-annex/`,
    title: "Baner Annex Real Estate Pune 2026 — Mahindra Rivenza Flagship Hub",
    category: "core",
    priority: 0.95,
    changefreq: "daily",
    images: PRIMARY_IMAGES.slice(0, 3),
  },
  {
    url: `${BASE_URL}/mahalunge-pune/`,
    title: "Mahalunge Pune Real Estate Hub — High-Growth Infrastructure Guide",
    category: "core",
    priority: 0.82,
    changefreq: "weekly",
  },
  {
    url: `${BASE_URL}/nande-mahalunge-real-estate/`,
    title: "Nande Mahalunge Real Estate Growth, PMRDA TP Scheme & Pricing",
    category: "core",
    priority: 0.82,
    changefreq: "weekly",
  },
  {
    url: `${BASE_URL}/sitemap/`,
    title: "Mahindra Rivenza Complete Architectural & Directory HTML Sitemap",
    category: "core",
    priority: 0.75,
    changefreq: "weekly",
  },
  {
    url: `${BASE_URL}/tools/`,
    title: "Pune Real Estate Financial Calculators & Decision Tools Hub",
    category: "core",
    priority: 0.88,
    changefreq: "weekly",
  },
  {
    url: `${BASE_URL}/tools/pune-stamp-duty-calculator/`,
    title:
      "Pune Stamp Duty & Registration Calculator 2026 — 7% Official Levies",
    category: "core",
    priority: 0.85,
    changefreq: "weekly",
  },
  {
    url: `${BASE_URL}/tools/home-loan-emi-calculator/`,
    title: "Home Loan EMI & Eligibility Calculator — SBI, HDFC & ICICI Rates",
    category: "core",
    priority: 0.85,
    changefreq: "weekly",
  },
  {
    url: `${BASE_URL}/tools/hinjewadi-rental-yield-calculator/`,
    title: "Hinjewadi Rental Yield & Real Estate Cashflow Calculator",
    category: "core",
    priority: 0.85,
    changefreq: "weekly",
  },
  {
    url: `${BASE_URL}/tools/capital-gains-tax-calculator/`,
    title: "Section 54 Capital Gains Tax Reinvestment Saver Calculator",
    category: "core",
    priority: 0.85,
    changefreq: "weekly",
  },
  {
    url: `${BASE_URL}/tools/construction-linked-payment-calculator/`,
    title:
      "Mahindra Rivenza Construction-Linked Payment (CLP) & Slab Milestone Calculator",
    category: "core",
    priority: 0.9,
    changefreq: "weekly",
  },
  {
    url: `${BASE_URL}/pune-real-estate/`,
    title:
      "Pune Real Estate Market 2026: Property Prices, Micro-Markets & Investment Guide",
    category: "core",
    priority: 0.95,
    changefreq: "daily",
    images: PRIMARY_IMAGES.slice(0, 3),
  },
  {
    url: `${BASE_URL}/flats-in-pune/`,
    title: "Flats in Pune 2026: Buy 2, 3 & 4 BHK Apartments in Top Localities",
    category: "core",
    priority: 0.95,
    changefreq: "daily",
    images: PRIMARY_IMAGES.slice(0, 2),
  },
  {
    url: `${BASE_URL}/new-projects-in-pune/`,
    title: "New Residential Projects in Pune 2026: Upcoming Launches & Offers",
    category: "core",
    priority: 0.95,
    changefreq: "daily",
    images: PRIMARY_IMAGES.slice(0, 2),
  },
  {
    url: `${BASE_URL}/luxury-apartments-in-pune/`,
    title: "Luxury Apartments in Pune: 3 & 4 BHK Sky Villas & Resort Living",
    category: "core",
    priority: 0.95,
    changefreq: "daily",
    images: PRIMARY_IMAGES.slice(0, 3),
  },
  {
    url: `${BASE_URL}/contact/`,
    title: "Mahindra Rivenza Advisory Desk, Phone & Site Office",
    category: "core",
    priority: 0.92,
    changefreq: "weekly",
    images: [PRIMARY_IMAGES[0]],
  },
  {
    url: `${BASE_URL}/site-visit/`,
    title: "Book VIP Site Visit to Mahindra Rivenza 4 BHK Show Residence",
    category: "core",
    priority: 0.95,
    changefreq: "daily",
    images: [PRIMARY_IMAGES[0]],
  },
  {
    url: `${BASE_URL}/gallery/`,
    title: "Photo Gallery & 3D Architectural Renders | Mahindra Rivenza",
    category: "core",
    priority: 0.92,
    changefreq: "weekly",
    images: PRIMARY_IMAGES,
  },
  {
    url: `${BASE_URL}/construction-status/`,
    title:
      "Mahindra Rivenza Construction Status & Ground Milestone Tracker 2026",
    category: "core",
    priority: 0.93,
    changefreq: "daily",
    images: [PRIMARY_IMAGES[0]],
  },
  {
    url: `${BASE_URL}/virtual-tour/`,
    title: "3D Virtual Tour & 4 BHK Show Residence Video Walkthrough",
    category: "core",
    priority: 0.94,
    changefreq: "weekly",
    images: [PRIMARY_IMAGES[0]],
  },
  {
    url: `${BASE_URL}/events/`,
    title: "Mahindra Rivenza VIP Preview Weekend & Exclusive Site Visit",
    category: "core",
    priority: 0.92,
    changefreq: "weekly",
    images: [PRIMARY_IMAGES[0]],
  },
  {
    url: `${BASE_URL}/how-to-buy/`,
    title: "How to Book a Flat at Mahindra Rivenza — 10-Step Buying Guide",
    category: "core",
    priority: 0.91,
    changefreq: "monthly",
    images: [PRIMARY_IMAGES[0]],
  },
  {
    url: `${BASE_URL}/investment-guide/`,
    title: "Mahindra Rivenza Investment Guide 2026 — ROI, Rental Yield & Appreciation",
    category: "core",
    priority: 0.93,
    changefreq: "weekly",
    images: [PRIMARY_IMAGES[0]],
  },
  {
    url: `${BASE_URL}/google-business-profile/`,
    title:
      "Mahindra Rivenza Google Business Profile, Sales Gallery & Map Pin | Pune",
    category: "core",
    priority: 0.95,
    changefreq: "daily",
    images: PRIMARY_IMAGES.slice(0, 2),
  },
  {
    url: `${BASE_URL}/privacy-policy/`,
    title:
      "Privacy Policy & Data Protection Notice — Authorized Channel Partner & Mahindra Rivenza",
    category: "core",
    priority: 0.6,
    changefreq: "monthly",
  },
  {
    url: `${BASE_URL}/terms-of-use/`,
    title:
      "Terms of Use & Legal Conditions — Authorized Channel Partner & Mahindra Rivenza",
    category: "core",
    priority: 0.6,
    changefreq: "monthly",
  },
  {
    url: `${BASE_URL}/disclaimer/`,
    title:
      "Statutory Disclaimer & MahaRERA Compliance Notice — Authorized Channel Partner",
    category: "core",
    priority: 0.6,
    changefreq: "monthly",
  },
  {
    url: `${BASE_URL}/near/`,
    title: "Flats Near Hinjewadi IT Parks [Starts ₹90L*] Mahindra Rivenza",
    category: "core",
    priority: 0.95,
    changefreq: "daily",
    images: PRIMARY_IMAGES.slice(0, 2),
  },
  {
    url: `${BASE_URL}/near/schools/`,
    title: "Flats Near Top Schools in Baner & Balewadi [Starts ₹90L*] Rivenza",
    category: "core",
    priority: 0.92,
    changefreq: "weekly",
    images: [PRIMARY_IMAGES[0]],
  },
  {
    url: `${BASE_URL}/near/hospitals/`,
    title: "Flats Near Jupiter & Manipal Hospital Baner [Starts ₹90L*] Rivenza",
    category: "core",
    priority: 0.92,
    changefreq: "weekly",
    images: [PRIMARY_IMAGES[0]],
  },
  {
    url: `${BASE_URL}/near/metro/`,
    title: "Flats Near Pune Metro Line 3 Stations [Starts ₹90L*] Rivenza",
    category: "core",
    priority: 0.93,
    changefreq: "daily",
    images: [PRIMARY_IMAGES[0]],
  },
  {
    url: `${BASE_URL}/compare/`,
    title: "Mahindra Rivenza Comparisons [Godrej, VTP, Kolte Patil] Pune",
    category: "core",
    priority: 0.95,
    changefreq: "daily",
    images: PRIMARY_IMAGES.slice(0, 2),
  },
  {
    url: `${BASE_URL}/connectivity/`,
    title: "Mahindra Rivenza Connectivity [Metro Line 3, Ring Road] Pune",
    category: "core",
    priority: 0.94,
    changefreq: "weekly",
    images: [PRIMARY_IMAGES[0]],
  },
  {
    url: `${BASE_URL}/nri/`,
    title: "Mahindra Rivenza Global NRI Real Estate Desks [Dubai, USA, UK]",
    category: "core",
    priority: 0.93,
    changefreq: "weekly",
    images: [PRIMARY_IMAGES[0]],
  },
  {
    url: `${BASE_URL}/brand/projects/`,
    title: "Mahindra Lifespaces Projects in Pune [Rivenza, Citadel, IvyLush]",
    category: "core",
    priority: 0.92,
    changefreq: "weekly",
    images: [PRIMARY_IMAGES[1]],
  },
  {
    url: `${BASE_URL}/press/`,
    title: "Mahindra Rivenza Press Room, Media Assets & Digital PR Kit",
    category: "core",
    priority: 0.9,
    changefreq: "weekly",
    images: PRIMARY_IMAGES.slice(0, 3),
  },
];

// 02. RESIDENCE TYPOLOGY HUBS
export const RESIDENCES_PAGES: SitemapEntry[] = [
  {
    url: `${BASE_URL}/residences/`,
    title: "Luxury Residences Directory — 2, 3 & 4 BHK Collection",
    category: "residences",
    priority: 0.9,
    changefreq: "daily",
    images: [PRIMARY_IMAGES[0]],
  },
  {
    url: `${BASE_URL}/residences/2-bhk/`,
    title: "2 BHK Luxury Flats at Mahindra Rivenza — 688 to 855 Sq.Ft.",
    category: "residences",
    priority: 0.92,
    changefreq: "daily",
    images: [PRIMARY_IMAGES[6]],
  },
  {
    url: `${BASE_URL}/residences/3-bhk/`,
    title: "3 BHK Deluxe & Ultra Luxury Residences — 995 to 1,206 Sq.Ft.",
    category: "residences",
    priority: 0.92,
    changefreq: "daily",
    images: [PRIMARY_IMAGES[0]],
  },
  {
    url: `${BASE_URL}/residences/4-bhk/`,
    title: "4 BHK Luxury Sky Estates & Show Residence — 1,615 to 1,650 Sq.Ft.",
    category: "residences",
    priority: 0.92,
    changefreq: "daily",
    images: [PRIMARY_IMAGES[0]],
  },
  {
    url: `${BASE_URL}/residences/2-bhk-premium/`,
    title: "2 BHK Premium Residences — 688 Sq.Ft. Starting ₹90 Lakhs*",
    category: "residences",
    priority: 0.85,
    changefreq: "weekly",
  },
  {
    url: `${BASE_URL}/residences/3-bhk-signature/`,
    title: "3 BHK Signature Residences with Double-Height Balconies",
    category: "residences",
    priority: 0.85,
    changefreq: "weekly",
  },
  {
    url: `${BASE_URL}/residences/4-bhk-penthouse/`,
    title: "4 BHK Luxury Penthouses with 270° Panoramic Hill Views",
    category: "residences",
    priority: 0.85,
    changefreq: "weekly",
  },
  {
    url: `${BASE_URL}/residences/1-bhk-fusion/`,
    title: "1 BHK Smart Fusion Suites at Mahindra Mahalunge",
    category: "residences",
    priority: 0.8,
    changefreq: "weekly",
  },
  {
    url: `${BASE_URL}/residences/duplex-penthouse/`,
    title: "Duplex Penthouses with Private Terrace Decks",
    category: "residences",
    priority: 0.82,
    changefreq: "weekly",
  },
  {
    url: `${BASE_URL}/residences/affordable-luxury/`,
    title: "Affordable Luxury Homes in Baner Annex Mahalunge Pune",
    category: "residences",
    priority: 0.82,
    changefreq: "weekly",
  },
  {
    url: `${BASE_URL}/residences/vastu-compliant/`,
    title: "100% Vastu-Compliant East-Facing Residences",
    category: "residences",
    priority: 0.85,
    changefreq: "weekly",
  },
  {
    url: `${BASE_URL}/residences/nri-investment/`,
    title: "NRI Real Estate Investment Guide & High-Yield Rental Returns",
    category: "residences",
    priority: 0.85,
    changefreq: "weekly",
  },
  {
    url: `${BASE_URL}/residences/west-facing/`,
    title: "Scenic West-Facing Sunset Homes with Sahyadri Views",
    category: "residences",
    priority: 0.8,
    changefreq: "weekly",
  },
  {
    url: `${BASE_URL}/residences/north-east-facing/`,
    title: "North-East Facing Vastu Sanctum Residences",
    category: "residences",
    priority: 0.8,
    changefreq: "weekly",
  },
];

// 03. WEST PUNE LOCALITIES & MICRO-MARKETS
export const WEST_PUNE_SLUGS = [
  {
    slug: "mahalunge-real-estate",
    name: "Mahalunge Real Estate & Investment Growth",
  },
  {
    slug: "nande-real-estate",
    name: "Nande Real Estate, Baner Annex Corridors",
  },
  {
    slug: "maan-real-estate",
    name: "Maan Real Estate & Hinjewadi Phase 3 Hub",
  },
  {
    slug: "hinjewadi-residential-projects",
    name: "Hinjewadi Residential Projects & IT Hub Living",
  },
  {
    slug: "baner-residential-projects",
    name: "Baner Residential Projects & Baner Annex Living",
  },
  {
    slug: "balewadi-residential-projects",
    name: "Balewadi Residential Projects & High Street Corridor",
  },
  {
    slug: "wakad-residential-projects",
    name: "Wakad Residential Projects & Highway Connectivity",
  },
  {
    slug: "tathawade-residential-projects",
    name: "Tathawade Residential Projects & Educational Belt",
  },
  {
    slug: "punawale-residential-projects",
    name: "Punawale Real Estate & Affordable Corridors",
  },
  {
    slug: "bavdhan-residential-projects",
    name: "Bavdhan Residential Projects & Kothrud Proximity",
  },
  {
    slug: "sus-residential-projects",
    name: "Sus Residential Projects & Pashan-Baner Ridge",
  },
  {
    slug: "ravet-residential-projects",
    name: "Ravet Residential Projects & Expressway Junction",
  },
  {
    slug: "pashan-residential-projects",
    name: "Pashan Residential Projects & Lake Enclave",
  },
  {
    slug: "aundh-residential-projects",
    name: "Aundh Residential Projects & High-Street Corridor",
  },
  {
    slug: "someshwarwadi-residential-projects",
    name: "Someshwarwadi Real Estate & Valley Living",
  },
  {
    slug: "marunji-residential-projects",
    name: "Marunji Real Estate & Hinjewadi Phase 2 SEZ",
  },
  {
    slug: "pimple-nilakh-residential-projects",
    name: "Pimple Nilakh Luxury Flats & Riverside Bridge",
  },
  {
    slug: "pimple-saudagar-residential-projects",
    name: "Pimple Saudagar Properties & Linear Garden",
  },
  {
    slug: "rahatani-residential-projects",
    name: "Rahatani Real Estate & Wakad Annex Living",
  },
  {
    slug: "chinchwad-residential-projects",
    name: "Chinchwad Residential Projects & Auto Cluster",
  },
  {
    slug: "nigdi-pradhikaran-real-estate",
    name: "Nigdi Pradhikaran Planned Green Sector Living",
  },
  {
    slug: "akurdi-residential-projects",
    name: "Akurdi Real Estate & D.Y. Patil University Hub",
  },
  {
    slug: "thergaon-residential-projects",
    name: "Thergaon Properties & Aditya Birla Hospital",
  },
  {
    slug: "kiwale-residential-projects",
    name: "Kiwale Properties & Mumbai Expressway Entry",
  },
  {
    slug: "mamurdi-residential-projects",
    name: "Mamurdi Real Estate & Dehu Road Foothills",
  },
  {
    slug: "balewadi-high-street-real-estate",
    name: "Balewadi High Street Dining & Luxury Living",
  },
  {
    slug: "kothrud-residential-projects",
    name: "Kothrud Luxury Residences & Chandani Chowk Link",
  },
  {
    slug: "senapati-bapat-road-real-estate",
    name: "Senapati Bapat Road Prime Living & ICC Tech Park",
  },
];

export const LOCATIONS_PAGES: SitemapEntry[] = westPuneLocalityData.map(
  (item) => ({
    url: `${BASE_URL}/west-pune/${item.slug}/`,
    title: `${item.name} — Mahindra Rivenza Pune Connectivity & Real Estate Guide`,
    category: "locations",
    priority: 0.8,
    changefreq: "weekly",
  }),
);

// 04. COMMERCIAL IT PARKS & TECH HUBS (/near/*)
export const TECH_PARKS_SLUGS = [
  {
    slug: "flats-near-infosys-hinjewadi",
    name: "Flats Near Infosys Hinjewadi Phase 1 & 2",
  },
  {
    slug: "flats-near-wipro-circle-hinjewadi",
    name: "Flats Near Wipro Circle Hinjewadi",
  },
  {
    slug: "flats-near-tcs-sahyadri-park-hinjewadi",
    name: "Flats Near TCS Sahyadri Park Hinjewadi Phase 3",
  },
  {
    slug: "flats-near-embassy-techzone-hinjewadi",
    name: "Flats Near Embassy TechZone Hinjewadi",
  },
  {
    slug: "flats-near-cognizant-hinjewadi",
    name: "Flats Near Cognizant Hinjewadi",
  },
  {
    slug: "flats-near-quadron-business-park-hinjewadi",
    name: "Flats Near Quadron Business Park",
  },
  {
    slug: "flats-near-balewadi-high-street",
    name: "Flats Near Balewadi High Street & Baner",
  },
  {
    slug: "flats-near-amar-paradigm-baner",
    name: "Flats Near Amar Paradigm Baner",
  },
  {
    slug: "flats-near-eon-free-zone-kharadi",
    name: "Flats Near EON Free Zone Kharadi",
  },
  {
    slug: "flats-near-world-trade-center-pune",
    name: "Flats Near World Trade Center Pune",
  },
  {
    slug: "flats-near-cybercity-magarpatta",
    name: "Flats Near Cybercity Magarpatta",
  },
  {
    slug: "flats-near-panchshil-business-park-baner",
    name: "Flats Near Panchshil Business Park Baner",
  },
  {
    slug: "flats-near-icc-tech-park-senapati-bapat-road",
    name: "Flats Near ICC Tech Park Senapati Bapat Road",
  },
  {
    slug: "flats-near-cerebrum-it-park-kalyani-nagar",
    name: "Flats Near Cerebrum IT Park Kalyani Nagar",
  },
  {
    slug: "flats-near-commerzone-yerwada",
    name: "Flats Near Commerzone Yerwada",
  },
  {
    slug: "flats-near-weikfield-it-citi-info-park",
    name: "Flats Near Weikfield IT Citi Info Park",
  },
  {
    slug: "flats-near-synechron-hinjewadi",
    name: "Flats Near Synechron Hinjewadi Phase 1",
  },
  {
    slug: "flats-near-barclays-hinjewadi",
    name: "Flats Near Barclays Global Service Centre Hinjewadi",
  },
  {
    slug: "flats-near-kpit-hinjewadi",
    name: "Flats Near KPIT Technologies Hinjewadi",
  },
  {
    slug: "flats-near-hexaware-hinjewadi",
    name: "Flats Near Hexaware Technologies Hinjewadi Phase 3",
  },
  {
    slug: "flats-near-veritas-baner",
    name: "Flats Near Veritas Technologies Baner",
  },
  { slug: "flats-near-siemens-balewadi", name: "Flats Near Siemens Balewadi" },
  {
    slug: "flats-near-mindspace-hinjewadi",
    name: "Flats Near Mindspace IT Park Hinjewadi",
  },
  {
    slug: "flats-near-cummins-balewadi",
    name: "Flats Near Cummins India Campus Balewadi",
  },
  {
    slug: "flats-near-tech-mahindra-hinjewadi",
    name: "Flats Near Tech Mahindra Hinjewadi Phase 3",
  },
  {
    slug: "flats-near-capgemini-hinjewadi",
    name: "Flats Near Capgemini Hinjewadi Phase 3",
  },
  {
    slug: "flats-near-persistent-hinjewadi",
    name: "Flats Near Persistent Systems Hinjewadi",
  },
  {
    slug: "flats-near-eaton-pune",
    name: "Flats Near Eaton Innovation Center Pune",
  },
  {
    slug: "flats-near-nvidia-pune",
    name: "Flats Near NVIDIA Pune Technology Centre",
  },
  {
    slug: "flats-near-credit-suisse-pune",
    name: "Flats Near UBS Credit Suisse Hinjewadi",
  },
  {
    slug: "flats-near-atos-syntel-hinjewadi",
    name: "Flats Near Atos Syntel Hinjewadi",
  },
  {
    slug: "flats-near-qualcomm-pune",
    name: "Flats Near Qualcomm India Design Centre",
  },
];

export const TECH_PARKS_PAGES: SitemapEntry[] = techParkData.map((item) => ({
  url: `${BASE_URL}/near/${item.slug}/`,
  title: `${item.name} — Commute Time & Proximity Guide`,
  category: "techparks",
  priority: 0.78,
  changefreq: "weekly",
}));

// 05. CONNECTIVITY & INFRASTRUCTURE CORRIDORS (/connectivity/*)
export const CONNECTIVITY_SLUGS = connectivityData.map((item) => ({
  slug: item.slug,
  name: item.infrastructureName,
}));

export const CONNECTIVITY_PAGES: SitemapEntry[] = connectivityData.map(
  (item) => ({
    url: `${BASE_URL}/connectivity/${item.slug}/`,
    title: `${item.infrastructureName} — Infrastructure & Commute Benchmark`,
    category: "connectivity",
    priority: 0.78,
    changefreq: "weekly",
  }),
);

// 06. COMPETITIVE COMPARISON MATRIX (/compare/*)
export const COMPARISONS_SLUGS = [
  {
    slug: "mahindra-rivenza-mahalunge-vs-godrej-hillside",
    name: "Mahindra Rivenza vs Godrej Hillside Mahalunge",
  },
  {
    slug: "mahindra-rivenza-mahalunge-vs-vtp-blue-waters",
    name: "Mahindra Rivenza vs VTP Blue Waters Mahalunge",
  },
  {
    slug: "mahindra-rivenza-mahalunge-vs-kolte-patil-life-republic",
    name: "Mahindra Rivenza vs Kolte Patil Life Republic Hinjewadi",
  },
  {
    slug: "mahindra-rivenza-mahalunge-vs-lodha-panache-hinjewadi",
    name: "Mahindra Rivenza vs Lodha Panache Hinjewadi",
  },
  {
    slug: "mahindra-rivenza-mahalunge-vs-wakad-real-estate",
    name: "Mahalunge vs Wakad Real Estate Comparison",
  },
  {
    slug: "mahindra-rivenza-mahalunge-vs-baner-real-estate",
    name: "Mahalunge vs Baner Real Estate Price & ROI Comparison",
  },
  {
    slug: "mahindra-ivylush-vs-godrej-infinity",
    name: "Mahindra Ivylush vs Godrej Infinity Kharadi",
  },
  {
    slug: "mahindra-citadel-vs-kohinoor-grandeur",
    name: "Mahindra Citadel vs Kohinoor Grandeur Pimpri",
  },
  {
    slug: "mahindra-happinest-vs-rohan-ananta",
    name: "Mahindra Happinest Tathawade vs Rohan Ananta",
  },
  {
    slug: "mahindra-rivenza-lifespaces-vs-godrej-properties-pune",
    name: "Mahindra Lifespaces vs Godrej Properties Pune Track Record",
  },
  {
    slug: "mahindra-rivenza-mahalunge-vs-megapolis-hinjewadi",
    name: "Mahindra Rivenza vs Megapolis Hinjewadi Phase 3",
  },
  {
    slug: "mahindra-rivenza-mahalunge-vs-shapoorji-pallonji-sensorium",
    name: "Mahindra Rivenza vs Shapoorji Pallonji Sensorium Hinjewadi",
  },
  {
    slug: "mahindra-citadel-vs-runwal-elixir-pimpri",
    name: "Mahindra Citadel vs Runwal Elixir Pimpri",
  },
  {
    slug: "mahindra-rivenza-mahalunge-vs-kolte-patil-24k-majestic",
    name: "Mahindra Rivenza vs Kolte Patil 24K Majestic",
  },
  {
    slug: "mahindra-rivenza-vs-vtp-earth-one",
    name: "Mahindra Rivenza vs VTP Earth One Mahalunge",
  },
  {
    slug: "mahindra-rivenza-vs-godrej-woodsville",
    name: "Mahindra Rivenza vs Godrej Woodsville Hinjewadi",
  },
  {
    slug: "mahindra-rivenza-vs-rohan-harita",
    name: "Mahindra Rivenza vs Rohan Harita Tathawade",
  },
  {
    slug: "mahindra-rivenza-vs-kasturi-balmoral-riverside",
    name: "Mahindra Rivenza vs Kasturi The Balmoral Riverside Balewadi",
  },
  {
    slug: "mahindra-rivenza-vs-pride-world-city",
    name: "Mahindra Rivenza vs Pride World City Charholi",
  },
  {
    slug: "mahindra-rivenza-vs-amar-landmark",
    name: "Mahindra Rivenza vs Amar Landmark Baner",
  },
  {
    slug: "mahindra-rivenza-vs-shapoorji-joyville-hinjewadi",
    name: "Mahindra Rivenza vs Shapoorji Joyville Hinjewadi",
  },
  {
    slug: "mahindra-rivenza-vs-vilas-javdekar-yashwin",
    name: "Mahindra Rivenza vs VJ Yashwin Hinjewadi",
  },
  {
    slug: "mahindra-rivenza-vs-kalpataru-jade-baner",
    name: "Mahindra Rivenza vs Kalpataru Jade Baner",
  },
  {
    slug: "mahindra-rivenza-vs-kohinoor-courtyard-one",
    name: "Mahindra Rivenza vs Kohinoor Courtyard One Wakad",
  },
  {
    slug: "mahindra-rivenza-vs-gera-isle-royale",
    name: "Mahindra Rivenza vs Gera Isle Royale Bavdhan",
  },
];

export const COMPARISONS_PAGES: SitemapEntry[] = COMPARISONS_SLUGS.map(
  (item) => ({
    url: `${BASE_URL}/compare/${item.slug}/`,
    title: `${item.name} — Detailed Feature, Carpet Area & Pricing Comparison`,
    category: "comparisons",
    priority: 0.75,
    changefreq: "weekly",
  }),
);

// 07. MAHINDRA PORTFOLIO PROJECTS (/brand/projects/*)
export const BRAND_PROJECTS_SLUGS = [
  {
    slug: "mahindra-mahalunge-pune",
    name: "Mahindra Rivenza Mahalunge Pune (Flagship)",
  },
  {
    slug: "mahindra-ivylush-kharadi-annex",
    name: "Mahindra Ivylush Kharadi Annex",
  },
  {
    slug: "mahindra-citadel-pimpri-metro",
    name: "Mahindra Citadel Pimpri Metro Station",
  },
  {
    slug: "mahindra-happinest-tathawade",
    name: "Mahindra Happinest Tathawade Pune",
  },
  { slug: "mahindra-antheia-pimpri", name: "Mahindra Antheia Pimpri Pune" },
  { slug: "mahindra-centralis-pimpri", name: "Mahindra Centralis Pimpri Pune" },
  {
    slug: "mahindra-nestalgia-pimpri",
    name: "Mahindra Nestalgia Pimpri Chinchwad",
  },
  {
    slug: "mahindra-lartista-sopan-baug",
    name: "Mahindra L'Artista Sopan Baug Pune",
  },
  { slug: "mahindra-woods-pimpri", name: "Mahindra The Woods Wakad Pimpri" },
];

export const BRAND_PROJECTS_PAGES: SitemapEntry[] = brandProjectData.map(
  (item) => ({
    url: `${BASE_URL}/brand/projects/${item.slug}/`,
    title: `${item.name} — Project Review, Amenities & Status`,
    category: "projects",
    priority: 0.78,
    changefreq: "weekly",
    lastmod: CURRENT_DATE,
    images: [PRIMARY_IMAGES[0]],
  }),
);

// 07b. MAHINDRA RIVENZA EXPANSION CORRIDOR DOSSIERS (/mahindra-rivenza/*)
export const RIVENZA_CORRIDOR_PAGES: SitemapEntry[] = rievenzaCorridorData
  .filter((item) => item.slug !== "brochure-download-pdf")
  .map((item) => ({
    url: `${BASE_URL}/mahindra-rivenza/${item.slug}/`,
    title: item.metaTitle,
    category: "core",
    priority: 0.88,
    changefreq: "daily",
    images: [PRIMARY_IMAGES[0]],
  }));

// 08. EDITORIAL ARTICLES & MARKET GUIDES (/articles/*)
export const ARTICLES_SLUGS = [
  {
    slug: "mahindra-rivenza-mahalunge-nande-maan-growth-corridor",
    name: "Why Mahalunge-Nande-Maan is Pune’s Next Billion-Dollar Corridor",
  },
  {
    slug: "mahindra-rivenza-nande-mahalunge-land-acquisition-guide",
    name: "Mahindra Lifespaces Acquires 13.46 Acres in Nande-Mahalunge",
  },
  {
    slug: "mahindra-rivenza-mahalunge-pin-code-connectivity-infrastructure-guide-2026",
    name: "Mahalunge Pin Code 412115 Connectivity & Infrastructure Guide",
  },
  {
    slug: "mahindra-rivenza-mahindra-lifespaces-pune-track-record-legacy",
    name: "Mahindra Lifespaces Pune Residential Track Record & Delivery Legacy",
  },
  {
    slug: "mahindra-rivenza-launch-price-carpet-area-analysis-2026",
    name: "Mahindra Rivenza Launch Price & Carpet Area Analysis 2026",
  },
  {
    slug: "mahindra-rivenza-13-acres-mahalunge-project-preview",
    name: "Mahindra Lifespaces 13.46 Acres Mahalunge Township Project Preview",
  },
  {
    slug: "mahindra-rivenza-mahalunge-upcoming-project-guide",
    name: "Mahindra Lifespaces Mahalunge Upcoming Project Complete Guide",
  },
  {
    slug: "mahindra-rivenza-vs-baner-vs-hinjewadi-roi-yield",
    name: "Mahindra Rivenza vs Baner vs Hinjewadi Rental Yield & ROI Analysis",
  },
  {
    slug: "mahindra-rivenza-pune-inner-ring-road-west-pune-real-estate",
    name: "Pune Inner Ring Road Impact on West Pune Real Estate Appreciation",
  },
  {
    slug: "mahindra-rivenza-vs-godrej-vtp-kolte-patil",
    name: "Mahindra Mahalunge vs Godrej vs VTP vs Kolte Patil Developer Comparison",
  },
  {
    slug: "mahindra-rivenza-mahalunge-property-prices-investment-trends",
    name: "Mahalunge Property Prices & 5-Year Capital Appreciation Trends",
  },
  {
    slug: "mahindra-rivenza-schools-hospitals-it-parks-near-mahalunge",
    name: "Top Schools, Hospitals & IT Parks Within 15 Mins of Mahalunge",
  },
  {
    slug: "mahindra-rivenza-west-pune-real-estate-complete-2026-guide",
    name: "West Pune Real Estate Complete 2026 Buyer & Investor Guide",
  },
  {
    slug: "mahindra-rivenza-nande-mahalunge-maan-real-estate-guide",
    name: "Nande-Mahalunge-Maan Micro-Market Comprehensive Investment Guide",
  },
  {
    slug: "mahindra-rivenza-pmrda-town-planning-scheme-mahalunge",
    name: "PMRDA Town Planning Scheme (TPS) Mahalunge Infrastructure Masterplan",
  },
  {
    slug: "mahindra-rivenza-mahalunge-vs-baner-vs-hinjewadi",
    name: "Mahalunge vs Baner vs Hinjewadi Comprehensive Location Comparison",
  },
  {
    slug: "mahindra-rivenza-flats-under-1-crore-in-west-pune",
    name: "Flats Under 1 Crore in West Pune: Best Projects & 2 BHK Guide",
  },
  {
    slug: "mahindra-rivenza-luxury-flats-under-2-crore-in-pune",
    name: "Luxury Flats Under 2 Crore in Pune: 3 BHK Price Analysis",
  },
  {
    slug: "mahindra-rivenza-flats-near-pune-metro-line-3",
    name: "Flats Near Pune Metro Line 3 Hinjewadi-Shivajinagar",
  },
  {
    slug: "mahindra-rivenza-ready-possession-vs-under-construction-pune",
    name: "Ready Possession vs Under Construction Flats in Pune",
  },
  {
    slug: "mahindra-rivenza-cost-sheet-pricing-breakdown-2026",
    name: "Mahindra Rivenza Cost Sheet Breakdown & All-Inclusive Pricing 2026",
  },
  {
    slug: "mahindra-rivenza-rent-vs-buy-hinjewadi-mahalunge-2026",
    name: "Rent vs Buy in Hinjewadi-Mahalunge 2026: 10-Year Financial Model",
  },
  {
    slug: "mahindra-rivenza-rera-possession-milestones-escrow",
    name: "Mahindra Rivenza MahaRERA Compliance, Milestones & Escrow Security",
  },
  {
    slug: "mahindra-rivenza-hinjewadi-mahalunge-bridge-connectivity-status-2026",
    name: "Hinjewadi-Mahalunge Mula River Bridge Status 2026: Route Map & Commute Impact",
  },
  {
    slug: "mahindra-rivenza-construction-status-updates-2026",
    name: "Mahindra Rivenza Construction Status 2026: Live Site Progress & Milestones",
  },
  {
    slug: "mahindra-rivenza-sample-flat-virtual-tour-review",
    name: "Mahindra Rivenza Sample Flat Review: 2 & 3 BHK Walkthrough & Tour",
  },
  {
    slug: "mahindra-rivenza-bank-loan-approvals-sbi-hdfc-icici",
    name: "Mahindra Rivenza Bank Loan Approvals: SBI, HDFC, ICICI & Home Loan Guide",
  },
  {
    slug: "mahindra-rivenza-maintenance-charges-breakdown-pune",
    name: "Mahindra Rivenza Maintenance Charges Breakdown: Per Sq Ft & Society Fund Guide",
  },
  {
    slug: "mahindra-rivenza-possession-date-handover-timeline-2026",
    name: "Mahindra Rivenza Possession Date & Handover Timeline: Phase 1 & 2 RERA Schedule",
  },
  {
    slug: "mahindra-rivenza-igbc-gold-net-zero-biophilic-architecture-2026",
    name: "Mahindra Rivenza IGBC Gold & Net Zero Biophilic Architecture 2026",
  },
  {
    slug: "mahindra-rivenza-nri-investment-guide-fema-nre-nro-pune-2026",
    name: "Mahindra Rivenza NRI Investment Guide 2026: FEMA, NRE/NRO & ROI",
  },
  {
    slug: "mahindra-rivenza-clubhouse-44000-sqft-amenities-lifestyle-guide",
    name: "Mahindra Rivenza ~44,000 Sq.Ft. Clubhouse & 50+ Amenities Guide",
  },
  {
    slug: "mahindra-rivenza-and-mahindra-lifespaces-mumbai-projects-2026",
    name: "Mahindra Lifespaces Mumbai Residential Projects Portfolio 2026",
  },
  {
    slug: "mahindra-rivenza-pune-vs-mumbai-real-estate-investment-2026",
    name: "Mahindra Lifespaces Pune vs Mumbai Real Estate Investment Guide 2026",
  },
  {
    slug: "mahindra-rivenza-phase-1-vs-phase-2-maharera-comparison-2026",
    name: "Mahindra Rivenza Phase 1 vs Phase 2 MahaRERA & Pricing Comparison",
  },
  {
    slug: "mahindra-rivenza-internal-towers-carpet-area-2-3-4-bhk-guide-2026",
    name: "Mahindra Rivenza Internal Collections: 2 BHK Optima, 3 BHK Deluxe & 4 BHK Sky Villas",
  },
  {
    slug: "mahindra-rivenza-baner-annex-mahalunge-master-plan-artifacts-2026",
    name: "Mahindra Rivenza Master Plan Artifacts, Aluform Specs & PMRDA TP Scheme 1",
  },
  {
    slug: "mahindra-rivenza-sunken-aqua-bar-clubhouse-sports-amenities-2026",
    name: "Mahindra Rivenza Sunken Aqua Bar & ~44,000 Sq.Ft. Clubhouse Guide",
  },
  {
    slug: "mahindra-rivenza-baner-annex-mahalunge-complete-buyer-faq-dossier-2026",
    name: "Mahindra Rivenza Baner Annex Mahalunge Complete Buyer FAQ Dossier 2026",
  },
  {
    slug: "pune-real-estate-buyers-checklist-maharera-stamp-duty-2026",
    name: "Pune Real Estate Buyer's Checklist 2026: MahaRERA, 7% Stamp Duty & 5% GST Guide",
  },
  {
    slug: "mahindra-rivenza-vs-pune-it-corridor-baner-hinjewadi-kharadi-2026",
    name: "Pune IT Corridor Comparison 2026: Baner Annex–Mahalunge vs Hinjewadi vs Kharadi vs Wakad",
  },
  {
    slug: "mahindra-rivenza-brochure-floor-plan-artifacts-download-guide-2026",
    name: "Mahindra Rivenza Official Brochure, Floor Plans & Layout Artifacts Guide (2026)",
  },
  {
    slug: "mahindra-lifespaces-pune-projects-comparison-rivenza-citadel-ivylush-2026",
    name: "Mahindra Lifespaces Pune Projects Compared: Rivenza vs Citadel vs IvyLush vs Happinest (2026)",
  },
  {
    slug: "mahindra-rivenza-baner-annex-resale-rental-yield-appreciation-faq-2026",
    name: "Mahindra Rivenza Rental Yield, Resale Potential & Appreciation FAQ (2026)",
  },
];

export const ARTICLES_PAGES: SitemapEntry[] = ARTICLES_SLUGS.map((item) => ({
  url: `${BASE_URL}/articles/${item.slug}/`,
  title: `${item.name} — Real Estate Editorial Analysis`,
  category: "articles",
  priority: 0.68,
  changefreq: "monthly",
}));

// 09. INTERNATIONAL SCHOOLS PROXIMITY (/near/schools/*)
export const SCHOOLS_PAGES: SitemapEntry[] = schoolData.map((item) => ({
  url: `${BASE_URL}/near/schools/${item.slug}/`,
  title: `${item.name} — Family Living & Proximity Guide`,
  category: "schools",
  priority: 0.78,
  changefreq: "weekly",
  lastmod: CURRENT_DATE,
}));

// 10. GLOBAL NRI INVESTMENT PORTALS (/nri/*)
export const NRI_PAGES: SitemapEntry[] = nriPortalsData.map((item) => ({
  url: `${BASE_URL}/nri/${item.slug}/`,
  title: `Mahindra Rivenza Global NRI Investment — ${item.countryOrRegion}`,
  category: "nri",
  priority: 0.85,
  changefreq: "weekly",
  lastmod: CURRENT_DATE,
}));

// 11. HEALTHCARE & SUPER-SPECIALTY HOSPITALS (/near/hospitals/*)
export const HOSPITALS_PAGES: SitemapEntry[] = hospitalData.map((item) => ({
  url: `${BASE_URL}/near/hospitals/${item.slug}/`,
  title: `${item.name} — Healthcare & Wellness Living Guide`,
  category: "hospitals",
  priority: 0.78,
  changefreq: "weekly",
  lastmod: CURRENT_DATE,
}));

// 12. PUNE METRO LINE 3 TRANSIT STATIONS (/near/metro/*)
export const METRO_PAGES: SitemapEntry[] = metroData.map((item) => ({
  url: `${BASE_URL}/near/metro/${item.slug}/`,
  title: `${item.name} — Transit & Commuter Living Guide`,
  category: "metro",
  priority: 0.8,
  changefreq: "weekly",
  lastmod: CURRENT_DATE,
}));

// 13. GOOGLE WEB STORIES (/web-stories/*)
export const WEB_STORIES_PAGES: SitemapEntry[] = [
  {
    url: `${BASE_URL}/web-stories/`,
    title:
      "Google Web Stories — Mahindra Rivenza Baner Annex & Pune Real Estate Market",
    category: "stories",
    priority: 0.85,
    changefreq: "daily",
    lastmod: CURRENT_DATE,
  },
  ...webStoriesData.map((story) => ({
    url: `${BASE_URL}/web-stories/${story.slug}/`,
    title: `${story.title} — Visual Web Story`,
    category: "stories" as const,
    priority: 0.85,
    changefreq: "weekly" as const,
    lastmod: CURRENT_DATE,
    images: [
      {
        loc: story.posterPortrait,
        title: story.title,
        caption: story.metaDescription,
        geo: "Pune, Maharashtra, India",
      },
    ],
  })),
];

// 12. SANCTIONED FLOOR PLANS (/floor-plans/*)
export const FLOOR_PLANS_PAGES: SitemapEntry[] = [
  ...floorPlansData.map((unit) => ({
    url: `${BASE_URL}/floor-plans/${unit.slug}/`,
    title: `${unit.name} Layout & Carpet Specifications`,
    category: "floorplans" as const,
    priority: 0.88,
    changefreq: "weekly" as const,
    lastmod: CURRENT_DATE,
    images: PRIMARY_IMAGES.slice(0, 1),
  })),
];

// 13. COMMUTE & TECH TRANSIT MATRICES (/commute/*)
export const COMMUTE_PAGES: SitemapEntry[] = [
  {
    url: `${BASE_URL}/commute/`,
    title: "Mahindra Rivenza Commute Matrix & Transit Route Dossier",
    category: "commute",
    priority: 0.85,
    changefreq: "weekly",
    lastmod: CURRENT_DATE,
  },
  ...commuteMatrixData.map((dest) => ({
    url: `${BASE_URL}/commute/${dest.slug}/`,
    title: `Mahindra Rivenza to ${dest.destinationName} Travel Time`,
    category: "commute" as const,
    priority: 0.8,
    changefreq: "weekly" as const,
    lastmod: CURRENT_DATE,
  })),
];

// ALL SITEMAP ENTRIES
export const ALL_SITEMAP_ENTRIES: SitemapEntry[] = [
  ...CORE_PAGES,
  ...RESIDENCES_PAGES,
  ...LOCATIONS_PAGES,
  ...TECH_PARKS_PAGES,
  ...SCHOOLS_PAGES,
  ...HOSPITALS_PAGES,
  ...METRO_PAGES,
  ...NRI_PAGES,
  ...WEB_STORIES_PAGES,
  ...CONNECTIVITY_PAGES,
  ...COMPARISONS_PAGES,
  ...BRAND_PROJECTS_PAGES,
  ...RIVENZA_CORRIDOR_PAGES,
  ...ARTICLES_PAGES,
  ...FLOOR_PLANS_PAGES,
  ...COMMUTE_PAGES,
];

// XML GENERATOR HELPERS (Google Pro Compliance)
export const SITEMAP_HREFLANG_LOCALES = [
  "en-IN",
  "en",
  "x-default",
] as const;

export function generateUrlXml(entry: SitemapEntry): string {
  const lastmod = entry.lastmod || CURRENT_DATE;
  const hreflangXml = SITEMAP_HREFLANG_LOCALES.map(
    (lang) => `    <xhtml:link rel="alternate" hreflang="${lang}" href="${entry.url}" />`,
  ).join("\n");

  let imageXml = "";
  if (entry.images && entry.images.length > 0) {
    imageXml = entry.images
      .map(
        (img) => `    <image:image>
      <image:loc>${escapeXml(img.loc)}</image:loc>
      <image:title>${escapeXml(img.title)}</image:title>${img.caption ? `\n      <image:caption>${escapeXml(img.caption)}</image:caption>` : ""}${img.geo ? `\n      <image:geo_location>${escapeXml(img.geo)}</image:geo_location>` : ""}
    </image:image>`,
      )
      .join("\n");
  }

  return `  <url>
    <loc>${entry.url}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority.toFixed(2)}</priority>
${hreflangXml}${imageXml ? `\n${imageXml}` : ""}
  </url>`;
}

export function generateUrlset(entries: SitemapEntry[]): string {
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${entries.map(generateUrlXml).join("\n")}
</urlset>`;
}

export function generateSitemapIndex(sitemapUrls: string[]): string {
  const timestamp = CURRENT_DATE;
  return `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapUrls
  .map(
    (url) => `  <sitemap>
    <loc>${url}</loc>
    <lastmod>${timestamp}</lastmod>
  </sitemap>`,
  )
  .join("\n")}
</sitemapindex>`;
}

function escapeXml(unsafe: string): string {
  return unsafe.replace(/[<>&'"]/g, (c) => {
    switch (c) {
      case "<":
        return "&lt;";
      case ">":
        return "&gt;";
      case "&":
        return "&amp;";
      case "'":
        return "&apos;";
      case '"':
        return "&quot;";
      default:
        return c;
    }
  });
}
