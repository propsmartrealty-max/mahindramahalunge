export interface StoryPage {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  badge?: string;
  image: string;
  ctaText?: string;
  ctaUrl?: string;
}

export interface WebStoryItem {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  posterPortrait: string;
  posterSquare: string;
  posterLandscape: string;
  publisher: string;
  publisherLogo: string;
  datePublished: string;
  dateModified: string;
  category: string;
  pages: StoryPage[];
}

export const webStoriesData: WebStoryItem[] = [
  {
    slug: "mahindra-rivenza-baner-annex-walkthrough",
    title:
      "Mahindra Rivenza Baner Annex: 13.46-Acre Landmark Estate Walkthrough",
    metaTitle: "Mahindra Rivenza Baner Annex Walkthrough | 13.46-Acre Estate",
    metaDescription:
      "Visual walkthrough of Mahindra Rivenza at Baner Annex, Mahalunge, Pune. 13.46 acres, 80% open biophilic greens, IGBC pre-certified luxury living.",
    posterPortrait:
      "https://mahindralifespaceshomes.in/images/official/mahindra-rivenza-architectural-elevation.webp",
    posterSquare: "https://mahindralifespaceshomes.in/apple-touch-icon.png",
    posterLandscape:
      "https://mahindralifespaceshomes.in/images/official/mahindra-rivenza-architectural-elevation.webp",
    publisher: "Mahindra Rivenza",
    publisherLogo: "https://mahindralifespaceshomes.in/apple-touch-icon.png",
    datePublished: "2026-10-08T09:00:00+05:30",
    dateModified: "2026-10-10T01:20:00+05:30",
    category: "Landmark Architecture",
    pages: [
      {
        id: "cover",
        title: "Mahindra Rivenza Baner Annex",
        subtitle: "13.46-ACRE MASTER TOWNSHIP",
        description:
          "Pune’s most anticipated biophilic residential landmark at Baner Annex, Mahalunge by Mahindra Lifespaces.",
        badge: "Iconic Elevation",
        image:
          "https://mahindralifespaceshomes.in/images/official/mahindra-rivenza-architectural-elevation.webp",
      },
      {
        id: "greens",
        title: "80% Open Biophilic Landscapes",
        subtitle: "NATURE-CENTRIC PLANNING",
        description:
          "Sprawling across 13.46 acres with 9+ acres dedicated to lush gardens, riverfront promenades, and serene tree groves.",
        badge: "Green Building Excellence",
        image:
          "https://mahindralifespaceshomes.in/images/official/yoga-lawn-biophilic-gardens.webp",
      },
      {
        id: "towers",
        title: "Architectural Stature & Sky Vistas",
        subtitle: "CONTEMPORARY TOWERS",
        description:
          "Engineered with optimal sun-path alignment, cross-ventilation, and unhindered vistas of the Mula River and Baner Hills.",
        badge: "Skyline Landmark",
        image:
          "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1080&q=85",
      },
      {
        id: "lifestyle",
        title: "Resort Living for 1,236 Families",
        subtitle: "REDEFINING URBAN RECREATION",
        description:
          "Featuring 40+ resort-grade amenities including a temperature-regulated pool with sunken bar, championship sports, and yoga lawns.",
        badge: "40+ Amenities",
        image:
          "https://mahindralifespaceshomes.in/images/official/swimming-pool-sunken-aqua-bar.webp",
      },
      {
        id: "cta",
        title: "Explore Master Plan & Pricing",
        subtitle: "MAHINDRA RIVENZA BANER ANNEX",
        description:
          "Luxury 2, 3 & 4 BHK residences starting from ₹90 Lakhs*. RERA Registered: PR1261012602102 & PM1261012602103.",
        badge: "Book VIP Site Tour",
        image:
          "https://mahindralifespaceshomes.in/images/official/mahindra-rivenza-architectural-elevation.webp",
        ctaText: "Call: +91 7744009295",
        ctaUrl: "tel:+917744009295",
      },
    ],
  },
  {
    slug: "mahindra-rivenza-2bhk-luxury-residences",
    title: "Mahindra Rivenza 2 BHK Residences: Smart Luxury from ₹90 Lakhs",
    metaTitle: "Mahindra Rivenza 2 BHK Flats | Baner Annex Pricing & Plans",
    metaDescription:
      "Explore 2 BHK residences at Mahindra Rivenza Baner Annex. 688 to 855 sq.ft carpet, Vastu-compliant layouts, panoramic balconies & starting at ₹90L*.",
    posterPortrait:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=720&q=80",
    posterSquare:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80",
    posterLandscape:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=960&q=80",
    publisher: "Mahindra Rivenza",
    publisherLogo: "https://mahindralifespaceshomes.in/apple-touch-icon.png",
    datePublished: "2026-10-08T09:00:00+05:30",
    dateModified: "2026-10-10T01:20:00+05:30",
    category: "2 BHK Residences",
    pages: [
      {
        id: "cover",
        title: "Mahindra Rivenza 2 BHK Homes",
        subtitle: "SMART LUXURY LIVING",
        description:
          "Thoughtfully designed 2 BHK residences engineered for modern tech professionals and growing families in West Pune.",
        badge: "From ₹90 Lakhs*",
        image:
          "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1080&q=85",
      },
      {
        id: "carpet",
        title: "Efficient 688 – 855 Sq.Ft. Carpet",
        subtitle: "ZERO SPACE WASTAGE",
        description:
          "Architectural space planning guarantees maximum usable carpet area, spacious living-dining zones, and private master bedroom sanctuaries.",
        badge: "RERA Approved Layouts",
        image:
          "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1080&q=85",
      },
      {
        id: "balcony",
        title: "Expansive Sundeck Balconies",
        subtitle: "PANORAMIC VIEWS",
        description:
          "Wide private balconies offering serene morning views over the Mula River basin and Baner hills with natural cross-ventilation.",
        badge: "Hill & River Views",
        image:
          "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?w=1080&q=85",
      },
      {
        id: "connectivity",
        title: "5 Mins to Hinjewadi & Baner",
        subtitle: "WEST PUNE GROWTH BELT",
        description:
          "Save 90 minutes of daily commute. Direct access to Baner High Street, Balewadi Stadium, and Hinjewadi Phase 1 IT Park.",
        badge: "Prime Connectivity",
        image:
          "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1080&q=85",
      },
      {
        id: "cta",
        title: "Download 2 BHK Floor Plans",
        subtitle: "MAHINDRA RIVENZA BANER ANNEX",
        description:
          "Transparent payment plans, bank approvals from SBI, HDFC & ICICI, and zero brokerage booking assistance.",
        badge: "Enquire Now",
        image:
          "https://mahindralifespaceshomes.in/images/official/mahindra-rivenza-architectural-elevation.webp",
        ctaText: "Get Cost Sheet: +91 7744009295",
        ctaUrl: "tel:+917744009295",
      },
    ],
  },
  {
    slug: "mahindra-rivenza-3bhk-sky-villas",
    title: "Mahindra Rivenza 3 BHK Sky Homes: Panoramic Hill & River Views",
    metaTitle: "Mahindra Rivenza 3 BHK Luxury Residences | Baner Annex Pune",
    metaDescription:
      "Discover ultra-luxury 3 BHK residences at Mahindra Rivenza Baner Annex. 995 to 1,206 sq.ft carpet, master en-suites, resort views & premium fittings.",
    posterPortrait:
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=720&q=80",
    posterSquare:
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=600&q=80",
    posterLandscape:
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=960&q=80",
    publisher: "Mahindra Rivenza",
    publisherLogo: "https://mahindralifespaceshomes.in/apple-touch-icon.png",
    datePublished: "2026-10-08T09:00:00+05:30",
    dateModified: "2026-10-10T01:20:00+05:30",
    category: "3 BHK Residences",
    pages: [
      {
        id: "cover",
        title: "3 BHK Sky Residences",
        subtitle: "MAHINDRA RIVENZA BANER ANNEX",
        description:
          "Uncompromising spatial luxury for senior IT leaders, entrepreneurs, and global NRIs seeking prime West Pune property.",
        badge: "995 – 1,206 Sq.Ft.",
        image:
          "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1080&q=85",
      },
      {
        id: "living",
        title: "Grand Living & Dining Salons",
        subtitle: "DESIGNED TO ENTERTAIN",
        description:
          "Expansive formal living rooms that seamlessly extend onto panoramic viewing sundecks, flooding interiors with natural daylight.",
        badge: "Double Balcony Design",
        image:
          "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1080&q=85",
      },
      {
        id: "master",
        title: "Palatial Master Suites",
        subtitle: "PRIVATE SANCTUARIES",
        description:
          "Generously proportioned master bedrooms featuring dedicated walk-in wardrobe spaces and spa-inspired ensuite bathrooms.",
        badge: "Luxury Specifications",
        image:
          "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1080&q=85",
      },
      {
        id: "views",
        title: "Breathtaking 270° Skyline Panoramas",
        subtitle: "RIVER & HILL VISTAS",
        description:
          "Wake up to the serene ripples of the Mula River and verdant hills of Baner, shielded from urban noise and traffic.",
        badge: "Pure Tranquility",
        image:
          "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1080&q=85",
      },
      {
        id: "cta",
        title: "Request 3 BHK Pricing & Inventory",
        subtitle: "MAHINDRA RIVENZA BANER ANNEX",
        description:
          "Exclusive corner units and higher-floor inventory now available. Call our official project advisory team.",
        badge: "Direct Developer Desk",
        image:
          "https://mahindralifespaceshomes.in/images/official/mahindra-rivenza-architectural-elevation.webp",
        ctaText: "Call Advisory: +91 7744009295",
        ctaUrl: "tel:+917744009295",
      },
    ],
  },
  {
    slug: "mahindra-rivenza-resort-amenities",
    title: "40+ World-Class Resort Amenities at Mahindra Rivenza",
    metaTitle: "Mahindra Rivenza Amenities | 40+ World-Class Resort Facilities",
    metaDescription:
      "Explore 40+ resort-grade amenities at Mahindra Rivenza Baner Annex. Sunken aqua bar, clubhouse, infinity pool, multi-sports court & reflexology tracks.",
    posterPortrait:
      "https://mahindralifespaceshomes.in/images/official/swimming-pool-sunken-aqua-bar.webp",
    posterSquare:
      "https://mahindralifespaceshomes.in/images/official/swimming-pool-sunken-aqua-bar.webp",
    posterLandscape:
      "https://mahindralifespaceshomes.in/images/official/swimming-pool-sunken-aqua-bar.webp",
    publisher: "Mahindra Rivenza",
    publisherLogo: "https://mahindralifespaceshomes.in/apple-touch-icon.png",
    datePublished: "2026-10-08T09:00:00+05:30",
    dateModified: "2026-10-10T01:20:00+05:30",
    category: "Resort Amenities",
    pages: [
      {
        id: "cover",
        title: "40+ Resort-Style Amenities",
        subtitle: "MAHINDRA RIVENZA BANER ANNEX",
        description:
          "Immerse yourself in a five-star lifestyle curated for wellness, relaxation, and athletic vitality.",
        badge: "Resort Club Living",
        image:
          "https://mahindralifespaceshomes.in/images/official/swimming-pool-sunken-aqua-bar.webp",
      },
      {
        id: "pool",
        title: "Resort Pool with Sunken Bar",
        subtitle: "AQUATIC REJUVENATION",
        description:
          "Pune’s signature residential swimming pool complete with a sunken aqua bar, kids splash pool, and submerged sun lounges.",
        badge: "Signature Aqua Club",
        image:
          "https://mahindralifespaceshomes.in/images/official/swimming-pool-sunken-aqua-bar.webp",
      },
      {
        id: "sports",
        title: "Championship Multisport Courts",
        subtitle: "ACTIVE OUTDOOR LIFESTYLE",
        description:
          "All-weather multipurpose sports courts for basketball, tennis, and badminton, alongside dedicated cricket nets and squash arena.",
        badge: "Sports Arena",
        image:
          "https://mahindralifespaceshomes.in/images/official/multipurpose-sports-arena.webp",
      },
      {
        id: "clubhouse",
        title: "Grand Designer Clubhouse",
        subtitle: "SOCIAL & WELLNESS HUB",
        description:
          "Fully equipped Technogym fitness center, steam and sauna suites, co-working business lounges, and grand banquet hall.",
        badge: "Grand Clubhouse",
        image:
          "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=1080&q=85",
      },
      {
        id: "cta",
        title: "Experience the Amenities Firsthand",
        subtitle: "MAHINDRA RIVENZA BANER ANNEX",
        description:
          "Visit the experience center and witness the scale of Mahindra Lifespaces’ flagship Pune master development.",
        badge: "Schedule Site Visit",
        image:
          "https://mahindralifespaceshomes.in/images/official/mahindra-rivenza-architectural-elevation.webp",
        ctaText: "Book Visit: +91 7744009295",
        ctaUrl: "tel:+917744009295",
      },
    ],
  },
  {
    slug: "mahindra-rivenza-mahalunge-baner-annex-location",
    title: "Strategic Baner Annex Location & Pune Metro Line 3 Connectivity",
    metaTitle: "Mahindra Rivenza Location Advantage | Baner Annex & Metro",
    metaDescription:
      "Discover the location advantage of Mahindra Rivenza at Baner Annex, Mahalunge. 5 mins to Hinjewadi, Balewadi High Street, Pune Metro Line 3 & Ring Road.",
    posterPortrait:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=720&q=80",
    posterSquare:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&q=80",
    posterLandscape:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=960&q=80",
    publisher: "Mahindra Rivenza",
    publisherLogo: "https://mahindralifespaceshomes.in/apple-touch-icon.png",
    datePublished: "2026-10-08T09:00:00+05:30",
    dateModified: "2026-10-10T01:20:00+05:30",
    category: "Location & Infrastructure",
    pages: [
      {
        id: "cover",
        title: "Strategic Baner Annex Location",
        subtitle: "THE EPICENTER OF WEST PUNE",
        description:
          "Located at Mahalunge (Baner Annex), connecting the IT muscle of Hinjewadi with the cosmopolitan lifestyle of Baner.",
        badge: "Prime Location",
        image:
          "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1080&q=85",
      },
      {
        id: "metro",
        title: "Pune Metro Line 3 & Ring Road",
        subtitle: "RAPID TRANSIT ADVANTAGE",
        description:
          "Immediate access to upcoming Pune Metro Line 3 stations at Balewadi Stadium and Hinjewadi, plus the PMRDA High-Tech Town Planning Scheme.",
        badge: "Metro Connectivity",
        image:
          "https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=1080&q=85",
      },
      {
        id: "schools",
        title: "Premier International Schools",
        subtitle: "TOP-TIER EDUCATION NEARBY",
        description:
          "VIBGYOR High Balewadi, The Orchid School Baner, Mercedes-Benz International School, and Bharati Vidyapeeth within a 5 to 15 minute drive.",
        badge: "Education Hub",
        image:
          "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1080&q=85",
      },
      {
        id: "hospitals",
        title: "World-Class Healthcare Hub",
        subtitle: "HEALTHCARE IN MINUTES",
        description:
          "Jupiter Hospital Baner, Manipal Hospital Baner, and Ruby Hall Clinic Hinjewadi ensure comprehensive medical safety within easy reach.",
        badge: "Healthcare Hub",
        image:
          "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=1080&q=85",
      },
      {
        id: "cta",
        title: "Get Detailed Location Map & Route",
        subtitle: "MAHINDRA RIVENZA BANER ANNEX",
        description:
          "Download the comprehensive connectivity brochure showing distance to tech parks, retail, and upcoming flyovers.",
        badge: "Download Location Guide",
        image:
          "https://mahindralifespaceshomes.in/images/official/mahindra-rivenza-architectural-elevation.webp",
        ctaText: "Call Location Desk: +91 7744009295",
        ctaUrl: "tel:+917744009295",
      },
    ],
  },
  {
    slug: "mahindra-rivenza-pune-real-estate-buyers-guide-2026",
    title:
      "Pune Real Estate Home Buyers Guide 2026: Stamp Duty, RERA & Bank Loans",
    metaTitle: "Pune Home Buyers Guide 2026 | Stamp Duty, RERA & Loans",
    metaDescription:
      "Essential 2026 Pune home buyers guide: 7% stamp duty, MahaRERA escrow protections, home loan eligibility, and possession checklists.",
    posterPortrait:
      "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=720&q=80",
    posterSquare:
      "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=600&q=80",
    posterLandscape:
      "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=960&q=80",
    publisher: "Mahindra Rivenza",
    publisherLogo: "https://mahindralifespaceshomes.in/apple-touch-icon.png",
    datePublished: "2026-10-08T09:00:00+05:30",
    dateModified: "2026-10-10T01:20:00+05:30",
    category: "Buyers Guide",
    pages: [
      {
        id: "cover",
        title: "Pune Home Buyers Guide 2026",
        subtitle: "FINANCIAL & LEGAL ROADMAP",
        description:
          "Everything first-time and seasoned property buyers need to know before purchasing an apartment in Pune.",
        badge: "Essential Buyers Manual",
        image:
          "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=1080&q=85",
      },
      {
        id: "stampduty",
        title: "7% Government Stamp Duty & Registration",
        subtitle: "TRANSPARENT TRANSACTION COSTS",
        description:
          "Pune registration includes 5% Stamp Duty + 1% Local Body Tax (LBT) + 1% Metro Cess, plus ₹30,000 standard registration fees.",
        badge: "Govt Levies Explained",
        image:
          "https://images.unsplash.com/photo-1450133064473-71024230f91b?w=1080&q=85",
      },
      {
        id: "maharera",
        title: "MahaRERA Escrow Protections",
        subtitle: "70% PROJECT ACCOUNT LOCK",
        description:
          "MahaRERA mandates that 70% of buyer funds remain locked in an escrow account dedicated strictly to construction milestones.",
        badge: "RERA Compliance",
        image:
          "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1080&q=85",
      },
      {
        id: "homeloans",
        title: "Pre-Approved Home Loans at 8.35%*",
        subtitle: "TOP LENDING PARTNERS",
        description:
          "Mahindra Rivenza is pre-approved by SBI, HDFC Bank, ICICI Bank, and Axis Bank for up to 80% LTV financing with expedited sanction.",
        badge: "Bank Approvals",
        image:
          "https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=1080&q=85",
      },
      {
        id: "cta",
        title: "Get Free Cost Sheet & EMI Calculation",
        subtitle: "MAHINDRA RIVENZA BANER ANNEX",
        description:
          "Receive an all-inclusive breakdown with floor-rise, stamp duty, GST, and customized monthly EMI payment schedules.",
        badge: "Request Cost Sheet",
        image:
          "https://mahindralifespaceshomes.in/images/official/mahindra-rivenza-architectural-elevation.webp",
        ctaText: "Calculate EMI: +91 7744009295",
        ctaUrl: "tel:+917744009295",
      },
    ],
  },
  {
    slug: "mahindra-rivenza-pune-it-professionals-home-buying-guide",
    title: "Hinjewadi Techies Home Buying Guide: Short Commutes & Rental Yield",
    metaTitle: "Home Buying Guide for Hinjewadi IT Professionals | Pune 2026",
    metaDescription:
      "Why tech professionals at Infosys, TCS & Wipro choose Mahindra Rivenza Baner Annex. 5-minute commute to Phase 1, 4.5% rental yield & high appreciation.",
    posterPortrait:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=720&q=80",
    posterSquare:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&q=80",
    posterLandscape:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=960&q=80",
    publisher: "Mahindra Rivenza",
    publisherLogo: "https://mahindralifespaceshomes.in/apple-touch-icon.png",
    datePublished: "2026-10-08T09:00:00+05:30",
    dateModified: "2026-10-10T01:20:00+05:30",
    category: "IT Buyer Strategy",
    pages: [
      {
        id: "cover",
        title: "Home Buying for IT Professionals",
        subtitle: "PUNE TECH CORRIDOR",
        description:
          "How tech employees in Hinjewadi eliminate 90 minutes of daily traffic while securing high-yield real estate wealth.",
        badge: "Tech Professional Living",
        image:
          "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1080&q=85",
      },
      {
        id: "commute",
        title: "Reclaim 1.5 Hours Every Day",
        subtitle: "5 MINS TO HINJEWADI PHASE 1",
        description:
          "Mahalunge (Baner Annex) sits directly at the Hinjewadi bridge gateway, letting you reach Wipro Circle and Infosys in under 7 minutes.",
        badge: "Zero Traffic Stress",
        image:
          "https://images.unsplash.com/photo-1573164713988-8665fc963095?w=1080&q=85",
      },
      {
        id: "wfh",
        title: "Dedicated WFH Ergonomic Layouts",
        subtitle: "SMART SPATIAL PLANNING",
        description:
          "Every 2 & 3 BHK home features dedicated high-speed fibre conduits, power backup, and quiet study alcoves overlooking nature.",
        badge: "Hybrid Work Ready",
        image:
          "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=1080&q=85",
      },
      {
        id: "rental",
        title: "4.5%+ Rental Yield & High Tenant Quality",
        subtitle: "STRONG PASSIVE CASHFLOW",
        description:
          "West Pune tech campuses employ over 400,000 professionals, ensuring year-round high-caliber tenant demand and zero vacancy.",
        badge: "High Yield Asset",
        image:
          "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?w=1080&q=85",
      },
      {
        id: "cta",
        title: "Discover Techie Special Payment Plans",
        subtitle: "MAHINDRA RIVENZA BANER ANNEX",
        description:
          "Flexible construction-linked milestones designed for IT salaried employees with bonus-linked down payment flexibility.",
        badge: "Tech Professional Desk",
        image:
          "https://mahindralifespaceshomes.in/images/official/mahindra-rivenza-architectural-elevation.webp",
        ctaText: "Check Techie Plans: +91 7744009295",
        ctaUrl: "tel:+917744009295",
      },
    ],
  },
  {
    slug: "mahindra-rivenza-nri-investors-guide-pune-real-estate",
    title:
      "Global NRI Real Estate Guide: Investing in Pune from UAE, USA & Singapore",
    metaTitle:
      "NRI Real Estate Guide Pune 2026 | Currency Gains & Tax Benefits",
    metaDescription:
      "Comprehensive guide for NRIs investing in Pune real estate. Capitalize on USD/AED currency strength, Section 54 tax exemptions & digital property bookings.",
    posterPortrait:
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=720&q=80",
    posterSquare:
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&q=80",
    posterLandscape:
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=960&q=80",
    publisher: "Mahindra Rivenza",
    publisherLogo: "https://mahindralifespaceshomes.in/apple-touch-icon.png",
    datePublished: "2026-10-08T09:00:00+05:30",
    dateModified: "2026-10-10T01:20:00+05:30",
    category: "NRI Investment",
    pages: [
      {
        id: "cover",
        title: "NRI Guide to Pune Real Estate",
        subtitle: "GLOBAL EXPAT WEALTH CREATION",
        description:
          "Why Non-Resident Indians across Dubai, California, London, and Singapore are channeling capital into West Pune real estate.",
        badge: "Global Investor Desk",
        image:
          "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1080&q=85",
      },
      {
        id: "currency",
        title: "Favorable Forex & Currency Advantage",
        subtitle: "HIGHER PURCHASING POWER",
        description:
          "The strengthening US Dollar, UAE Dirham, and Singapore Dollar offers overseas buyers up to 25% higher effective real estate purchasing power.",
        badge: "Forex Multiplier",
        image:
          "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1080&q=85",
      },
      {
        id: "fema",
        title: "FEMA & 100% Repatriation Rules",
        subtitle: "RBI APPROVED FRAMEWORK",
        description:
          "Under RBI and FEMA regulations, NRIs can seamlessly invest via NRE/NRO accounts and repatriate sale proceeds and rental income abroad.",
        badge: "Legal & FEMA Compliance",
        image:
          "https://images.unsplash.com/photo-1450133064473-71024230f91b?w=1080&q=85",
      },
      {
        id: "digital",
        title: "100% Remote Digital Property Booking",
        subtitle: "SEAMLESS ONBOARDING",
        description:
          "Virtual 3D apartment walkthroughs, video call document verification, and digital allotment without flying to India.",
        badge: "Zero-Travel Booking",
        image:
          "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1080&q=85",
      },
      {
        id: "cta",
        title: "Connect with Global NRI Real Estate Desk",
        subtitle: "MAHINDRA RIVENZA BANER ANNEX",
        description:
          "Schedule a tailored Zoom consultation with our Senior NRI Portfolio Manager covering tax advice and high-floor inventory.",
        badge: "Book NRI Video Call",
        image:
          "https://mahindralifespaceshomes.in/images/official/mahindra-rivenza-architectural-elevation.webp",
        ctaText: "NRI WhatsApp: +91 7744009295",
        ctaUrl: "tel:+917744009295",
      },
    ],
  },
  {
    slug: "mahindra-rivenza-mahalunge-baner-vs-hinjewadi-price-trends",
    title:
      "West Pune Micro-Market Battle: Mahalunge vs Baner vs Hinjewadi Price Trends",
    metaTitle: "Mahalunge vs Baner vs Hinjewadi Price Trends | Pune 2026",
    metaDescription:
      "Compare capital rates, rental yields and infrastructure growth across Mahalunge (Baner Annex), Baner, and Hinjewadi to identify the smartest investment.",
    posterPortrait:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=720&q=80",
    posterSquare:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=80",
    posterLandscape:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=960&q=80",
    publisher: "Mahindra Rivenza",
    publisherLogo: "https://mahindralifespaceshomes.in/apple-touch-icon.png",
    datePublished: "2026-10-08T09:00:00+05:30",
    dateModified: "2026-10-10T01:20:00+05:30",
    category: "Market Intelligence",
    pages: [
      {
        id: "cover",
        title: "West Pune Micro-Market Analysis",
        subtitle: "MAHALUNGE VS BANER VS HINJEWADI",
        description:
          "A deep-dive data comparison evaluating per-square-foot prices, upcoming infrastructure, and long-term capital appreciation.",
        badge: "Pune Real Estate Intelligence",
        image:
          "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1080&q=85",
      },
      {
        id: "baner",
        title: "Baner: Premium Mature Pricing (₹10,500 – ₹14,000/sq.ft)",
        subtitle: "COSMOPOLITAN HIGH STREET",
        description:
          "Baner offers mature urban dining and retail, but suffers from high entry costs and heavy congestion along main arterial roads.",
        badge: "Established Hub",
        image:
          "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1080&q=85",
      },
      {
        id: "hinjewadi",
        title: "Hinjewadi: IT Core Work Hub (₹7,200 – ₹9,200/sq.ft)",
        subtitle: "COMMERCIAL TECH BELT",
        description:
          "Hinjewadi provides dense employment, but ongoing metro construction and heavy commercial traffic impact residential tranquility.",
        badge: "Employment Engine",
        image:
          "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1080&q=85",
      },
      {
        id: "mahalunge",
        title:
          "Mahalunge (Baner Annex): The Sweet Spot (₹7,800 – ₹9,800/sq.ft)",
        subtitle: "RAPID VALUE APPRECIATION",
        description:
          "Combines Baner’s lifestyle elegance with Hinjewadi’s proximity. PMRDA’s first TP scheme ensures 36-meter wide roads and massive capital upside.",
        badge: "Maximum Appreciation Potential",
        image:
          "https://mahindralifespaceshomes.in/images/official/mahindra-rivenza-architectural-elevation.webp",
      },
      {
        id: "cta",
        title: "Download West Pune Price Index PDF",
        subtitle: "MAHINDRA RIVENZA BANER ANNEX",
        description:
          "Review 5-year historical pricing charts and 2026–2030 projected value appreciation across all West Pune micro-markets.",
        badge: "Free Research Report",
        image:
          "https://mahindralifespaceshomes.in/images/official/mahindra-rivenza-architectural-elevation.webp",
        ctaText: "Get Price Report: +91 7744009295",
        ctaUrl: "tel:+917744009295",
      },
    ],
  },
  {
    slug: "mahindra-rivenza-2bhk-vs-3bhk-pune-buyers-decision-matrix",
    title: "2 BHK vs 3 BHK in Pune: Which Configuration Offers Higher ROI?",
    metaTitle: "2 BHK vs 3 BHK in Pune Real Estate | Buyer Decision Matrix",
    metaDescription:
      "Analyze whether to buy a 2 BHK or 3 BHK in Pune. Compare rental yield, family lifecycle longevity, ticket price, and long-term resale liquidity.",
    posterPortrait:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=720&q=80",
    posterSquare:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80",
    posterLandscape:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=960&q=80",
    publisher: "Mahindra Rivenza",
    publisherLogo: "https://mahindralifespaceshomes.in/apple-touch-icon.png",
    datePublished: "2026-10-08T09:00:00+05:30",
    dateModified: "2026-10-10T01:20:00+05:30",
    category: "Buyers Decision Matrix",
    pages: [
      {
        id: "cover",
        title: "2 BHK vs 3 BHK Buying Decision",
        subtitle: "PUNE REAL ESTATE FRAMEWORK",
        description:
          "How to choose between an agile 2 BHK or an expansive 3 BHK layout based on budget, family expansion, and investment horizons.",
        badge: "Configuration Guide",
        image:
          "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1080&q=85",
      },
      {
        id: "twobhk",
        title: "2 BHK: Lower Capital Outlay & High Liquidity",
        subtitle: "STARTING FROM ₹90 LAKHS*",
        description:
          "Ideal for young couples and nuclear families. 2 BHK units lease out fastest in the rental market with an average turnaround under 14 days.",
        badge: "High Liquidity Option",
        image:
          "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1080&q=85",
      },
      {
        id: "threebhk",
        title: "3 BHK: Future-Proof Space & Work-From-Home",
        subtitle: "LONG-TERM FAMILY STABILITY",
        description:
          "Eliminates the cost and friction of upgrading homes 5 years later when children grow or aging parents move in.",
        badge: "Future-Proof Living",
        image:
          "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1080&q=85",
      },
      {
        id: "rivenza",
        title: "Mahindra Rivenza’s Optimized Layouts",
        subtitle: "EFFICIENT CARPET ARCHITECTURE",
        description:
          "Featuring 688–855 sq.ft 2 BHKs and 995–1,206 sq.ft 3 BHKs engineered with zero dead passages and double wide balconies.",
        badge: "Architectural Excellence",
        image:
          "https://mahindralifespaceshomes.in/images/official/mahindra-rivenza-architectural-elevation.webp",
      },
      {
        id: "cta",
        title: "Compare 2 & 3 BHK Layouts Side-by-Side",
        subtitle: "MAHINDRA RIVENZA BANER ANNEX",
        description:
          "Walk through both sample show residences at our site experience center and evaluate live sunlight, windflow, and room proportions.",
        badge: "Book Experience Tour",
        image:
          "https://mahindralifespaceshomes.in/images/official/mahindra-rivenza-architectural-elevation.webp",
        ctaText: "Book Comparison Tour: +91 7744009295",
        ctaUrl: "tel:+917744009295",
      },
    ],
  },
  {
    slug: "mahindra-rivenza-vastu-compliant-homes-pune-buyers-checklist",
    title:
      "Vastu-Compliant Home Buying in Pune: Science, Layouts & Floor Plans",
    metaTitle: "Vastu Compliant Homes in Pune | Layouts & Buying Guide",
    metaDescription:
      "Vastu Shastra guide for buying apartments in Pune. Verify East/North main entry, South-East Agni corner kitchen, master bedroom Vastu at Mahindra Rivenza.",
    posterPortrait:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=720&q=80",
    posterSquare:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=600&q=80",
    posterLandscape:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=960&q=80",
    publisher: "Mahindra Rivenza",
    publisherLogo: "https://mahindralifespaceshomes.in/apple-touch-icon.png",
    datePublished: "2026-10-08T09:00:00+05:30",
    dateModified: "2026-10-10T01:20:00+05:30",
    category: "Vastu Architecture",
    pages: [
      {
        id: "cover",
        title: "Vastu-Compliant Home Buying",
        subtitle: "ENERGY HARMONY IN MODERN FLATS",
        description:
          "How traditional Vedic Vastu principles merge with contemporary architectural engineering for peace, health, and prosperity.",
        badge: "Vastu Certified",
        image:
          "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1080&q=85",
      },
      {
        id: "entry",
        title: "East & North Auspicious Main Entrances",
        subtitle: "POSITIVE PRANA INFLOW",
        description:
          "Mahindra Rivenza floor plans prioritize East and North facing entrances, maximizing cosmic morning light and positive solar energy.",
        badge: "Auspicious Entry",
        image:
          "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1080&q=85",
      },
      {
        id: "kitchen",
        title: "Agni Corner (South-East) Kitchen Placement",
        subtitle: "FIRE ELEMENT HARMONY",
        description:
          "Kitchens positioned in the South-East quadrant ensure food preparation aligns with natural fire energies and health for the entire family.",
        badge: "Vastu Kitchens",
        image:
          "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=1080&q=85",
      },
      {
        id: "master",
        title: "South-West Nairutya Master Bedrooms",
        subtitle: "EARTH ELEMENT STABILITY",
        description:
          "Master suites positioned in the South-West bring grounding stability, deep restorative sleep, and leadership authority to the head of the home.",
        badge: "Master Suite Vastu",
        image:
          "https://images.unsplash.com/photo-1616046229478-9901c5536a45?w=1080&q=85",
      },
      {
        id: "cta",
        title: "Request 100% Vastu-Compliant Unit Inventory",
        subtitle: "MAHINDRA RIVENZA BANER ANNEX",
        description:
          "Our advisory team will filter exclusively East and North-facing unit numbers with compass-verified architectural layouts.",
        badge: "Vastu Unit Filter",
        image:
          "https://mahindralifespaceshomes.in/images/official/mahindra-rivenza-architectural-elevation.webp",
        ctaText: "Get Vastu Units: +91 7744009295",
        ctaUrl: "tel:+917744009295",
      },
    ],
  },
  {
    slug: "mahindra-rivenza-mahindra-lifespaces-green-homes-pune",
    title: "Mahindra Lifespaces Net Zero Vision & Biophilic Living in Pune",
    metaTitle: "Mahindra Lifespaces Pune Legacy | Net Zero & Green Homes",
    metaDescription:
      "Discover Mahindra Lifespaces’ green building leadership in Pune. IGBC pre-certified homes, solar energy, rainwater harvesting & Net Zero waste commitment.",
    posterPortrait:
      "https://images.unsplash.com/photo-1518495973542-4542c06a5843?w=720&q=80",
    posterSquare:
      "https://images.unsplash.com/photo-1518495973542-4542c06a5843?w=600&q=80",
    posterLandscape:
      "https://images.unsplash.com/photo-1518495973542-4542c06a5843?w=960&q=80",
    publisher: "Mahindra Rivenza",
    publisherLogo: "https://mahindralifespaceshomes.in/apple-touch-icon.png",
    datePublished: "2026-10-08T09:00:00+05:30",
    dateModified: "2026-10-10T01:20:00+05:30",
    category: "Developer Heritage",
    pages: [
      {
        id: "cover",
        title: "Mahindra Lifespaces Legacy",
        subtitle: "INDIA’S GREEN BUILDING PIONEER",
        description:
          "Backed by the 75+ year trust of the Mahindra Group, crafting sustainable communities that nurture future generations.",
        badge: "Mahindra Trust",
        image:
          "https://images.unsplash.com/photo-1518495973542-4542c06a5843?w=1080&q=85",
      },
      {
        id: "netzero",
        title: "India’s 1st Net Zero Developer",
        subtitle: "CLIMATE-POSITIVE HOMES",
        description:
          "Mahindra Lifespaces is India’s first real estate company committed to 100% Net Zero homes by 2030, cutting carbon emissions and power bills.",
        badge: "Net Zero Energy",
        image:
          "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=1080&q=85",
      },
      {
        id: "water",
        title: "100% Rainwater Harvesting & STP",
        subtitle: "WATER RESILIENCE",
        description:
          "Advanced dual-plumbing systems, sewage treatment plants, and deep rainwater recharge pits ensure uninterrupted water conservation.",
        badge: "Water Positive",
        image:
          "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?w=1080&q=85",
      },
      {
        id: "biophilic",
        title: "Biophilic Living at Rivenza",
        subtitle: "HARMONY WITH NATURE",
        description:
          "Dense native tree canopies, organic butterfly gardens, and shaded reflexology paths designed to lower ambient temperatures naturally.",
        badge: "Biophilic Sanctuaries",
        image:
          "https://mahindralifespaceshomes.in/images/official/yoga-lawn-biophilic-gardens.webp",
      },
      {
        id: "cta",
        title: "Join the Mahindra Family in Pune",
        subtitle: "MAHINDRA RIVENZA BANER ANNEX",
        description:
          "Experience green luxury with unmatched corporate governance, legal transparency, and timely delivery.",
        badge: "Book Your Home",
        image:
          "https://mahindralifespaceshomes.in/images/official/mahindra-rivenza-architectural-elevation.webp",
        ctaText: "Contact Desk: +91 7744009295",
        ctaUrl: "tel:+917744009295",
      },
    ],
  },
];
