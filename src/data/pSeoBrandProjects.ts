export interface BrandProjectItem {
  slug: string;
  name: string;
  shortName: string;
  location: string;
  microMarket: string;
  status: "Pre-Launch" | "Under Construction" | "Delivered" | "Launched";
  landArea: string;
  typologies: string[];
  unitsCount: string;
  deliveryYear: string;
  reraNumber?: string;
  greenRating: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  heroTagline: string;
  distanceFromMahalunge: string;
  transitHighlight: string;
  keySpecs: { label: string; value: string }[];
  amenityHighlights: string[];
  investmentCase: string;
  rentalYield?: string;
  faqs: { q: string; a: string }[];
  image: string;
}

export const brandProjectData: BrandProjectItem[] = [
  {
    slug: "mahindra-mahalunge-pune",
    name: "Mahindra Rivenza",
    shortName: "Mahindra Rivenza",
    location:
      "Mahindra Rivenza, Baner Annex, off Baner-Hinjawadi Road, Pune, Maharashtra 412115",
    microMarket: "Baner Annex / Mahalunge (West Pune)",
    status: "Launched",
    landArea: "~13.46 Acres (9+ Acres Landscaped Greens)",
    typologies: [
      "2 BHK Premium (688 sq.ft aggregate / 635 sq.ft carpet)",
      "2 BHK Luxury B (785 sq.ft aggregate / 705 sq.ft carpet)",
      "2 BHK Luxury A (824 sq.ft aggregate / 711 sq.ft carpet)",
      "2 BHK Ultra Luxury E (855 sq.ft aggregate / 747 sq.ft carpet)",
      "3 BHK Deluxe C (995 sq.ft aggregate / 882 sq.ft carpet)",
      "3 BHK Deluxe B (1,007 sq.ft aggregate / 894 sq.ft carpet)",
      "3 BHK Ultra Luxury B (1,206 sq.ft aggregate / 1,065 sq.ft carpet)",
      "4 BHK Luxury B (1,615 sq.ft aggregate / 1,438 sq.ft carpet)",
      "4 BHK Luxury A (1,650 sq.ft aggregate / 1,465 sq.ft carpet)",
    ],
    unitsCount:
      "Phased High-Rise Sanctuary (4 BHK Show Residence Live On-Site)",
    deliveryYear: "Phase 1 & Phase 2 valid upto 30/12/31 as per MahaRERA",
    reraNumber: "PR1261012602102 (Phase 1) | PM1261012602103 (Phase 2)",
    greenRating: "Pre-Certified IGBC Gold & Net Zero Waste to Landfill",
    h1: "Mahindra Rivenza Pune: 13.46-Acre Landmark in Baner Annex / Mahalunge",
    metaTitle:
      "Mahindra Rivenza in Baner Annex, Pune | 2, 3 & 4 BHK Luxury Homes",
    metaDescription:
      "Discover 2, 3 & 4 BHK flats at Mahindra Rivenza in Baner Annex / Mahalunge, Pune. A 13.46-acre haven with 9+ acres of greens, 44k sq.ft clubhouse, starting ₹90 Lakhs*. MahaRERA PR1261012602102.",
    heroTagline:
      "13.46 Acres · 9+ Acres Greens · ~44,000 sq.ft Clubhouse · Starting ₹90 Lakhs*",
    distanceFromMahalunge:
      "Baner Annex / Mahalunge Epicenter (off Baner-Hinjawadi Road)",
    transitHighlight:
      "Direct access to Baner-Hinjawadi Road, upcoming Metro Line 3, & Mumbai-Pune Expressway",
    keySpecs: [
      { label: "Land Area", value: "~13.46 Acres (9+ Acres Greens)" },
      {
        label: "Amenity Spaces",
        value: "2.65 Lakh+ sq.ft. incl. ~44,000 sq.ft Clubhouses",
      },
      { label: "Configurations", value: "2, 3 & 4 BHK Luxury Residences" },
      {
        label: "Carpet Area",
        value: "635 – 1,465 sq.ft. RERA (688 – 1,650 sq.ft. Aggregate)",
      },
      { label: "Starting Price", value: "₹90 Lakhs* Onwards" },
      {
        label: "MahaRERA",
        value: "Phase 1: PR1261012602102 | Phase 2: PM1261012602103",
      },
      {
        label: "Green Rating",
        value: "Pre-Certified IGBC Gold & Net Zero Waste",
      },
      { label: "Status", value: "Officially Launched / Bookings Open" },
    ],
    amenityHighlights: [
      "Swimming Pool with Sunken Bar & Dedicated Lounging Decks",
      "~44,000 sq.ft. Grand Multi-Level Clubhouses with 2.65 Lakh+ sq.ft Amenity Spaces",
      "Yoga Lawn, Meditation Terraces & Biophilic Wellness Reserves",
      "Multi-Purpose Sports Court & Floodlit Futsal Court",
      "Glass Roof Library, Co-Working Pods & Executive Lounges",
      "Net Zero Waste to Landfill & Dedicated EV Charging Infrastructure",
    ],
    investmentCase:
      "Baner Annex and Mahalunge represent West Pune's prime capital appreciation corridor. With prices starting at ₹90 Lakhs*, direct access to Hinjawadi IT Park, Balewadi High Street, and the Pune Metro Line 3, Mahindra Rivenza unites Mahindra's institutional delivery governance with unmatched rental and capital appreciation potential.",
    rentalYield:
      "4.8% – 5.4% (Projected Hinjewadi & Baner Tech Workforce Demand)",
    faqs: [
      {
        q: "What is the location of Mahindra Rivenza?",
        a: "Site address: Mahindra Rivenza, Baner Annex, off Baner-Hinjawadi Road, Pune, Maharashtra 412115.",
      },
      {
        q: "Which configurations and what apartment sizes are available at Mahindra Rivenza?",
        a: "Mahindra Rivenza offers: 2 BHK Premium (688 sq.ft agg. / 635 sq.ft carpet), 2 BHK Luxury B (785 sq.ft agg.), 2 BHK Luxury A (824 sq.ft agg.), 2 BHK Ultra Luxury E (855 sq.ft agg.), 3 BHK Deluxe C (995 sq.ft agg.), 3 BHK Deluxe B (1,007 sq.ft agg.), 3 BHK Ultra Luxury B (1,206 sq.ft agg.), 4 BHK Luxury B (1,615 sq.ft agg.), and 4 BHK Luxury A (1,650 sq.ft agg.).",
      },
      {
        q: "What is the RERA registration number of Mahindra Rivenza?",
        a: "The project is registered with MahaRERA as Mahindra Rivenza Phase 1 bearing registration no. PR1261012602102 valid upto 30/12/31 and Mahindra Rivenza Phase 2 bearing registration no. PM1261012602103 valid upto 30/12/31, available on https://maharera.maharashtra.gov.in.",
      },
      {
        q: "When is the possession expected for Mahindra Rivenza?",
        a: "As per the MahaRERA registration of Mahindra Rivenza, Phase 1 and Phase 2 will be delivered upto 30/12/31.",
      },
      {
        q: "What unique amenities does Mahindra Rivenza offer?",
        a: "Mahindra Rivenza spans ~13.46 acres, with 9+ acres of landscaped greens and 2.65 lakh+ sq.ft of amenity spaces, including a ~44,000 sq.ft clubhouse. Key amenities include a swimming pool with sunken bar, multi-purpose court, yoga lawn, futsal court, glass roof library, and biophilic landscaped trails.",
      },
      {
        q: "What is the starting price for flats at Mahindra Rivenza?",
        a: "Prices at Mahindra Rivenza start from ₹90 Lakhs* for 2 BHK Premium residences, with pricing scaling up to ₹2.55 Crore* for 4 BHK Luxury estates.",
      },
      {
        q: "Is there a show flat available at the sales gallery of Mahindra Rivenza?",
        a: "Yes, the sales gallery at Mahindra Rivenza features a fully furnished 4 BHK show residence. You can visit the sales gallery on-site at Baner Annex, off Baner-Hinjawadi Road, Pune 412115.",
      },
      {
        q: "Is Mahindra Rivenza an eco-friendly and green-certified development?",
        a: "Yes, Mahindra Rivenza is a Pre-Certified IGBC Gold rated development and India-leading Net Zero Waste to Landfill development, featuring EV charging infrastructure in parking areas.",
      },
      {
        q: "How is the connectivity from Mahindra Rivenza?",
        a: "Strategically located in Baner Annex, Mahindra Rivenza offers seamless access to Hinjewadi IT parks, Global Capability Centres (GCCs), the Mumbai-Pune Expressway, and upcoming Metro Line 3.",
      },
      {
        q: "Which banks provide pre-approved home loans for Mahindra Rivenza?",
        a: "Mahindra Lifespaces has tied up with leading banks and financial institutions including SBI, HDFC, Canara Bank, ICICI Bank, and Bajaj Finance.",
      },
    ],
    image: "/images/official/mahindra-rivenza-architectural-elevation.webp",
  },
  {
    slug: "mahindra-ivylush-kharadi-annex",
    name: "Mahindra IvyLush",
    shortName: "Mahindra IvyLush",
    location: "Kharadi Annex (Wagholi), East Pune",
    microMarket: "East Pune — Kharadi Annex",
    status: "Under Construction",
    landArea: "5.4 Acres",
    typologies: [
      "2 BHK Spacia",
      "2 BHK Grande",
      "3 BHK Spacia",
      "3 BHK Grande",
      "4 BHK Grande",
    ],
    unitsCount: "5 High-Rise Towers (Towers A, B, C, D & E)",
    deliveryYear: "Towers A/B: March 2030 | Towers C/D/E: August 2030",
    reraNumber: "P52100055146 / P52100055147",
    greenRating: "IGBC Pre-Certified Platinum",
    h1: "Mahindra IvyLush Kharadi Annex: Dual Clubhouse Luxury East Pune",
    metaTitle:
      "Mahindra IvyLush Kharadi | 2 3 4 BHK Flats East Pune | MahaRERA",
    metaDescription:
      "Mahindra IvyLush in Kharadi Annex offers dual 22,000 sq.ft. clubhouses, camping machan, 5 towers, and 5.4-acre biophilic master plan. 10 mins to EON IT Park & WTC Pune.",
    heroTagline:
      "5.4 Acres · Dual 22,000 Sq.Ft. Clubhouses · 10-Min EON IT Park · MahaRERA Registered",
    distanceFromMahalunge: "24.5 km via Kharadi Bypass",
    transitHighlight:
      "10 mins to EON Free Zone, WTC Pune, Viman Nagar, Kalyani Nagar",
    keySpecs: [
      { label: "Land Area", value: "5.4 Acres (5 Towers)" },
      { label: "Configuration", value: "2, 3 & 4 BHK Residences" },
      { label: "MahaRERA", value: "P52100055146 / P52100055147" },
      { label: "Green Rating", value: "IGBC Pre-Certified Platinum" },
      { label: "Delivery", value: "March–August 2030" },
      { label: "Clubhouse", value: "Dual Grand (22,000 Sq.Ft.)" },
    ],
    amenityHighlights: [
      "Dual Grand Clubhouses totalling 22,000 sq.ft. — first in East Pune",
      "Camping Machan, Trampoline Park & Adventure Play Zones",
      "Infinity Pool, Gymnasium & Yoga Pavilion",
      "Multipurpose Sports Courts (Basketball, Badminton, Cricket Pitch)",
      "Themed Children's Play Zones & Sensory Gardens",
      "EV Charging Infrastructure & Smart Home Automation",
    ],
    investmentCase:
      "Kharadi Annex is one of Pune's fastest appreciating micro-markets, driven by EON IT Park, WTC Pune, and Nagar Road commercial expansion. IvyLush's dual clubhouses and IGBC Platinum green rating position it for 15%–22% appreciation by possession in 2030.",
    rentalYield: "4.5% – 5.2%",
    faqs: [
      {
        q: "Where is Mahindra IvyLush located?",
        a: "Mahindra IvyLush is located in Kharadi Annex (near Wagholi), East Pune — approximately 10 minutes from EON Free Zone, World Trade Centre Pune, Viman Nagar, and Kalyani Nagar.",
      },
      {
        q: "What makes Mahindra IvyLush unique in East Pune?",
        a: "IvyLush features East Pune's first dual grand clubhouses with a combined 22,000 sq.ft. footprint, including a camping machan, adventure trails, and a zero-wasted-space carpet design across all 5 towers.",
      },
      {
        q: "What is the MahaRERA number for Mahindra IvyLush?",
        a: "Mahindra IvyLush is registered under MahaRERA with project numbers P52100055146 and P52100055147 for the respective tower phases.",
      },
    ],
    image:
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80",
  },
  {
    slug: "mahindra-citadel-pimpri-metro",
    name: "Mahindra Citadel",
    shortName: "Mahindra Citadel",
    location: "Vallabh Nagar, Pimpri, Pune 411018",
    microMarket: "Pimpri-Chinchwad (PCMC)",
    status: "Under Construction",
    landArea: "9.66 Acres",
    typologies: [
      "1 BHK",
      "2 BHK Premium",
      "3 BHK Viva & Ultra",
      "4 BHK Luxury",
    ],
    unitsCount: "900+ Residences (Bastions I, J, K & Tower L)",
    deliveryYear: "2026–2027 (Phased Deliveries)",
    reraNumber: "P52100047468 / P52100051877",
    greenRating: "IGBC Pre-Certified Gold",
    h1: "Mahindra Citadel Pimpri: Metro-Adjacent Luxury on Old Mumbai-Pune Highway",
    metaTitle:
      "Mahindra Citadel Pimpri | Sant Tukaram Metro 2-Min Walk | PCMC Luxury Homes",
    metaDescription:
      "Mahindra Citadel is directly adjacent to Sant Tukaram Nagar Metro Station, Pimpri. 9.66-acre luxury development with half-Olympic pool, cinema lounge & biometric automation.",
    heroTagline:
      "9.66 Acres · 2-Min Walk to Metro · Half-Olympic Pool · Old Mumbai-Pune Highway",
    distanceFromMahalunge: "14.2 km via Hinjewadi-Aundh-Pimpri",
    transitHighlight:
      "2-Min walk to Sant Tukaram Nagar Metro Station (Purple Line)",
    keySpecs: [
      { label: "Land Area", value: "9.66 Acres (900+ Residences)" },
      { label: "Configuration", value: "1, 2, 3 & 4 BHK Residences" },
      { label: "MahaRERA", value: "P52100047468 / P52100051877" },
      { label: "Green Rating", value: "IGBC Pre-Certified Gold" },
      { label: "Metro Access", value: "2-Min Walk (Sant Tukaram Nagar)" },
      { label: "Delivery", value: "2026–2027 (Phased)" },
    ],
    amenityHighlights: [
      "Half-Olympic Swimming Pool — PCMC's Most Impressive Aquatic Amenity",
      "Private Cinema Lounge & Entertainment Pavilion",
      "Biometric Smart Entry & Visitor Management System",
      "Sports Health Loop, Yoga Deck & Gymnasium",
      "Senior Citizen Wellness Garden & Children Play Court",
      "Sant Tukaram Nagar Metro — 2-Min Walking Distance",
    ],
    investmentCase:
      "Mahindra Citadel is one of Maharashtra's only Grade-A residential developments directly adjacent to an operational metro station. Metro-adjacency premiums in Pune average 18%–25% over non-metro locations, making Citadel a powerful rental income and capital appreciation play.",
    rentalYield: "4.9% – 5.6%",
    faqs: [
      {
        q: "How far is Mahindra Citadel from Sant Tukaram Nagar Metro Station?",
        a: "Mahindra Citadel is directly adjacent to Sant Tukaram Nagar Metro Station on the Old Mumbai-Pune Highway in Pimpri — residents can reach the station platform in a 2-minute walk from their lobby.",
      },
      {
        q: "What configurations are available at Mahindra Citadel?",
        a: "Mahindra Citadel offers 1 BHK, 2 BHK Premium, 3 BHK Viva & Ultra, and 4 BHK Luxury configurations across Bastions I, J, K and Tower L.",
      },
      {
        q: "When is Mahindra Citadel expected to be delivered?",
        a: "Mahindra Citadel is delivering in phased stages between 2026 and 2027, with MahaRERA registered milestones under project numbers P52100047468 and P52100051877.",
      },
    ],
    image:
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
  },
  {
    slug: "mahindra-happinest-tathawade",
    name: "Mahindra Happinest Tathawade",
    shortName: "Happinest Tathawade",
    location: "Tathawade, West Pune 411033",
    microMarket: "West Pune — Tathawade / Wakad",
    status: "Under Construction",
    landArea: "7.2 Acres (4 Phases)",
    typologies: ["1 BHK Fusion Homes", "2 BHK Fusion Homes"],
    unitsCount: "900+ Fusion Residences (Phases 1–4)",
    deliveryYear: "2025–2026 (Phased)",
    reraNumber: "P52100028049 / P52100030142",
    greenRating: "IGBC Pre-Certified Platinum",
    h1: "Mahindra Happinest Tathawade: India's Iconic 1.5-Acre Skywalk Community",
    metaTitle:
      "Mahindra Happinest Tathawade | 1 & 2 BHK Fusion Homes | 1.5-Acre Skywalk",
    metaDescription:
      "Mahindra Happinest Tathawade features India's first 1.5-acre elevated skywalk, biophilic micro-climate design, and rapid Hinjewadi access. Explore 1 & 2 BHK Fusion Home pricing.",
    heroTagline:
      "7.2 Acres · 1.5-Acre Iconic Skywalk · 7-Min Hinjewadi · Phases 1–4 Under Construction",
    distanceFromMahalunge: "7.8 km via Wakad-Hinjewadi link",
    transitHighlight:
      "4 mins to Mumbai-Pune Expressway, Wakad & Hinjewadi Phase 1",
    keySpecs: [
      { label: "Land Area", value: "7.2 Acres (4 Phases)" },
      { label: "Configuration", value: "1 BHK & 2 BHK Fusion Homes" },
      { label: "MahaRERA", value: "P52100028049 / P52100030142" },
      { label: "Green Rating", value: "IGBC Pre-Certified Platinum" },
      { label: "Skywalk", value: "1.5-Acre Elevated (Iconic)" },
      { label: "Delivery", value: "2025–2026 (Phased)" },
    ],
    amenityHighlights: [
      "1.5-Acre Elevated Skywalk — India's First in Residential Development",
      "Dual-Tier Aerial Clubhouse with Panoramic City Views",
      "Biophilic Micro-Climatic Architecture for 3°C Natural Cooling",
      "Dedicated Work-From-Home Pods & Co-Working Lounge",
      "Infinity Pool, Gymnasium & Aerial Yoga Deck",
      "D.Y. Patil University Campus & Wakad within 3 Minutes",
    ],
    investmentCase:
      "Happinest Tathawade targets the high-velocity IT workforce rental market, with Phases 1 & 2 delivered and Phase 4 under active construction. Its unique 1.5-acre skywalk and sub-₹1-Crore entry point make it a top rental income asset for first-time investors.",
    rentalYield: "5.0% – 5.8%",
    faqs: [
      {
        q: "What is unique about Mahindra Happinest Tathawade?",
        a: "Happinest Tathawade is home to India's first 1.5-acre elevated skywalk connecting multiple residential towers — a signature engineering feat offering panoramic skyline fitness tracks unavailable in any competing Tathawade or Wakad development.",
      },
      {
        q: "What is the price range for Mahindra Happinest Tathawade?",
        a: "Mahindra Happinest Tathawade is positioned as an affordable luxury development targeting prices below ₹1 Crore for 1 BHK Fusion Homes. Official pricing varies by phase and is available on request.",
      },
      {
        q: "How far is Happinest Tathawade from Hinjewadi Phase 1?",
        a: "Happinest Tathawade is approximately 7–10 minutes from Hinjewadi Phase 1 IT Park via Bhumkar Chowk, making it a preferred residential choice for Infosys, Wipro, and Cognizant employees.",
      },
    ],
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
  },
  {
    slug: "mahindra-antheia-pimpri",
    name: "Mahindra Antheia",
    shortName: "Mahindra Antheia",
    location: "Nehru Nagar Rd, Pimpri Colony, Pune 411018",
    microMarket: "Pimpri-Chinchwad (PCMC)",
    status: "Delivered",
    landArea: "16 Acres",
    typologies: ["1 BHK", "2 BHK", "2.5 BHK", "3 BHK", "4 BHK"],
    unitsCount: "1,000+ Delivered Homes",
    deliveryYear: "Successfully Delivered with OC",
    greenRating: "IGBC Certified Green Community",
    h1: "Mahindra Antheia Pimpri: Delivered 16-Acre Integrated Community",
    metaTitle:
      "Mahindra Antheia Pimpri | Delivered Community | Resale & Rental Flats",
    metaDescription:
      "Mahindra Antheia is Pimpri-Chinchwad's landmark 16-acre delivered green community by Mahindra Lifespaces. Explore resale pricing, rental yields, and resident testimonials.",
    heroTagline:
      "16 Acres · 1,000+ Delivered Homes · Full OC Received · IGBC Green Certified",
    distanceFromMahalunge: "15.5 km",
    transitHighlight:
      "Nehru Nagar Road — close to Pimpri Station, industrial belt, and PCMC commercial hubs",
    keySpecs: [
      { label: "Land Area", value: "16 Acres (Integrated Community)" },
      { label: "Configuration", value: "1, 2, 2.5, 3 & 4 BHK" },
      { label: "Status", value: "Fully Delivered (OC Received)" },
      { label: "Green Rating", value: "IGBC Certified Green" },
      { label: "Units", value: "1,000+ Delivered Homes" },
      { label: "Contact", value: "+91 1800 267 1010" },
    ],
    amenityHighlights: [
      "Extensive Sports Pavilion with Cricket, Football & Basketball Courts",
      "Senior Citizen Wellness Enclave & Amphitheatre",
      "Landscaped Central Promenades & Jogging Tracks",
      "Community Clubhouse with Swimming Pool & Gymnasium",
      "Children's Dedicated Play Zones & Sensory Gardens",
      "IGBC-Certified Green Community with Mature Tree Canopy",
    ],
    investmentCase:
      "As a fully delivered Mahindra Lifespaces community with Occupancy Certificate, Antheia offers immediate rental income with zero construction risk. Secondary market pricing and rental yields of 4.2%–4.8% make it an excellent portfolio addition for conservative investors.",
    rentalYield: "4.2% – 4.8%",
    faqs: [
      {
        q: "Is Mahindra Antheia fully delivered?",
        a: "Yes. Mahindra Antheia is a fully delivered residential community with Occupancy Certificate (OC) issued, making it available for immediate possession, resale, or rental leasing.",
      },
      {
        q: "What are typical resale prices at Mahindra Antheia?",
        a: "Resale pricing at Mahindra Antheia varies based on configuration and floor level. 2 BHK units typically trade in the ₹75 Lakh – ₹1.05 Crore range in the current secondary market.",
      },
      {
        q: "What is the rental yield at Mahindra Antheia Pimpri?",
        a: "Mahindra Antheia generates consistent rental yields of 4.2%–4.8% driven by proximity to PCMC industrial parks, Pimpri railway station, and established social infrastructure in Nehru Nagar.",
      },
    ],
    image:
      "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=1200&q=80",
  },
  {
    slug: "mahindra-centralis-pimpri",
    name: "Mahindra Centralis",
    shortName: "Mahindra Centralis",
    location: "CTS 57/58/A, Nehru Nagar Rd, Pimpri Chowk, Pune 411018",
    microMarket: "Pimpri-Chinchwad (PCMC)",
    status: "Delivered",
    landArea: "4.5 Acres (4 High-Rise Towers)",
    typologies: ["1 BHK Urban", "2 BHK Premium Residences"],
    unitsCount: "400+ Delivered Residences",
    deliveryYear: "2022–2023 (Delivered)",
    reraNumber: "P52100019775",
    greenRating: "IGBC Certified Gold",
    h1: "Mahindra Centralis Pimpri: Delivered High-Rise Urban Enclave",
    metaTitle:
      "Mahindra Centralis Pimpri | Delivered 1 & 2 BHK | Resale & Rental",
    metaDescription:
      "Mahindra Centralis is a delivered 4-tower high-rise urban enclave in Pimpri Chowk with IGBC Gold certification. Explore resale pricing, rental yield, and Mahindra Lifespaces heritage.",
    heroTagline:
      "4.5 Acres · 4 High-Rise Towers · IGBC Gold · MahaRERA OC Delivered 2022–2023",
    distanceFromMahalunge: "14.8 km",
    transitHighlight:
      "Pimpri Chowk — rapid access to Morewadi, Old Mumbai-Pune Highway & Pimpri Station",
    keySpecs: [
      { label: "Land Area", value: "4.5 Acres (4 Towers)" },
      { label: "Configuration", value: "1 BHK Urban & 2 BHK Premium" },
      { label: "MahaRERA", value: "P52100019775 (OC Received)" },
      { label: "Green Rating", value: "IGBC Gold Certified" },
      { label: "Units", value: "400+ Delivered Residences" },
      { label: "Delivery", value: "2022–2023 (Completed)" },
    ],
    amenityHighlights: [
      "Architecturally Sleek 4-Tower High-Rise Design with 80% Natural Daylighting",
      "Community Clubhouse with Gymnasium & Multi-Purpose Court",
      "Landscaped Podium Garden with Jogging Track",
      "Children's Play Area & Senior Citizen Corner",
      "EV Charging Points & Covered Car Parking",
      "IGBC Gold Certified with Low Energy Operational Footprint",
    ],
    investmentCase:
      "Centralis is a delivered MahaRERA OC asset offering zero construction risk with immediate rental income from PCMC's industrial and commercial workforce. Its transit-oriented location and IGBC Gold certification ensure sustained demand.",
    rentalYield: "4.4% – 5.0%",
    faqs: [
      {
        q: "What is MahaRERA number for Mahindra Centralis?",
        a: "Mahindra Centralis is registered under MahaRERA project number P52100019775 with full Occupancy Certificate (OC) issued, confirming legal completion of all 4 residential towers.",
      },
      {
        q: "Is Mahindra Centralis a good rental investment?",
        a: "Yes. Centralis's location at Pimpri Chowk near the Old Mumbai-Pune Highway and PCMC industrial belt generates consistent 4.4%–5.0% rental yields with near-zero vacancy rates.",
      },
    ],
    image:
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80",
  },
  {
    slug: "mahindra-nestalgia-pimpri",
    name: "Mahindra Nestalgia",
    shortName: "Mahindra Nestalgia",
    location: "Bhosari Road, Nehru Nagar, Pimpri Colony, Pune 411018",
    microMarket: "Pimpri-Chinchwad (PCMC)",
    status: "Delivered",
    landArea: "Biophilic Residential Enclave",
    typologies: ["2 BHK", "3 BHK Biophilic Residences"],
    unitsCount: "Lifestyle Homes with Heritage Nostalgia Theme",
    deliveryYear: "Successfully Delivered",
    greenRating: "IGBC Certified Green Community",
    h1: "Mahindra Nestalgia Pimpri: Biophilic Heritage Residential Community",
    metaTitle:
      "Mahindra Nestalgia Pimpri | Delivered 2 & 3 BHK | IGBC Green Community",
    metaDescription:
      "Mahindra Nestalgia is a delivered biophilic residential community in Nehru Nagar, Pimpri. Nostalgia-themed sensory gardens, native flora, and barefoot pathways for conscious living.",
    heroTagline:
      "Delivered Community · Biophilic Design · Native Flora Gardens · IGBC Green Certified",
    distanceFromMahalunge: "15.2 km",
    transitHighlight:
      "Bhosari Road, Nehru Nagar — close to Pimpri Colony, PCMC industrial and commercial hubs",
    keySpecs: [
      { label: "Location", value: "Bhosari Road, Nehru Nagar, Pimpri" },
      { label: "Configuration", value: "2 BHK & 3 BHK Residences" },
      { label: "Status", value: "Fully Delivered" },
      { label: "Green Rating", value: "IGBC Certified Green" },
      { label: "Contact", value: "+91 22 6253 4658" },
      { label: "Theme", value: "Biophilic Heritage Nostalgia" },
    ],
    amenityHighlights: [
      "Nostalgia-Themed Native Flora Sensory Gardens",
      "Barefoot Healing Pathways & Biophilic Green Canopy",
      "Community Clubhouse & Recreational Amenities",
      "Children's Heritage Play Zones & Outdoor Activity Courts",
      "Senior Citizen Wellness & Social Gathering Spaces",
      "IGBC Green Certified with Mature Tree Corridors",
    ],
    investmentCase:
      "Nestalgia appeals to buyers seeking a delivered community with unique biophilic character in PCMC. Its distinctive heritage-nostalgia design and mature community ambiance command a lifestyle premium over standard PCMC developments.",
    rentalYield: "4.0% – 4.6%",
    faqs: [
      {
        q: "What is the concept behind Mahindra Nestalgia?",
        a: "Mahindra Nestalgia is designed around childhood nostalgia themes — incorporating native flora sensory gardens, barefoot healing pathways, heritage play zones, and open community courtyards that evoke a slower, more connected pace of living.",
      },
      {
        q: "Is Mahindra Nestalgia fully delivered?",
        a: "Yes. Mahindra Nestalgia is a fully delivered residential community in Nehru Nagar, Pimpri Colony, available for immediate resale, rental, or secondary market investment.",
      },
    ],
    image:
      "https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&w=1200&q=80",
  },
  {
    slug: "mahindra-lartista-sopan-baug",
    name: "Mahindra L'Artista",
    shortName: "Mahindra L'Artista",
    location: "Empress Court, Sopan Baug Road, Ghorpadi, Pune 411001",
    microMarket: "Central Pune (Ghorpadi / Sopan Baug)",
    status: "Delivered",
    landArea: "Boutique Ultra-Luxury Landmark",
    typologies: ["3 BHK Bespoke Suites", "4 BHK Presidential Residences"],
    unitsCount: "Exclusive Luxury Boutique Enclave",
    deliveryYear: "Delivered Heritage Luxury",
    greenRating: "Certified High-End Sustainable Architecture",
    h1: "Mahindra L'Artista Sopan Baug: Ultra-Luxury Art-Inspired Residences",
    metaTitle:
      "Mahindra L'Artista Ghorpadi Pune | Ultra-Luxury 3 & 4 BHK Sopan Baug",
    metaDescription:
      "Mahindra L'Artista at Sopan Baug, Ghorpadi offers bespoke ultra-luxury 3 & 4 BHK residences with private elevators, artisanal finishes, and direct Koregaon Park access.",
    heroTagline:
      "Ultra-Luxury · Art-Inspired Architecture · Private Elevators · Koregaon Park 5-Min",
    distanceFromMahalunge: "22 km",
    transitHighlight:
      "Direct access to Koregaon Park, Kalyani Nagar, MG Road, and Pune Cantonment",
    keySpecs: [
      { label: "Location", value: "Empress Court, Sopan Baug, Ghorpadi" },
      { label: "Configuration", value: "3 BHK Bespoke & 4 BHK Presidential" },
      { label: "Status", value: "Delivered Ultra-Luxury" },
      { label: "USP", value: "Private Elevators & Artisanal Interiors" },
      { label: "Proximity", value: "5-Min to Koregaon Park" },
      { label: "Target", value: "High-Net-Worth Connoisseurs" },
    ],
    amenityHighlights: [
      "Private Residential Elevators for Each Unit",
      "Artisanal European-Inspired Interior Finishes",
      "Curated Sculpture Garden & Art-Inspired Common Spaces",
      "Concierge-Level Security & Resident Services",
      "Lush Tree Canopy & Manicured Private Grounds",
      "5-Minute Drive to Koregaon Park's Premium Dining & Social Scene",
    ],
    investmentCase:
      "L'Artista represents Mahindra Lifespaces' foray into ultra-luxury boutique residential real estate in central Pune's most prestigious Sopan Baug address. Its bespoke craftsmanship and Koregaon Park proximity ensure exceptional capital preservation and high-net-worth rental demand.",
    rentalYield: "3.5% – 4.2% (Ultra-Luxury Premium)",
    faqs: [
      {
        q: "Who is Mahindra L'Artista designed for?",
        a: "Mahindra L'Artista is crafted for ultra-high-net-worth buyers and connoisseurs seeking bespoke artisanal finishes, private residential elevators, and an exclusive central Pune address in Sopan Baug, Ghorpadi.",
      },
      {
        q: "How far is Mahindra L'Artista from Koregaon Park?",
        a: "Mahindra L'Artista on Sopan Baug Road, Ghorpadi is just 5 minutes from Koregaon Park's premium F&B, social clubs, and international schools.",
      },
    ],
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
  },
  {
    slug: "mahindra-woods-pimpri",
    name: "Mahindra Woods",
    shortName: "Mahindra Woods",
    location: "Pimpri, Pune 411018",
    microMarket: "Pimpri-Chinchwad (PCMC)",
    status: "Delivered",
    landArea: "Boutique Residential Heritage Enclave",
    typologies: ["2 BHK", "3 BHK Residences"],
    unitsCount: "250+ Delivered Homes",
    deliveryYear: "Successfully Delivered Heritage Community",
    greenRating: "IGBC Certified Green Living",
    h1: "Mahindra Woods Pimpri: Delivered Heritage Community with Mature Tree Cover",
    metaTitle:
      "Mahindra Woods Pimpri | Delivered 2 & 3 BHK | Resale & Rental PCMC",
    metaDescription:
      "Mahindra Woods in Pimpri is an established delivered residential heritage community by Mahindra Lifespaces with mature tree-lined pathways and strong PCMC resale demand.",
    heroTagline:
      "Delivered Heritage Community · 250+ Homes · IGBC Green · Mature Tree-Lined Pathways",
    distanceFromMahalunge: "15.1 km",
    transitHighlight:
      "Pimpri industrial and residential belt with access to PCMC commercial hubs",
    keySpecs: [
      { label: "Location", value: "Pimpri, Pune 411018" },
      { label: "Configuration", value: "2 BHK & 3 BHK Residences" },
      { label: "Status", value: "Fully Delivered" },
      { label: "Green Rating", value: "IGBC Certified Green" },
      { label: "Units", value: "250+ Delivered Homes" },
      { label: "Community Age", value: "Established Heritage Community" },
    ],
    amenityHighlights: [
      "Mature Tree-Lined Pathways & Heritage Green Corridors",
      "Community Clubhouse, Gymnasium & Swimming Pool",
      "Children's Play Area & Outdoor Sports Courts",
      "Senior Citizen Relaxation Garden",
      "Established Social Infrastructure & Cohesive Resident Community",
      "IGBC Green Certified with Sustainable Operations",
    ],
    investmentCase:
      "Mahindra Woods provides immediate rental income with zero construction risk. Its established community reputation, mature green infrastructure, and PCMC industrial belt proximity create consistent demand from corporate and family tenants.",
    rentalYield: "4.0% – 4.5%",
    faqs: [
      {
        q: "Is Mahindra Woods Pimpri fully delivered?",
        a: "Yes. Mahindra Woods is a fully delivered and established residential community in Pimpri with over 250 homes, mature landscaping, and an active resident welfare association.",
      },
      {
        q: "What is the resale value of Mahindra Woods Pimpri?",
        a: "Resale values at Mahindra Woods reflect Pimpri's steady appreciation trajectory, typically trading at ₹65–₹90 Lakh for 2 BHK configurations depending on floor and facing.",
      },
    ],
    image:
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=80",
  },
  {
    slug: "mahindra-royale-pimpri-pune",
    name: "Mahindra Royale",
    shortName: "Mahindra Royale",
    location: "Nehru Nagar, Pimpri, Pune 411018",
    microMarket: "Pimpri-Chinchwad (PCMC)",
    status: "Delivered",
    landArea: "Established Multi-Tower Community",
    typologies: ["2 BHK", "3 BHK Residences"],
    unitsCount: "500+ Delivered Families",
    deliveryYear: "Delivered with Occupation Certificate (OC)",
    greenRating: "IGBC Certified Green Community",
    h1: "Mahindra Royale Pimpri, Pune: Delivered 2 & 3 BHK Landmark",
    metaTitle: "Mahindra Royale Pimpri Pune | Delivered 2 & 3 BHK",
    metaDescription:
      "Explore Mahindra Royale in Nehru Nagar, Pimpri, Pune. Delivered 2 & 3 BHK homes by Mahindra Lifespaces with OC, clubhouse & Pimpri Metro access.",
    heroTagline:
      "Delivered Landmark · OC Received · Nehru Nagar, Pimpri · Near Pimpri Metro",
    distanceFromMahalunge: "14.8 km via Wakad–Pimpri Corridor",
    transitHighlight:
      "Minutes from Pimpri Metro Station, Old Mumbai-Pune Highway & Finolex Chowk",
    keySpecs: [
      { label: "Location", value: "Nehru Nagar, Pimpri, Pune 411018" },
      { label: "Configuration", value: "2 BHK & 3 BHK Residences" },
      { label: "Status", value: "Delivered (OC Received)" },
      { label: "Green Rating", value: "IGBC Certified Green" },
      { label: "Community", value: "500+ Resident Families" },
      { label: "Transit", value: "Near Pimpri Metro Station" },
    ],
    amenityHighlights: [
      "Grand Community Clubhouse & Indoor Fitness Centre",
      "Swimming Pool, Kids Splash Zone & Landscaped Podium",
      "Multi-Purpose Hall, Jogging Track & Amphitheatre",
      "24x7 Gated Security with Rainwater Harvesting",
    ],
    investmentCase:
      "Mahindra Royale is one of PCMC's most sought-after delivered Mahindra Lifespaces communities, offering immediate possession, strong resale liquidity, and steady corporate tenant demand near Pimpri-Bhosari industrial and IT hubs.",
    rentalYield: "4.1% – 4.6%",
    faqs: [
      {
        q: "Is Mahindra Royale Pimpri ready to move?",
        a: "Yes, Mahindra Royale in Nehru Nagar, Pimpri is a fully delivered Mahindra Lifespaces community with Occupation Certificate (OC) and active resale/rental inventory.",
      },
      {
        q: "How does Mahindra Royale compare to Mahindra Rivenza Mahalunge?",
        a: "Mahindra Royale offers ready resale homes in Pimpri, whereas Mahindra Rivenza is Mahindra Lifespaces' newly launched 13.46-acre flagship in Baner Annex / Mahalunge starting ₹90 Lakhs*.",
      },
    ],
    image: "/images/official/mahindra-rivenza-architectural-elevation.webp",
  },
  {
    slug: "mahindra-vista-kandivali-east-mumbai",
    name: "Mahindra Vista",
    shortName: "Mahindra Vista",
    location: "Kandivali East, Western Suburbs, Mumbai 400101",
    microMarket: "Kandivali East (Western Suburbs, Mumbai)",
    status: "Under Construction",
    landArea: "Multi-Acre Biophilic High-Rise Township",
    typologies: ["2 BHK", "3 BHK", "4 BHK Luxury Residences"],
    unitsCount: "High-Rise Towers with Net-Zero Waste Engineering",
    deliveryYear: "Phased Handover Under MahaRERA Schedule",
    greenRating: "IGBC Platinum / Net-Zero Focused Design",
    h1: "Mahindra Vista Kandivali East, Mumbai: 2, 3 & 4 BHK Net-Zero Living",
    metaTitle: "Mahindra Vista Kandivali East Mumbai | 2, 3 & 4 BHK",
    metaDescription:
      "Explore Mahindra Vista in Kandivali East, Mumbai by Mahindra Lifespaces. 2, 3 & 4 BHK biophilic high-rise homes near Western Express Highway & Metro.",
    heroTagline:
      "Kandivali East, Mumbai · Net-Zero Focused · Near Western Express Highway & Metro",
    distanceFromMahalunge: "138 km via Mumbai-Pune Expressway",
    transitHighlight:
      "Direct access to Western Express Highway, Mumbai Metro Line 7 & Kandivali Railway Station",
    keySpecs: [
      { label: "Location", value: "Kandivali East, Mumbai 400101" },
      { label: "Configurations", value: "2, 3 & 4 BHK Residences" },
      { label: "Status", value: "Under Construction" },
      { label: "Sustainability", value: "Net-Zero Focused Biophilic Design" },
      { label: "Highway Access", value: "Western Express Highway" },
      { label: "Developer", value: "Mahindra Lifespaces (NSE: MAHLIFE)" },
    ],
    amenityHighlights: [
      "Biophilic Podium Gardens & Elevated Wellness Decks",
      "Resort-Style Swimming Pool, Clubhouse & Fitness Studio",
      "Co-Working Lounges, Children's Play Zones & Indoor Games",
      "Solar Micro-Grid, Rainwater Harvesting & Net-Zero Waste Systems",
    ],
    investmentCase:
      "Mahindra Vista brings Mahindra Lifespaces' Net-Zero sustainability leadership to Kandivali East, one of Mumbai's highest-demand Western Suburb residential corridors anchored by Metro Line 7 and Thakur Complex social infrastructure.",
    rentalYield: "3.2% – 3.8%",
    faqs: [
      {
        q: "What configurations are offered at Mahindra Vista Kandivali East?",
        a: "Mahindra Vista offers contemporary 2, 3, and 4 BHK residences with biophilic podium views and modern clubhouse amenities in Kandivali East, Mumbai.",
      },
      {
        q: "How is connectivity from Mahindra Vista Mumbai?",
        a: "Mahindra Vista connects seamlessly to the Western Express Highway, Mumbai Metro Line 7, and Kandivali Station, linking Bandra-Kurla Complex (BKC) and Andheri.",
      },
    ],
    image: "/images/official/swimming-pool-sunken-aqua-bar.webp",
  },
  {
    slug: "mahindra-beaconhill-mahalaxmi-mumbai",
    name: "Mahindra BeaconHill",
    shortName: "Mahindra BeaconHill",
    location: "Mahalaxmi, South Mumbai 400011",
    microMarket: "Mahalaxmi (South Mumbai)",
    status: "Launched",
    landArea: "South Mumbai Ultra-Luxury High-Rise",
    typologies: ["3 BHK Luxury", "4 BHK Presidential Residences"],
    unitsCount: "Boutique Ultra-Luxury South Mumbai Residences",
    deliveryYear: "As per MahaRERA Sanctioned Timeline",
    greenRating: "IGBC Certified Green Luxury Architecture",
    h1: "Mahindra BeaconHill Mahalaxmi, Mumbai: 3 & 4 BHK South Mumbai Luxury",
    metaTitle: "Mahindra BeaconHill Mahalaxmi Mumbai | 3 & 4 BHK Luxury",
    metaDescription:
      "Discover Mahindra BeaconHill in Mahalaxmi, South Mumbai by Mahindra Lifespaces. Ultra-luxury 3 & 4 BHK high-rise residences with sea & racecourse vistas.",
    heroTagline:
      "Mahalaxmi, South Mumbai · Ultra-Luxury 3 & 4 BHK · Panoramic City & Sea Views",
    distanceFromMahalunge: "145 km via Atal Setu & Mumbai-Pune Expressway",
    transitHighlight:
      "Minutes from Coastal Road, Bandra-Worli Sea Link, Lower Parel & Mumbai Metro Line 3",
    keySpecs: [
      { label: "Location", value: "Mahalaxmi, South Mumbai 400011" },
      { label: "Configurations", value: "3 BHK & 4 BHK Ultra-Luxury" },
      { label: "Segment", value: "South Mumbai Trophy Residences" },
      { label: "Transit", value: "Coastal Road & Metro Line 3" },
      { label: "Green Rating", value: "IGBC Certified Green" },
      { label: "Developer", value: "Mahindra Lifespaces (Mahindra Group)" },
    ],
    amenityHighlights: [
      "Elevated Sky Lounge & Private Residents' Club",
      "Infinity-Edge Pool, Wellness Spa & Fitness Pavilion",
      "Private Concierge, Valet & Multi-Tier Security",
      "Panoramic Views Toward Mahalaxmi Racecourse & Arabian Sea",
    ],
    investmentCase:
      "Positioned in South Mumbai's prime Mahalaxmi–Worli–Lower Parel luxury triangle, Mahindra BeaconHill combines trophy-asset scarcity with Coastal Road and Metro Line 3 connectivity.",
    rentalYield: "3.0% – 3.5%",
    faqs: [
      {
        q: "Where is Mahindra BeaconHill located in Mumbai?",
        a: "Mahindra BeaconHill is located in Mahalaxmi, South Mumbai, offering rapid access to Lower Parel, Worli Sea Link, and the Mumbai Coastal Road.",
      },
      {
        q: "What apartment sizes are available at Mahindra BeaconHill?",
        a: "Mahindra BeaconHill features spacious 3 BHK and 4 BHK ultra-luxury residences designed for South Mumbai CXO and NRI families.",
      },
    ],
    image: "/images/official/mahindra-rivenza-architectural-elevation.webp",
  },
  {
    slug: "mahindra-rainforest-kanjurmarg-west-mumbai",
    name: "Mahindra Rainforest",
    shortName: "Mahindra Rainforest",
    location: "Off LBS Marg, Kanjurmarg West, Mumbai 400078",
    microMarket: "Kanjurmarg West (Central Suburbs, Mumbai)",
    status: "Under Construction",
    landArea: "Biophilic Central Suburb Community",
    typologies: ["2 BHK", "3 BHK Residences"],
    unitsCount: "High-Rise Towers Surrounded by Urban Greens",
    deliveryYear: "Phased MahaRERA Handover",
    greenRating: "IGBC Green Certified Development",
    h1: "Mahindra Rainforest Kanjurmarg West, Mumbai: 2 & 3 BHK Biophilic Homes",
    metaTitle: "Mahindra Rainforest Kanjurmarg West Mumbai | 2 & 3 BHK",
    metaDescription:
      "Explore Mahindra Rainforest off LBS Marg, Kanjurmarg West, Mumbai. 2 & 3 BHK green residences near Powai, Eastern Express Highway & Metro Line 4/6.",
    heroTagline:
      "Kanjurmarg West, Mumbai · Off LBS Marg · Near Powai, JVLR & Metro Corridor",
    distanceFromMahalunge: "136 km via Mumbai-Pune Expressway",
    transitHighlight:
      "Adjacent to LBS Marg, JVLR, Kanjurmarg Station & upcoming Metro Lines 4 and 6",
    keySpecs: [
      { label: "Location", value: "Kanjurmarg West, Mumbai 400078" },
      { label: "Configurations", value: "2 BHK & 3 BHK Residences" },
      { label: "Corridor", value: "LBS Marg – JVLR – Powai Belt" },
      { label: "Transit", value: "Metro Lines 4 & 6 + Central Rail" },
      { label: "Green Rating", value: "IGBC Certified Green" },
      { label: "Developer", value: "Mahindra Lifespaces" },
    ],
    amenityHighlights: [
      "Lush Rainforest-Themed Central Landscape & Miyawaki Greens",
      "Modern Clubhouse, Swimming Pool & Gymnasium",
      "Cross-Ventilated Layouts with Natural Daylight Optimization",
      "Close to Powai IT Parks, Hiranandani & Vikhroli Commercial Hub",
    ],
    investmentCase:
      "Kanjurmarg West sits at the junction of Powai, Vikhroli, and Bhandup, benefiting from Metro Line 4 (Wadala–Thane) and Metro Line 6 (Swami Samarth Nagar–Vikhroli) interchange connectivity.",
    rentalYield: "3.4% – 4.0%",
    faqs: [
      {
        q: "Why buy at Mahindra Rainforest Kanjurmarg West?",
        a: "It offers Mahindra Lifespaces' signature green living off LBS Marg with immediate access to Powai, Vikhroli business parks, and upcoming Metro Lines 4 & 6.",
      },
    ],
    image: "/images/official/yoga-lawn-biophilic-gardens.webp",
  },
  {
    slug: "mahindra-vicino-andheri-east-mumbai",
    name: "Mahindra Vicino",
    shortName: "Mahindra Vicino",
    location: "Suren Road, Andheri East, Mumbai 400093",
    microMarket: "Andheri East (Western Suburbs, Mumbai)",
    status: "Under Construction",
    landArea: "Boutique Urban Luxury Enclave",
    typologies: ["1 BHK", "2 BHK", "3 BHK Luxury Apartments"],
    unitsCount: "Boutique High-Rise near WEH Metro",
    deliveryYear: "Near-Possession / Phased Handover",
    greenRating: "IGBC Green Certified",
    h1: "Mahindra Vicino Andheri East, Mumbai: 1, 2 & 3 BHK Boutique Homes",
    metaTitle: "Mahindra Vicino Andheri East Mumbai | 1, 2 & 3 BHK",
    metaDescription:
      "Explore Mahindra Vicino on Suren Road, Andheri East, Mumbai. 1, 2 & 3 BHK luxury apartments walking distance from WEH Metro, MIDC & Mumbai Airport.",
    heroTagline:
      "Suren Road, Andheri East · Walk to WEH Metro · Near MIDC, SEEPZ & Airport",
    distanceFromMahalunge: "140 km via Mumbai-Pune Expressway",
    transitHighlight:
      "Walking access to Western Express Highway Metro, Gundavali Metro & Chhatrapati Shivaji Maharaj International Airport",
    keySpecs: [
      { label: "Location", value: "Suren Road, Andheri East, Mumbai" },
      { label: "Configurations", value: "1, 2 & 3 BHK Residences" },
      { label: "Employment Hub", value: "MIDC, SEEPZ & BKC Corridor" },
      { label: "Metro Access", value: "WEH & Gundavali Metro Stations" },
      { label: "Green Rating", value: "IGBC Certified Green" },
      { label: "Developer", value: "Mahindra Lifespaces" },
    ],
    amenityHighlights: [
      "Rooftop Sky Lounge & Landscaped Terrace Deck",
      "Fitness Studio, Indoor Recreation & Co-Working Spaces",
      "High-Speed Elevators & Multi-Level Security",
      "10 Minutes to Mumbai International Airport Terminal 2",
    ],
    investmentCase:
      "Located in Mumbai's busiest commercial and aviation hub, Mahindra Vicino commands strong corporate rental demand from MIDC, SEEPZ, and BKC executives.",
    rentalYield: "3.5% – 4.2%",
    faqs: [
      {
        q: "How far is Mahindra Vicino from Andheri Metro and Mumbai Airport?",
        a: "Mahindra Vicino on Suren Road is within walking distance of Western Express Highway Metro Station and ~10 minutes from Terminal 2 Airport.",
      },
    ],
    image: "/images/official/multipurpose-sports-arena.webp",
  },
  {
    slug: "mahindra-alcove-chandivali-mumbai",
    name: "Mahindra Alcove",
    shortName: "Mahindra Alcove",
    location: "Chandivali, Andheri-Powai Belt, Mumbai 400072",
    microMarket: "Chandivali – Powai (Mumbai)",
    status: "Under Construction",
    landArea: "Green Suburban Community",
    typologies: ["1 BHK", "2 BHK", "3 BHK Apartments"],
    unitsCount: "Multi-Tower Residential Community",
    deliveryYear: "Phased Delivery & Established Inventory",
    greenRating: "IGBC Certified Green Living",
    h1: "Mahindra Alcove Chandivali, Mumbai: 1, 2 & 3 BHK Near Powai",
    metaTitle: "Mahindra Alcove Chandivali Mumbai | 1, 2 & 3 BHK",
    metaDescription:
      "Discover Mahindra Alcove in Chandivali near Powai & Saki Naka Metro, Mumbai. 1, 2 & 3 BHK green residences by Mahindra Lifespaces.",
    heroTagline:
      "Chandivali, Mumbai · Minutes from Powai Lake, Hiranandani & Saki Naka Metro",
    distanceFromMahalunge: "137 km via Mumbai-Pune Expressway",
    transitHighlight:
      "Close to Saki Naka Metro Station, JVLR, Powai Business District & Mumbai Airport",
    keySpecs: [
      { label: "Location", value: "Chandivali, Mumbai 400072" },
      { label: "Configurations", value: "1, 2 & 3 BHK Apartments" },
      { label: "Adjacency", value: "Powai & Hiranandani Gardens" },
      { label: "Metro Access", value: "Saki Naka & Marol Naka Metro" },
      { label: "Green Rating", value: "IGBC Certified Green" },
      { label: "Developer", value: "Mahindra Lifespaces" },
    ],
    amenityHighlights: [
      "Central Landscaped Courtyard & Reflexology Pathways",
      "Clubhouse, Swimming Pool & Gymnasium",
      "Children's Play Park & Senior Citizen Seating Zones",
      "Rapid Connectivity to Powai, Andheri East & BKC",
    ],
    investmentCase:
      "Mahindra Alcove benefits from Powai's high-income corporate ecosystem while offering quieter green residential living with strong resale and rental absorption.",
    rentalYield: "3.4% – 4.0%",
    faqs: [
      {
        q: "What configurations does Mahindra Alcove Chandivali offer?",
        a: "Mahindra Alcove features well-planned 1, 2, and 3 BHK homes near Powai and Saki Naka Metro in Mumbai.",
      },
    ],
    image: "/images/official/floodlit-futsal-football-turf.webp",
  },
  {
    slug: "mahindra-happinest-kalyan-mmr",
    name: "Mahindra Happinest Kalyan",
    shortName: "Happinest Kalyan",
    location: "Bhiwandi-Kalyan Corridor, Kalyan West, MMR 421301",
    microMarket: "Kalyan – Bhiwandi Corridor (MMR)",
    status: "Under Construction",
    landArea: "Integrated Value-Housing Township",
    typologies: ["1 BHK", "1.5 BHK", "2 BHK", "3 BHK Smart Homes"],
    unitsCount: "Happinest Kalyan & Kalyan 2 Multi-Tower Phases",
    deliveryYear: "Delivered Phase 1 & Ongoing Phase 2",
    greenRating: "IGBC Certified Sustainable Homes",
    h1: "Mahindra Happinest Kalyan, MMR: 1, 1.5, 2 & 3 BHK Smart Homes",
    metaTitle: "Mahindra Happinest Kalyan MMR | 1, 1.5, 2 & 3 BHK",
    metaDescription:
      "Explore Mahindra Happinest Kalyan & Kalyan 2 in MMR. Value-focused 1, 1.5, 2 & 3 BHK homes linked to Metro Line 5 & Metro Line 12 (Kalyan-Taloja).",
    heroTagline:
      "Kalyan-Bhiwandi Corridor, MMR · IGBC Green · Metro Line 5 & Kalyan-Taloja Line 12",
    distanceFromMahalunge: "118 km via Mumbai-Pune Expressway",
    transitHighlight:
      "Connected to Kalyan Junction, Samruddhi Mahamarg, Metro Line 5 & Kalyan-Taloja Metro Line 12",
    keySpecs: [
      { label: "Location", value: "Kalyan-Bhiwandi Corridor, MMR" },
      { label: "Configurations", value: "1, 1.5, 2 & 3 BHK Homes" },
      { label: "Phases", value: "Happinest Kalyan & Kalyan 2" },
      { label: "Transit", value: "Metro Line 5 & Line 12 (Taloja)" },
      { label: "Green Rating", value: "IGBC Certified Green" },
      { label: "Developer", value: "Mahindra Lifespaces" },
    ],
    amenityHighlights: [
      "Large Central Green Lawns & Community Amphitheatre",
      "Clubhouse, Gym, Multi-Sport Courts & Kids Play Zones",
      "Senior Citizen Pavilions & Jogging Loops",
      "Accessible Entry Pricing with Mahindra Group Construction Quality",
    ],
    investmentCase:
      "Mahindra Happinest Kalyan & Kalyan 2 capture MMR's fastest-growing infrastructure belt anchored by Metro Line 5 (Thane–Bhiwandi–Kalyan) and Metro Line 12 connecting Kalyan to Taloja and Navi Mumbai.",
    rentalYield: "3.8% – 4.5%",
    faqs: [
      {
        q: "How is Mahindra Happinest Kalyan connected to Navi Mumbai and Taloja?",
        a: "Kalyan connects directly toward Taloja and Navi Mumbai via the upcoming Mumbai Metro Line 12 (Kalyan–Dombivli–Taloja) corridor alongside Metro Line 5 to Thane.",
      },
    ],
    image: "/images/official/master-plan-layout-cad.webp",
  },
  {
    slug: "mahindra-retreat-salisbury-park-pune",
    name: "Mahindra Retreat",
    shortName: "Mahindra Retreat",
    location: "Salisbury Park, Gultekdi, Pune 411037",
    microMarket: "Central / South Pune (Salisbury Park)",
    status: "Delivered",
    landArea: "Established Boutique Luxury Enclave",
    typologies: ["2 BHK", "3 BHK Residences"],
    unitsCount: "Delivered Boutique Community",
    deliveryYear: "Delivered Legacy Landmark",
    greenRating: "IGBC Green Living Standards",
    h1: "Mahindra Retreat Salisbury Park, Pune: Delivered Legacy Residences",
    metaTitle: "Mahindra Retreat Salisbury Park Pune | Delivered Legacy Homes",
    metaDescription:
      "Explore Mahindra Retreat in Salisbury Park, Pune — a delivered legacy residential community by Mahindra Lifespaces near Market Yard, Camp & Swargate.",
    heroTagline:
      "Salisbury Park, Pune · Delivered Legacy Community · Central Pune Connectivity",
    distanceFromMahalunge: "17.5 km via University Road & Tilak Road",
    transitHighlight:
      "Minutes from Swargate Metro Station, Pune Camp, Koregaon Park & Satara Road",
    keySpecs: [
      { label: "Location", value: "Salisbury Park, Pune 411037" },
      { label: "Configuration", value: "2 BHK & 3 BHK Residences" },
      { label: "Status", value: "Delivered Legacy Project" },
      { label: "Connectivity", value: "Near Swargate Metro & Camp" },
      { label: "Developer", value: "Mahindra Lifespaces" },
    ],
    amenityHighlights: [
      "Lush Mature Landscaping & Quiet Residential Streets",
      "Community Clubhouse, Fitness Zone & Kids Play Area",
      "24x7 Gated Security & Power Backup",
    ],
    investmentCase:
      "Mahindra Retreat demonstrates Mahindra Lifespaces' multi-decade delivery legacy in Central Pune's Salisbury Park, commanding enduring resale value and low-vacancy family demand.",
    rentalYield: "3.6% – 4.1%",
    faqs: [
      {
        q: "Where is Mahindra Retreat located in Pune?",
        a: "Mahindra Retreat is a delivered residential enclave in Salisbury Park, Pune 411037, close to Swargate Metro and Pune Camp.",
      },
    ],
    image: "/images/official/yoga-lawn-biophilic-gardens.webp",
  },
  {
    slug: "mahindra-le-mirage-boat-club-road-pune",
    name: "Mahindra Le Mirage",
    shortName: "Mahindra Le Mirage",
    location: "Boat Club Road, Sangamwadi, Pune 411001",
    microMarket: "Central Pune (Boat Club Road)",
    status: "Delivered",
    landArea: "Ultra-Prime Central Pune Address",
    typologies: ["3 BHK", "4 BHK Luxury Residences"],
    unitsCount: "Boutique Ultra-Luxury Enclave",
    deliveryYear: "Delivered Flagship Legacy",
    greenRating: "Low-Density Heritage Enclave",
    h1: "Mahindra Le Mirage Boat Club Road, Pune: Ultra-Prime Legacy Homes",
    metaTitle: "Mahindra Le Mirage Boat Club Road Pune | Luxury Residences",
    metaDescription:
      "Discover Mahindra Le Mirage on Boat Club Road, Pune — a delivered ultra-prime Mahindra Lifespaces address near Koregaon Park & Bund Garden Metro.",
    heroTagline:
      "Boat Club Road, Pune · Delivered Ultra-Prime Address · Near Koregaon Park",
    distanceFromMahalunge: "16.2 km via Baner Road & Shivajinagar",
    transitHighlight:
      "Walking distance to Bund Garden Metro Station, Koregaon Park & Pune Railway Station",
    keySpecs: [
      { label: "Location", value: "Boat Club Road, Pune 411001" },
      { label: "Configuration", value: "3 BHK & 4 BHK Luxury" },
      { label: "Status", value: "Delivered Legacy Landmark" },
      { label: "Adjacency", value: "Koregaon Park & Bund Garden" },
      { label: "Developer", value: "Mahindra Lifespaces" },
    ],
    amenityHighlights: [
      "Prestigious Boat Club Road Address with Mature Tree Canopy",
      "Spacious Floor Plates & High-Privacy Resident Community",
      "24x7 Security & Dedicated Covered Parking",
    ],
    investmentCase:
      "Boat Club Road is Pune's blue-chip residential micro-market; Mahindra Le Mirage holds trophy scarcity value alongside newer Mahindra Lifespaces launches like Mahindra Rivenza Mahalunge.",
    rentalYield: "3.5% – 4.0%",
    faqs: [
      {
        q: "Is Mahindra Le Mirage on Boat Club Road delivered?",
        a: "Yes, Mahindra Le Mirage is a delivered ultra-prime legacy residential development by Mahindra Lifespaces on Boat Club Road, Pune.",
      },
    ],
    image: "/images/official/mahindra-rivenza-architectural-elevation.webp",
  },
  {
    slug: "mahindra-citadel-bastion-sanctum-pimpri",
    name: "Mahindra Citadel Bastion & Codename Sanctum",
    shortName: "Citadel Bastion & Sanctum",
    location: "Vallabh Nagar, Pimpri, Pune 411018",
    microMarket: "Pimpri-Chinchwad (PCMC)",
    status: "Under Construction",
    landArea: "9.66 Acres Integrated Township Phases",
    typologies: ["2 BHK", "3 BHK", "4 BHK Residences"],
    unitsCount: "Bastion Phase 1/2, Tower L & Codename Sanctum",
    deliveryYear: "Phased Handover Under MahaRERA",
    reraNumber: "P52100047468 / P52100051877",
    greenRating: "IGBC Certified Green Township",
    h1: "Mahindra Citadel Bastion & Codename Sanctum Pimpri: 2, 3 & 4 BHK",
    metaTitle: "Mahindra Citadel Bastion & Sanctum Pimpri | 2, 3 & 4 BHK",
    metaDescription:
      "Explore Mahindra Citadel Bastion, Phase 3 Towers & Codename Sanctum in Vallabh Nagar, Pimpri, Pune. 2, 3 & 4 BHK homes near Sant Tukaram Metro.",
    heroTagline:
      "Vallabh Nagar, Pimpri · Bastion & Sanctum Phases · Walk to Metro Station",
    distanceFromMahalunge: "14.2 km via Mumbai-Pune Highway",
    transitHighlight:
      "Direct walking access to Sant Tukaram Nagar Metro Station on Old Mumbai-Pune Highway",
    keySpecs: [
      { label: "Location", value: "Vallabh Nagar, Pimpri, Pune" },
      { label: "Phases", value: "Bastion, Phase 3 & Sanctum" },
      { label: "Configuration", value: "2, 3 & 4 BHK Homes" },
      { label: "MahaRERA", value: "P52100047468 / P52100051877" },
      { label: "Transit", value: "Sant Tukaram Metro Station" },
    ],
    amenityHighlights: [
      "53,000+ Sq.Ft. Dual Clubhouses & Half-Olympic Pool",
      "Private Cinema Lounge, Co-Working Pods & Sports Courts",
      "Zero-Step Podium Walkways & IGBC Green Engineering",
    ],
    investmentCase:
      "Mahindra Citadel's Bastion and Codename Sanctum phases offer direct Metro connectivity in PCMC, complementing Mahindra Rivenza's West Pune IT-corridor leadership in Mahalunge.",
    rentalYield: "4.2% – 4.8%",
    faqs: [
      {
        q: "What is the difference between Mahindra Citadel and Mahindra Rivenza?",
        a: "Mahindra Citadel (Bastion & Sanctum) is a 9.66-acre transit-oriented community in Pimpri (PCMC) near Sant Tukaram Metro, while Mahindra Rivenza is a 13.46-acre biophilic township in Mahalunge / Baner Annex (West Pune) 7 minutes from Hinjewadi Phase 1.",
      },
    ],
    image: "/images/official/swimming-pool-sunken-aqua-bar.webp",
  },
  {
    slug: "mahindra-ivylush-phase-2-codename-crown-kharadi",
    name: "Mahindra IvyLush Phase 2 & Codename Crown",
    shortName: "IvyLush Phase 2 & Crown",
    location: "Kharadi Annex / Wagholi, East Pune 412207",
    microMarket: "East Pune (Kharadi Annex)",
    status: "Under Construction",
    landArea: "5.4 Acres Biophilic East Pune Township",
    typologies: ["2 BHK", "3 BHK", "4 BHK Luxury"],
    unitsCount: "Towers A–E (Phase 1 & Phase 2 / Codename Crown)",
    deliveryYear: "March – August 2030 (MahaRERA)",
    reraNumber: "P52100055146 / P52100055147",
    greenRating: "IGBC Pre-Certified Platinum",
    h1: "Mahindra IvyLush Phase 2 & Codename Crown Kharadi Annex, Pune",
    metaTitle: "Mahindra IvyLush Phase 2 & Codename Crown Kharadi Pune",
    metaDescription:
      "Explore Mahindra IvyLush Phase 2 & Codename Crown in Kharadi Annex, East Pune. 2, 3 & 4 BHK biophilic homes near EON IT Park & WTC Pune.",
    heroTagline:
      "Kharadi Annex, East Pune · Phase 2 & Codename Crown · Near EON IT Park",
    distanceFromMahalunge: "24.5 km via Kharadi Bypass",
    transitHighlight:
      "Minutes from EON Free Zone, World Trade Center (WTC) Kharadi, Viman Nagar & Pune Airport",
    keySpecs: [
      { label: "Location", value: "Kharadi Annex, East Pune" },
      { label: "Phases", value: "Phase 2 & Codename Crown" },
      { label: "Configuration", value: "2, 3 & 4 BHK Residences" },
      { label: "MahaRERA", value: "P52100055146 / P52100055147" },
      { label: "IT Hub", value: "EON IT Park & WTC Pune" },
    ],
    amenityHighlights: [
      "22,000 Sq.Ft. Dual Clubhouses & Camping Machan",
      "Rooftop Infinity Views, Adventure Zone & Work Pods",
      "IGBC Platinum Pre-Certified Biophilic Master Plan",
    ],
    investmentCase:
      "Mahindra IvyLush Phase 2 & Codename Crown anchor East Pune's EON IT Park rental engine, balancing Mahindra Lifespaces' West Pune flagship at Mahindra Rivenza Mahalunge.",
    rentalYield: "4.4% – 5.0%",
    faqs: [
      {
        q: "How close is Mahindra IvyLush Phase 2 to EON IT Park Kharadi?",
        a: "Mahindra IvyLush Phase 2 & Codename Crown are located in Kharadi Annex, just minutes from EON Free Zone and World Trade Center (WTC) Pune.",
      },
    ],
    image: "/images/official/floodlit-futsal-football-turf.webp",
  },
];
