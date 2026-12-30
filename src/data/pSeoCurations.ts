// pSeoCurations.ts - Curated Buyer-Intent Collections for Mahindra Rivenza & Mahindra Pune
// 100% grounded in verified MahaRERA (PR1261012602102 / PM1261012602103) and official project facts.

export interface CuratedResourceLink {
  label: string;
  href: string;
  description: string;
  badge: string;
}

export interface CurationFaq {
  question: string;
  answer: string;
}

export interface CurationCollection {
  slug: string;
  category: "Residences" | "Location & Commute" | "Investment & NRI" | "Compliance & Planning";
  badge: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  tagline: string;
  summary: string;
  buyerPersona: string;
  priceBand: string;
  carpetBand: string;
  keyHighlights: string[];
  curatedLinks: CuratedResourceLink[];
  faqs: CurationFaq[];
  updatedAt: string;
}

export const CURATION_COLLECTIONS: CurationCollection[] = [
  {
    slug: "3-bhk-riverfront-residences",
    category: "Residences",
    badge: "Flagship 3 BHK Curation",
    title: "3 BHK Biophilic & Riverfront Luxury Residences",
    seoTitle: "Curated 3 BHK Flats at Mahindra Rivenza Baner Annex | ₹1.31 Cr* Onwards",
    seoDescription:
      "Explore curated 3 BHK Deluxe & Ultra Luxury residences at Mahindra Rivenza, Baner Annex, Mahalunge (882–1,065 sq.ft RERA carpet, starting ₹1.31 Cr*). View floor plans, pricing & RERA specs.",
    tagline: "882–1,065 sq.ft RERA Carpet • Starting ₹1.31 Cr* • 9+ Acres Greens",
    summary:
      "Designed for upgrading Pune families and senior IT leaders, this curation shortlists Mahindra Rivenza's 3 BHK Deluxe C, Deluxe B, and Ultra Luxury B layouts overlooking 9+ acres of landscaped biophilic greens and the Mula River corridor.",
    buyerPersona: "Upgrading families, dual-income tech households & multi-generational buyers",
    priceBand: "Starting ₹1.31 Cr*",
    carpetBand: "882 – 1,065 sq.ft. RERA Carpet (995 – 1,206 sq.ft. aggregate)",
    keyHighlights: [
      "Three distinct 3 BHK typologies: Deluxe C, Deluxe B & Ultra Luxury B",
      "Overlooking 9+ acres of vehicle-free biophilic podium & central greens",
      "Direct access to ~44,000+ sq.ft. multi-level clubhouse & sunken bar pool",
      "MahaRERA verified under Phase 1 (PR1261012602102) & Phase 2 (PM1261012602103)",
    ],
    curatedLinks: [
      {
        label: "3 BHK Residences Overview",
        href: "/residences/3-bhk/",
        description: "Complete 3 BHK specifications, deck dimensions, and tower orientation.",
        badge: "Typology",
      },
      {
        label: "3 BHK Signature Collection",
        href: "/residences/3-bhk-signature/",
        description: "Deep dive into Ultra Luxury 3 BHK corner layouts and premium finishes.",
        badge: "Signature",
      },
      {
        label: "Sanctioned 3 BHK Floor Plans",
        href: "/floor-plans/",
        description: "Inspect unit-wise RERA carpet & aggregate area blueprints.",
        badge: "Blueprints",
      },
      {
        label: "3 BHK Cost Sheet & Pricing",
        href: "/pricing/",
        description: "Transparent base price, stamp duty (7%), GST (5%), and CLP schedule.",
        badge: "Pricing",
      },
    ],
    faqs: [
      {
        question: "What is the starting price and RERA carpet area of 3 BHK flats at Mahindra Rivenza?",
        answer:
          "3 BHK residences at Mahindra Rivenza (Deluxe C, Deluxe B, and Ultra Luxury B) range from 882 to 1,065 sq.ft. RERA carpet area (995 to 1,206 sq.ft. aggregate) and start at ₹1.31 Cr*.",
      },
      {
        question: "How does Mahindra Rivenza 3 BHK compare to central Baner options?",
        answer:
          "Located in Baner Annex, Mahalunge just 7 minutes from Hinjewadi Phase 1 via the 4-lane Mula River Bridge and 8 minutes from Balewadi High Street, Mahindra Rivenza offers 13.46-acre township greens at a competitive entry compared to dense central Baner plots.",
      },
    ],
    updatedAt: "2026-12-30",
  },
  {
    slug: "4-bhk-duplex-sky-villas",
    category: "Residences",
    badge: "Ultra-Luxury 4 BHK Curation",
    title: "4 BHK Luxury, Duplex & Sky Villa Residences",
    seoTitle: "Curated 4 BHK & Duplex Penthouses | Mahindra Rivenza Baner Annex Pune",
    seoDescription:
      "Curated portfolio of 4 BHK Luxury A & B residences (1,438–1,465 sq.ft RERA carpet, starting ₹2.20 Cr*) and duplex penthouses at Mahindra Rivenza, Baner Annex, Pune.",
    tagline: "1,438–1,465 sq.ft RERA Carpet • Starting ₹2.20 Cr* • Furnished Show Home",
    summary:
      "Tailored for CXOs, business owners, and villa upgraders seeking low-density vertical estates in West Pune. Explore Mahindra Rivenza's 4 BHK Luxury A & B homes and duplex penthouse collection with a fully furnished 4 BHK show residence open on-site.",
    buyerPersona: "CXOs, business families, villa upgraders & HNI investors",
    priceBand: "Starting ₹2.20 Cr*",
    carpetBand: "1,438 – 1,465 sq.ft. RERA Carpet (1,615 – 1,651 sq.ft. aggregate)",
    keyHighlights: [
      "4 BHK Luxury B & Luxury A configurations with expansive living-dining decks",
      "Fully furnished 4 BHK show residence open for private inspection at site",
      "2.65 Lakh+ sq.ft. lifestyle amenities including squash, pickleball & futsal",
      "Pre-certified IGBC Gold & Net Zero Waste to Landfill sustainable estate",
    ],
    curatedLinks: [
      {
        label: "4 BHK Luxury Residences",
        href: "/residences/4-bhk/",
        description: "Full breakdown of 4 BHK Luxury A & B carpet areas and spatial zoning.",
        badge: "4 BHK",
      },
      {
        label: "4 BHK Penthouse Collection",
        href: "/residences/4-bhk-penthouse/",
        description: "Elevated sky-level residences with panoramic Baner-Mahalunge views.",
        badge: "Penthouse",
      },
      {
        label: "Duplex Penthouse Dossier",
        href: "/residences/duplex-penthouse/",
        description: "Double-height luxury living crafted for marquee West Pune buyers.",
        badge: "Duplex",
      },
      {
        label: "Book Private Show Home Tour",
        href: "/site-visit/",
        description: "Schedule a private walkthrough of the furnished 4 BHK show residence.",
        badge: "VIP Tour",
      },
    ],
    faqs: [
      {
        question: "Is a 4 BHK sample flat ready to visit at Mahindra Rivenza?",
        answer:
          "Yes, a fully furnished 4 BHK show residence is open at the Mahindra Rivenza Experience Centre in Baner Annex, Mahalunge.",
      },
      {
        question: "What are the RERA carpet sizes for 4 BHK apartments at Mahindra Rivenza?",
        answer:
          "The 4 BHK Luxury B and Luxury A layouts measure 1,438 to 1,465 sq.ft. RERA carpet (1,615 to 1,651 sq.ft. aggregate), starting from ₹2.20 Cr*.",
      },
    ],
    updatedAt: "2026-12-30",
  },
  {
    slug: "2-bhk-smart-entry-residences",
    category: "Residences",
    badge: "Smart Luxury 2 BHK Curation",
    title: "2 BHK Smart-Value & First-Homeowner Curation",
    seoTitle: "Curated 2 BHK Flats at Mahindra Rivenza Mahalunge | Starting ₹90 Lakhs*",
    seoDescription:
      "Discover curated 2 BHK Premium, Luxury A/B, and Ultra Luxury E homes at Mahindra Rivenza, Baner Annex, Pune (635–747 sq.ft RERA carpet, starting ₹90 Lakhs*).",
    tagline: "635–747 sq.ft RERA Carpet • Starting ₹90 Lakhs* • High Rental Yield",
    summary:
      "An entry gateway into a 13.46-acre Mahindra Lifespaces township in Baner Annex. Four 2 BHK configurations engineered for zero wasted corridor space, strong Hinjewadi IT tenant demand, and predictable construction-linked milestones.",
    buyerPersona: "First-time homebuyers, young IT couples & rental-yield investors",
    priceBand: "Starting ₹90 Lakhs*",
    carpetBand: "635 – 747 sq.ft. RERA Carpet (688 – 855 sq.ft. aggregate)",
    keyHighlights: [
      "4 distinct 2 BHK options: Premium, Luxury B, Luxury A & Ultra Luxury E",
      "7-minute commute to Hinjewadi Phase 1 supporting strong 4.5%–5.4% rental yields",
      "Full access to the 44,000+ sq.ft. clubhouse and 9+ acres biophilic parks",
      "Backed by Mahindra Lifespaces governance & MahaRERA escrow protection",
    ],
    curatedLinks: [
      {
        label: "2 BHK Residences Hub",
        href: "/residences/2-bhk/",
        description: "Compare all four 2 BHK configurations by carpet area and budget.",
        badge: "2 BHK",
      },
      {
        label: "2 BHK Premium Layout",
        href: "/residences/2-bhk-premium/",
        description: "Detailed look at the 688 sq.ft. aggregate entry layout.",
        badge: "Entry",
      },
      {
        label: "10-Step Flat Buying Guide",
        href: "/how-to-buy/",
        description: "Booking token, RERA verification, home loan sanction & registration steps.",
        badge: "Guide",
      },
      {
        label: "EMI & CLP Financial Tools",
        href: "/tools/",
        description: "Calculate monthly EMI, down payment, and construction-linked tranches.",
        badge: "Calculator",
      },
    ],
    faqs: [
      {
        question: "What is the starting budget for a 2 BHK at Mahindra Rivenza?",
        answer:
          "2 BHK residences (Premium, Luxury B, Luxury A, and Ultra Luxury E) range from 635 to 747 sq.ft. RERA carpet (688 to 855 sq.ft. aggregate) and start at ₹90 Lakhs*.",
      },
      {
        question: "Are 2 BHK owners given full access to the ~44,000 sq.ft. clubhouse?",
        answer:
          "Yes, all residents across 2, 3, and 4 BHK typologies share full access to the 2.65 Lakh+ sq.ft. lifestyle amenities and 9+ acres of landscaped greens.",
      },
    ],
    updatedAt: "2026-12-30",
  },
  {
    slug: "hinjewadi-it-corridor-homes",
    category: "Location & Commute",
    badge: "IT Commute Curation",
    title: "Hinjewadi IT Corridor & Baner-Balewadi Commute Curation",
    seoTitle: "Flats Near Hinjewadi IT Park & Baner | 7-Min Mula Bridge Commute",
    seoDescription:
      "Curated commute dossier for IT professionals working in Hinjewadi Phase 1-3, Baner, and Balewadi High Street. 7 minutes via the 4-lane Mula River Bridge.",
    tagline: "7 Min to Hinjewadi Phase 1 • 7 Min to Metro Line 3 • 8 Min to Balewadi",
    summary:
      "Eliminate peak-hour Wakad and Chandni Chowk bottlenecks. This location curation maps Mahindra Rivenza's direct connectivity across the operational 4-lane Mula River Bridge, PMRDA 36m DP Road (TPS 1), and Pune Metro Line 3.",
    buyerPersona: "Tech executives at Infosys, Wipro, TCS, Cognizant & Baner-Balewadi offices",
    priceBand: "₹90 Lakhs* – ₹2.20 Cr*+",
    carpetBand: "635 – 1,465 sq.ft. RERA Carpet",
    keyHighlights: [
      "7 minutes to Hinjewadi Phase 1 IT Park via the operational 4-lane Mula River Bridge",
      "7 minutes to Hinjewadi Phase 1 Metro Line 3 station (direct link to Shivajinagar)",
      "8 minutes to Balewadi High Street & Mumbai-Bengaluru Highway (NH 48)",
      "Direct frontage onto the proposed PMRDA 36-meter DP Ring Road (TPS 1)",
    ],
    curatedLinks: [
      {
        label: "Flats Near Hinjewadi IT Park",
        href: "/flats-near-hinjewadi/",
        description: "Commute breakdown to Phase 1, Phase 2 & Embassy TechZone.",
        badge: "7 Min",
      },
      {
        label: "Flats Near Baner & Balewadi",
        href: "/flats-near-baner/",
        description: "Price advantage & infrastructure parity with Baner and Balewadi.",
        badge: "8 Min",
      },
      {
        label: "Flats Near Balewadi High Street",
        href: "/flats-near-balewadi/",
        description: "Proximity to Balewadi corporate parks, dining & Metro access.",
        badge: "High Street",
      },
      {
        label: "Location & Mula Bridge Map",
        href: "/location/",
        description: "Interactive distance matrix, Plus Code HP6G+WWF & transit corridors.",
        badge: "Location",
      },
    ],
    faqs: [
      {
        question: "How far is Mahindra Rivenza from Hinjewadi Phase 1 IT Park?",
        answer:
          "Mahindra Rivenza is 7 minutes from Hinjewadi Phase 1 IT Park via the operational 4-lane Mula River Bridge.",
      },
      {
        question: "Which Pune Metro station is closest to Mahindra Rivenza?",
        answer:
          "Pune Metro Line 3 (Hinjewadi Phase 1 station) is 7 minutes away, providing a direct transit corridor toward Balewadi, Baner, and Shivajinagar.",
      },
    ],
    updatedAt: "2026-12-30",
  },
  {
    slug: "nri-investment-grade-portfolio",
    category: "Investment & NRI",
    badge: "Global NRI Curation",
    title: "Global NRI & Capital Appreciation Investment Curation",
    seoTitle: "NRI Real Estate Investment in Pune | Mahindra Rivenza FEMA & ROI Curation",
    seoDescription:
      "Curated NRI buying dossier for Mahindra Rivenza, Baner Annex, Pune: FEMA compliance, NRE/NRO banking, virtual 3D walkthroughs, and West Pune appreciation catalysts.",
    tagline: "FEMA Compliant • Multi-Currency Desk • 3D Virtual Tour • ~₹3,500 Cr GDV",
    summary:
      "Built for NRIs and OCIs in the UAE, USA, UK, Singapore, and Europe seeking institutional-grade governance from the Mahindra Group, transparent MahaRERA escrow protection, and strong West Pune rental & resale liquidity.",
    buyerPersona: "NRIs / OCIs in UAE, USA, Singapore, UK, Australia & Germany",
    priceBand: "₹90 Lakhs* – ₹2.20 Cr*+ (USD / AED / EUR / SGD)",
    carpetBand: "2, 3 & 4 BHK Institutional Configurations",
    keyHighlights: [
      "Full FEMA compliance assistance & NRE/NRO account repatriation guidance",
      "Developer credibility: Mahindra Lifespace Developers Ltd (NSE: MAHLIFE | BSE: 532313)",
      "Dual-catalyst growth: PMRDA Town Planning Scheme 1 + Pune Metro Line 3",
      "Dedicated virtual 3D tour & remote digital documentation support",
    ],
    curatedLinks: [
      {
        label: "Global NRI Desks (12 Countries)",
        href: "/nri/",
        description: "Country-specific FEMA, tax & PoA advisory for global Indian buyers.",
        badge: "NRI Desk",
      },
      {
        label: "2026 ROI & Investment Guide",
        href: "/investment-guide/",
        description: "West Pune rental yields, capital appreciation & infrastructure catalysts.",
        badge: "ROI Guide",
      },
      {
        label: "3D Virtual Tour & Walkthrough",
        href: "/virtual-tour/",
        description: "Inspect residences, master plan & clubhouse remotely from anywhere.",
        badge: "3D Tour",
      },
      {
        label: "Resale & Rental Yield FAQ",
        href: "/articles/mahindra-rivenza-baner-annex-resale-rental-yield-appreciation-faq-2026/",
        description: "Investor FAQ on Hinjewadi tenant absorption and exit liquidity.",
        badge: "Investor FAQ",
      },
    ],
    faqs: [
      {
        question: "Can NRIs book a residence at Mahindra Rivenza remotely?",
        answer:
          "Yes, Mahindra Rivenza provides a dedicated Global NRI Desk with virtual 3D walkthroughs, multi-currency cost sheets, and FEMA-compliant NRE/NRO payment workflows.",
      },
      {
        question: "Why is Baner Annex / Mahalunge preferred by NRI investors in Pune?",
        answer:
          "It combines proximity to Hinjewadi IT Park (7 mins) and Balewadi High Street (8 mins) with planned PMRDA Town Planning Scheme 1 infrastructure and lower entry prices than central Baner.",
      },
    ],
    updatedAt: "2026-12-30",
  },
  {
    slug: "mahindra-pune-township-collection",
    category: "Investment & NRI",
    badge: "Mahindra Pune Portfolio",
    title: "Mahindra Lifespaces Pune Flagship Portfolio Curation",
    seoTitle: "Mahindra Lifespaces Projects in Pune Compared | Rivenza, IvyLush, Citadel",
    seoDescription:
      "Compare all active and delivered Mahindra Lifespaces projects across Pune: Mahindra Rivenza (Baner Annex), IvyLush (Kharadi Annex), Citadel (Pimpri) & Happinest Tathawade.",
    tagline: "West Pune, East Pune & PCMC • Active & Delivered Mahindra Communities",
    summary:
      "Whether your workplace is in Hinjewadi, Baner, Pimpri-Chinchwad, or Kharadi EON IT Park, this portfolio curation compares every active and delivered Mahindra Lifespaces community across Pune so you choose the exact micro-market fit.",
    buyerPersona: "Brand-loyal Mahindra buyers comparing West Pune, East Pune & PCMC",
    priceBand: "Across 1, 2, 3 & 4 BHK Segments",
    carpetBand: "Townships from 5.4 Acres to 16 Acres",
    keyHighlights: [
      "Flagship West Pune: Mahindra Rivenza (13.46 Acres, Baner Annex / Mahalunge)",
      "East Pune: Mahindra IvyLush (5.4 Acres, Kharadi Annex near EON IT Park)",
      "PCMC Metro Hub: Mahindra Citadel (9.66 Acres, Pimpri near Sant Tukaram Metro)",
      "Delivered Legacy: Antheia, Nestalgia, Centralis, L'Artista & Woods",
    ],
    curatedLinks: [
      {
        label: "Mahindra Pune Ecosystem Hub",
        href: "/brand/",
        description: "Full portfolio overview of Mahindra Lifespaces developments in Pune.",
        badge: "Portfolio",
      },
      {
        label: "Rivenza vs Citadel vs IvyLush",
        href: "/articles/mahindra-lifespaces-pune-projects-comparison-rivenza-citadel-ivylush-2026/",
        description: "Side-by-side comparison of micro-markets, RERA IDs & typologies.",
        badge: "Compare",
      },
      {
        label: "New Projects in Pune",
        href: "/new-projects-in-pune/",
        description: "Explore upcoming & new-launch residential opportunities across Pune.",
        badge: "Pune Market",
      },
      {
        label: "Luxury Apartments in Pune",
        href: "/luxury-apartments-in-pune/",
        description: "Benchmark luxury 3 & 4 BHK communities anchored by Mahindra Rivenza.",
        badge: "Luxury",
      },
    ],
    faqs: [
      {
        question: "Which is the flagship Mahindra Lifespaces project in West Pune?",
        answer:
          "Mahindra Rivenza in Baner Annex, Mahalunge (13.46 acres, Phase 1 PR1261012602102, Phase 2 PM1261012602103) is Mahindra Lifespaces' flagship luxury township in West Pune.",
      },
      {
        question: "Does Mahindra Lifespaces also have projects in East Pune and Pimpri?",
        answer:
          "Yes, Mahindra IvyLush serves Kharadi Annex in East Pune, Mahindra Citadel and Happinest Tathawade serve PCMC/West Pune, alongside delivered communities like Antheia, Centralis, and L'Artista.",
      },
    ],
    updatedAt: "2026-12-30",
  },
  {
    slug: "family-school-hospital-ecosystem",
    category: "Location & Commute",
    badge: "Family & Wellness Curation",
    title: "Family-First Amenities, Schools & Healthcare Ecosystem",
    seoTitle: "Family Living at Mahindra Rivenza | 44,000 Sq.Ft Clubhouse, Schools & Hospitals",
    seoDescription:
      "Curated family lifestyle guide for Mahindra Rivenza Baner Annex: 2.65 Lakh+ sq.ft. amenities, ~44,000 sq.ft. clubhouse, 9+ acres greens, plus nearby Pune schools & hospitals.",
    tagline: "2.65 Lakh+ Sq.Ft. Amenities • 44,000+ Sq.Ft. Clubhouse • 9+ Acres Greens",
    summary:
      "Curated for families with children and senior parents: safe vehicle-free podium greens, Olympic-grade sports arenas, mindful yoga meadows, and rapid access to Baner-Balewadi schools and multispecialty hospitals.",
    buyerPersona: "Families with school-going children & multi-generational households",
    priceBand: "₹90 Lakhs* – ₹2.20 Cr*+",
    carpetBand: "2, 3 & 4 BHK Family Layouts",
    keyHighlights: [
      "~44,000+ sq.ft. multi-level grand clubhouse & 2.65 Lakh+ sq.ft. amenity zones",
      "Resort swimming pool with sunken aqua bar, futsal turf, squash & pickleball",
      "9+ acres of biophilic landscaped greens & open-sky yoga meditation lawns",
      "Quick access to Balewadi-Baner schools, supermarkets & multispecialty healthcare",
    ],
    curatedLinks: [
      {
        label: "2.65 Lakh+ Sq.Ft. Amenities Hub",
        href: "/amenities/",
        description: "Explore all 50+ curated resort, sports, and wellness lifestyle zones.",
        badge: "Amenities",
      },
      {
        label: "13.46-Acre Master Plan",
        href: "/master-plan/",
        description: "See tower placement, 9+ acres open greens & vehicle-free podiums.",
        badge: "Master Plan",
      },
      {
        label: "Baner Annex Flagship Portal",
        href: "/baner-annex/",
        description: "Social infrastructure, high-street retail & family livability index.",
        badge: "Baner Annex",
      },
      {
        label: "Why Mahalunge Smart City",
        href: "/mahalunge-pune/",
        description: "Explore PMRDA Town Planning Scheme 1 civic & green infrastructure.",
        badge: "Mahalunge",
      },
    ],
    faqs: [
      {
        question: "How much open and amenity space does Mahindra Rivenza offer?",
        answer:
          "Across its 13.46-acre land parcel, Mahindra Rivenza dedicates 9+ acres to landscaped biophilic greens and 2.65 Lakh+ sq.ft. to lifestyle amenities, anchored by a ~44,000+ sq.ft. grand clubhouse.",
      },
      {
        question: "What sports facilities are included for children and adults?",
        answer:
          "The community includes a floodlit futsal football turf, multipurpose championship sports arena, squash, badminton, pickleball courts, resort swimming pool with sunken aqua bar, and yoga lawns.",
      },
    ],
    updatedAt: "2026-12-30",
  },
  {
    slug: "vastu-and-sunlit-corner-homes",
    category: "Residences",
    badge: "Vastu & Daylight Curation",
    title: "Vastu-Compliant & Sunlit Corner Homes Curation",
    seoTitle: "Vastu-Compliant East & North-East Facing Flats | Mahindra Rivenza Pune",
    seoDescription:
      "Curated guide to Vastu-compliant East and North-East facing 2, 3 & 4 BHK apartments at Mahindra Rivenza, Baner Annex, Mahalunge, Pune.",
    tagline: "East & North-East Entrances • Cross-Ventilation • Zero-Dead-Space Plans",
    summary:
      "For buyers prioritizing Vastu Shastra alignment, morning sunlight, and cross-ventilated living spaces, this curation groups Mahindra Rivenza's East, North-East, and thoughtfully zoned floor plans.",
    buyerPersona: "Vastu-conscious homebuyers seeking natural light and airflow",
    priceBand: "₹90 Lakhs* – ₹2.20 Cr*+",
    carpetBand: "635 – 1,465 sq.ft. RERA Carpet",
    keyHighlights: [
      "Dedicated East & North-East facing entrance configurations",
      "Biophilic orientation maximizing natural daylight and cross-ventilation",
      "Sanctioned CAD floor plans available for Vastu consultant review",
      "Zero-dead-space layouts optimizing usable RERA carpet efficiency",
    ],
    curatedLinks: [
      {
        label: "Vastu-Compliant Residences",
        href: "/residences/vastu-compliant/",
        description: "Overview of Vastu-aligned tower wings and unit orientations.",
        badge: "Vastu",
      },
      {
        label: "North-East Facing Homes",
        href: "/residences/north-east-facing/",
        description: "Inspect North-East entry residences and daylight distribution.",
        badge: "North-East",
      },
      {
        label: "Internal Collections & Carpet Guide",
        href: "/articles/mahindra-rivenza-internal-towers-carpet-area-2-3-4-bhk-guide-2026/",
        description: "Detailed unit-wise carpet area, orientation & layout comparison.",
        badge: "Deep Dive",
      },
      {
        label: "Sanctioned Floor Plans",
        href: "/floor-plans/",
        description: "Download and inspect architectural layouts before booking.",
        badge: "CAD Plans",
      },
    ],
    faqs: [
      {
        question: "Does Mahindra Rivenza offer East and North-East facing flats?",
        answer:
          "Yes, Mahindra Rivenza includes dedicated East and North-East facing entrance configurations across its 2, 3, and 4 BHK towers.",
      },
      {
        question: "Can I review the sanctioned floor plans with my Vastu advisor?",
        answer:
          "Yes, sanctioned floor plans and master layout orientation details are available on the Floor Plans and Master Plan pages and can be shared during a site visit.",
      },
    ],
    updatedAt: "2026-12-30",
  },
  {
    slug: "rera-verified-transparent-buying",
    category: "Compliance & Planning",
    badge: "MahaRERA & Legal Curation",
    title: "MahaRERA Verified & Transparent Buying Curation",
    seoTitle: "Mahindra Rivenza MahaRERA PR1261012602102 & PM1261012602103 Compliance",
    seoDescription:
      "Complete statutory compliance curation for Mahindra Rivenza: MahaRERA Phase 1 PR1261012602102 & Phase 2 PM1261012602103, stamp duty, GST, and construction milestones.",
    tagline: "PR1261012602102 & PM1261012602103 • Valid to 30/12/2031 • Escrow Protected",
    summary:
      "Every statutory document, MahaRERA registration number, possession timeline, and tax line item in one verified curation—so buyers can verify compliance directly on maharera.maharashtra.gov.in with zero ambiguity.",
    buyerPersona: "Due-diligence-first buyers, legal reviewers & home-loan applicants",
    priceBand: "Full Cost Sheet Transparency",
    carpetBand: "RERA Carpet vs Aggregate Area Audited",
    keyHighlights: [
      "Phase 1 MahaRERA: PR1261012602102 (valid through 30/12/2031)",
      "Phase 2 MahaRERA: PM1261012602103 (valid through 30/12/2031)",
      "Authorized Channel Partner MahaRERA Agent ID: A031262401295",
      "Clear breakdown of 7% Maharashtra Stamp Duty, ₹30,000 registration & 5% GST",
    ],
    curatedLinks: [
      {
        label: "MahaRERA Compliance Dossier",
        href: "/rera/",
        description: "Verify Phase 1 & Phase 2 registration IDs and escrow disclosures.",
        badge: "MahaRERA",
      },
      {
        label: "Phase 1 vs Phase 2 Comparison",
        href: "/articles/mahindra-rivenza-phase-1-vs-phase-2-maharera-comparison-2026/",
        description: "Compare launch phases, unit counts (1,236 in Phase 1) & timelines.",
        badge: "Phase Audit",
      },
      {
        label: "Construction Status & Milestones",
        href: "/construction-status/",
        description: "Track engineering progress, Aluform RCC specs & delivery roadmap.",
        badge: "Progress",
      },
      {
        label: "2026 Buyer's Legal Checklist",
        href: "/articles/pune-real-estate-buyers-checklist-maharera-stamp-duty-2026/",
        description: "Essential statutory checklist for Maharashtra property registration.",
        badge: "Checklist",
      },
    ],
    faqs: [
      {
        question: "What are the official MahaRERA numbers for Mahindra Rivenza?",
        answer:
          "Mahindra Rivenza is registered under Phase 1: PR1261012602102 and Phase 2: PM1261012602103, both valid through 30/12/2031 on maharera.maharashtra.gov.in.",
      },
      {
        question: "What statutory taxes apply on residential purchases in Pune?",
        answer:
          "Standard Maharashtra statutory charges include 7% stamp duty (with applicable rebates where eligible), ₹30,000 registration fee, and 5% GST on under-construction residential units.",
      },
    ],
    updatedAt: "2026-12-30",
  },
  {
    slug: "pune-west-growth-corridor-2026",
    category: "Location & Commute",
    badge: "Pune Market Curation",
    title: "West Pune Growth Corridor & 44-Locality Market Curation",
    seoTitle: "Pune Real Estate Market Curation 2026 | Baner Annex, Mahalunge & West Pune",
    seoDescription:
      "Comprehensive West Pune real estate curation covering 44 Pune micro-markets, PMRDA TP Scheme 1, Metro Line 3, and why Mahindra Rivenza anchors Baner Annex.",
    tagline: "44 Pune Micro-Markets • PMRDA TP Scheme 1 • Metro Line 3 Catalyst",
    summary:
      "A macro-to-micro market curation connecting Pune's 44 residential micro-markets to Baner Annex–Mahalunge's infrastructure boom—comparing price per sq.ft., rental demand, and livability against Baner, Wakad, Kharadi, and Hinjewadi.",
    buyerPersona: "Market researchers, Pune-wide home seekers & corridor evaluators",
    priceBand: "Pune Market Benchmark",
    carpetBand: "2, 3 & 4 BHK Across 44 Localities",
    keyHighlights: [
      "Anchored by PMRDA 36m DP Ring Road (Town Planning Scheme 1) in Mahalunge",
      "Cross-market comparison: Baner Annex vs Central Baner vs Hinjewadi vs Kharadi",
      "Verified buyer rating of 4.9★ across project reviews and walkthrough feedback",
      "Backed by 30,000+ keyword market taxonomy & live locality hubs",
    ],
    curatedLinks: [
      {
        label: "Pune Real Estate Market Hub",
        href: "/pune-real-estate/",
        description: "Explore 44 Pune micro-markets, price trends & buyer demand insights.",
        badge: "44 Areas",
      },
      {
        label: "Flats in Pune Master Guide",
        href: "/flats-in-pune/",
        description: "2, 3 & 4 BHK residential options across Pune anchored by Rivenza.",
        badge: "Flats Hub",
      },
      {
        label: "IT Corridor Comparison 2026",
        href: "/articles/mahindra-rivenza-vs-pune-it-corridor-baner-hinjewadi-kharadi-2026/",
        description: "Baner Annex vs Hinjewadi vs Kharadi vs Wakad yield & commute study.",
        badge: "Comparison",
      },
      {
        label: "Verified Buyer Reviews (4.9★)",
        href: "/reviews/",
        description: "Read verified homebuyer impressions, ratings & walkthrough reviews.",
        badge: "Reviews",
      },
    ],
    faqs: [
      {
        question: "Why is Baner Annex – Mahalunge considered a top Pune growth corridor in 2026?",
        answer:
          "Baner Annex–Mahalunge sits at the intersection of Hinjewadi Phase 1 (7 mins), Balewadi High Street (8 mins), Pune Metro Line 3, and PMRDA Town Planning Scheme 1, offering structured urban planning with strong appreciation potential.",
      },
      {
        question: "How can I compare Mahindra Rivenza with other Pune localities?",
        answer:
          "Use the Pune Real Estate Market Hub (/pune-real-estate/) and the IT Corridor Comparison guide to evaluate commute times, rental yields, and project scale across 44 Pune localities.",
      },
    ],
    updatedAt: "2026-12-30",
  },
];

export const CURATION_CATEGORIES = [
  "All",
  "Residences",
  "Location & Commute",
  "Investment & NRI",
  "Compliance & Planning",
] as const;

export function getCurationBySlug(slug: string): CurationCollection | undefined {
  return CURATION_COLLECTIONS.find((c) => c.slug === slug);
}
