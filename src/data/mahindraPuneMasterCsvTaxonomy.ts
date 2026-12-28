/**
 * Google-Compliant Master Keyword Taxonomy (Derived from 30,000-row Pune & Rivenza CSV)
 * Policy Compliance:
 * - Zero visible keyword stuffing: used for canonical URL routing, entity disambiguation & editorial coverage.
 * - Geographic integrity: Physical site is Baner Annex / Mahalunge; surrounding micro-markets are catchment/comparison targets.
 * - Anti-cannibalization: Each project & cluster maps to one canonical destination URL.
 */

export interface CsvProjectTaxonomy {
  name: string;
  canonicalUrl: string;
  primaryLocation: string;
  status: string;
  keywordCount: number;
  sampleQueries: string[];
}

export interface CsvMicroMarketTaxonomy {
  name: string;
  keywordCount: number;
  sampleQueries: string[];
}

export const mahindraPuneMasterCsvTaxonomy = {
  sourceFile: "mahindra_pune_rivenza_seo_keyword_master.csv",
  totalKeywordsAnalyzed: 30000,
  compliancePolicy: {
    physicalProjectLocation: "Baner Annex, Mahalunge, Pune 412115",
    mahareraPhase1: "PR1261012602102",
    mahareraPhase2: "PM1261012602103",
    antiSpamStandards: [
      "Google Helpful Content System (people-first verified project facts)",
      "Google Spam Policies (no doorway duplication, no hidden text, no keyword stuffing)",
      "Accurate geographic framing (catchment & comparison markets clearly distinguished from physical site)",
      "Single canonical URL per project & search intent to prevent cannibalization",
    ],
  },
  focusGroupDistribution: {
  "Rivenza priority": 28045,
  "Mahindra Pune portfolio": 605,
  "Developer + micro-market": 1110,
  "Locality + Mahindra": 240
},
  searchIntentDistribution: {
  "Transactional": 9238,
  "Commercial": 7653,
  "Informational": 11828,
  "Navigational": 1281
},
  clusterDistribution: {
  "Rivenza + micro-market + intent": 1020,
  "Rivenza branded long-tail": 234,
  "Project + primary location + intent": 407,
  "Project branded long-tail": 198,
  "Developer + micro-market + intent": 1110,
  "Locality-led Mahindra search": 240,
  "Long-tail modifier expansion": 26791
},
  projects: [
  {
    "name": "Mahindra Rivenza",
    "canonicalUrl": "/mahindra-rivenza/",
    "primaryLocation": "Baner Annex / Mahalunge",
    "status": "Active Launch (Phase 1 & 2)",
    "keywordCount": 28045,
    "sampleQueries": [
      "Mahindra Rivenza Baner Annex 2 BHK flats",
      "Mahindra Rivenza Baner Annex 3 BHK flats",
      "Mahindra Rivenza Baner Annex 3.5 BHK residences",
      "Mahindra Rivenza Baner Annex 4 BHK apartments",
      "Mahindra Rivenza Baner Annex apartments for sale",
      "Mahindra Rivenza Baner Annex new launch homes"
    ]
  },
  {
    "name": "Mahindra Citadel",
    "canonicalUrl": "/brand/projects/mahindra-citadel-pimpri-metro/",
    "primaryLocation": "Vallabh Nagar, Pimpri",
    "status": "Active Residential",
    "keywordCount": 55,
    "sampleQueries": [
      "Mahindra Citadel Pimpri flats for sale",
      "Mahindra Citadel Pimpri apartments for sale",
      "Mahindra Citadel Pimpri 1 BHK flats",
      "Mahindra Citadel Pimpri 2 BHK flats",
      "Mahindra Citadel Pimpri 3 BHK flats",
      "Mahindra Citadel Pimpri 4 BHK flats"
    ]
  },
  {
    "name": "Mahindra Antheia",
    "canonicalUrl": "/brand/projects/mahindra-antheia-pimpri/",
    "primaryLocation": "Pimpri",
    "status": "Delivered / Resale Reference",
    "keywordCount": 55,
    "sampleQueries": [
      "Mahindra Antheia Pimpri flats for sale",
      "Mahindra Antheia Pimpri apartments for sale",
      "Mahindra Antheia Pimpri 1 BHK flats",
      "Mahindra Antheia Pimpri 2 BHK flats",
      "Mahindra Antheia Pimpri 3 BHK flats",
      "Mahindra Antheia Pimpri 4 BHK flats"
    ]
  },
  {
    "name": "Mahindra Centralis",
    "canonicalUrl": "/brand/projects/mahindra-centralis-pimpri/",
    "primaryLocation": "Pimpri",
    "status": "Delivered / Resale Reference",
    "keywordCount": 55,
    "sampleQueries": [
      "Mahindra Centralis Pimpri flats for sale",
      "Mahindra Centralis Pimpri apartments for sale",
      "Mahindra Centralis Pimpri 1 BHK flats",
      "Mahindra Centralis Pimpri 2 BHK flats",
      "Mahindra Centralis Pimpri 3 BHK flats",
      "Mahindra Centralis Pimpri 4 BHK flats"
    ]
  },
  {
    "name": "Mahindra Royale",
    "canonicalUrl": "/brand/projects/mahindra-royale-pimpri-pune/",
    "primaryLocation": "Pimpri",
    "status": "Delivered / Legacy Reference",
    "keywordCount": 55,
    "sampleQueries": [
      "Mahindra Royale Pimpri flats for sale",
      "Mahindra Royale Pimpri apartments for sale",
      "Mahindra Royale Pimpri 1 BHK flats",
      "Mahindra Royale Pimpri 2 BHK flats",
      "Mahindra Royale Pimpri 3 BHK flats",
      "Mahindra Royale Pimpri 4 BHK flats"
    ]
  },
  {
    "name": "Mahindra Nestalgia",
    "canonicalUrl": "/brand/projects/mahindra-nestalgia-pimpri/",
    "primaryLocation": "Pimpri",
    "status": "Residential Development",
    "keywordCount": 55,
    "sampleQueries": [
      "Mahindra Nestalgia Pimpri flats for sale",
      "Mahindra Nestalgia Pimpri apartments for sale",
      "Mahindra Nestalgia Pimpri 1 BHK flats",
      "Mahindra Nestalgia Pimpri 2 BHK flats",
      "Mahindra Nestalgia Pimpri 3 BHK flats",
      "Mahindra Nestalgia Pimpri 4 BHK flats"
    ]
  },
  {
    "name": "Mahindra IvyLush",
    "canonicalUrl": "/brand/projects/mahindra-ivylush-kharadi-annex/",
    "primaryLocation": "Kharadi Annex",
    "status": "Active Residential",
    "keywordCount": 55,
    "sampleQueries": [
      "Mahindra IvyLush Kharadi Annex flats for sale",
      "Mahindra IvyLush Kharadi Annex apartments for sale",
      "Mahindra IvyLush Kharadi Annex 1 BHK flats",
      "Mahindra IvyLush Kharadi Annex 2 BHK flats",
      "Mahindra IvyLush Kharadi Annex 3 BHK flats",
      "Mahindra IvyLush Kharadi Annex 4 BHK flats"
    ]
  },
  {
    "name": "Mahindra L'Artista",
    "canonicalUrl": "/brand/projects/mahindra-lartista-sopan-baug/",
    "primaryLocation": "Sopan Baug",
    "status": "Delivered / Legacy Reference",
    "keywordCount": 55,
    "sampleQueries": [
      "Mahindra L'Artista Sopan Baug flats for sale",
      "Mahindra L'Artista Sopan Baug apartments for sale",
      "Mahindra L'Artista Sopan Baug 1 BHK flats",
      "Mahindra L'Artista Sopan Baug 2 BHK flats",
      "Mahindra L'Artista Sopan Baug 3 BHK flats",
      "Mahindra L'Artista Sopan Baug 4 BHK flats"
    ]
  },
  {
    "name": "Mahindra Retreat",
    "canonicalUrl": "/brand/projects/mahindra-retreat-salisbury-park-pune/",
    "primaryLocation": "Salisbury Park",
    "status": "Delivered / Legacy Reference",
    "keywordCount": 55,
    "sampleQueries": [
      "Mahindra Retreat Salisbury Park flats for sale",
      "Mahindra Retreat Salisbury Park apartments for sale",
      "Mahindra Retreat Salisbury Park 1 BHK flats",
      "Mahindra Retreat Salisbury Park 2 BHK flats",
      "Mahindra Retreat Salisbury Park 3 BHK flats",
      "Mahindra Retreat Salisbury Park 4 BHK flats"
    ]
  },
  {
    "name": "Mahindra Le Mirage",
    "canonicalUrl": "/brand/projects/mahindra-le-mirage-boat-club-road-pune/",
    "primaryLocation": "Boat Club Road",
    "status": "Delivered / Legacy Reference",
    "keywordCount": 55,
    "sampleQueries": [
      "Mahindra Le Mirage Boat Club Road flats for sale",
      "Mahindra Le Mirage Boat Club Road apartments for sale",
      "Mahindra Le Mirage Boat Club Road 1 BHK flats",
      "Mahindra Le Mirage Boat Club Road 2 BHK flats",
      "Mahindra Le Mirage Boat Club Road 3 BHK flats",
      "Mahindra Le Mirage Boat Club Road 4 BHK flats"
    ]
  },
  {
    "name": "Mahindra The Woods",
    "canonicalUrl": "/brand/projects/mahindra-woods-pimpri/",
    "primaryLocation": "Wakad / Pimpri Belt",
    "status": "Delivered / Legacy Reference",
    "keywordCount": 55,
    "sampleQueries": [
      "Mahindra The Woods Wakad flats for sale",
      "Mahindra The Woods Wakad apartments for sale",
      "Mahindra The Woods Wakad 1 BHK flats",
      "Mahindra The Woods Wakad 2 BHK flats",
      "Mahindra The Woods Wakad 3 BHK flats",
      "Mahindra The Woods Wakad 4 BHK flats"
    ]
  },
  {
    "name": "Mahindra Happiness",
    "canonicalUrl": "/brand/projects/mahindra-happinest-tathawade/",
    "primaryLocation": "Tathawade",
    "status": "Active / Value Housing (Happinest Tathawade)",
    "keywordCount": 55,
    "sampleQueries": [
      "Mahindra Happiness Tathawade flats for sale",
      "Mahindra Happiness Tathawade apartments for sale",
      "Mahindra Happiness Tathawade 1 BHK flats",
      "Mahindra Happiness Tathawade 2 BHK flats",
      "Mahindra Happiness Tathawade 3 BHK flats",
      "Mahindra Happiness Tathawade 4 BHK flats"
    ]
  },
  {
    "name": "Mahindra Pune portfolio",
    "canonicalUrl": "/brand/projects/",
    "primaryLocation": "Multiple Pune locations",
    "status": "Portfolio Reference",
    "keywordCount": 1350,
    "sampleQueries": [
      "Mahindra Lifespaces Pune Pimpri flats for sale",
      "Mahindra Lifespaces Pune Pimpri apartments for sale",
      "Mahindra Lifespaces Pune Pimpri 1 BHK flats",
      "Mahindra Lifespaces Pune Pimpri 2 BHK flats",
      "Mahindra Lifespaces Pune Pimpri 3 BHK flats",
      "Mahindra Lifespaces Pune Pimpri 4 BHK flats"
    ]
  }
] as CsvProjectTaxonomy[],
  microMarkets: [
  {
    "name": "Baner Annex / Mahalunge",
    "keywordCount": 2545,
    "sampleQueries": [
      "Mahindra Rivenza Pune 2026",
      "Mahindra Rivenza Pune latest price",
      "Mahindra Rivenza Pune price and floor plan",
      "Mahindra Rivenza Pune location map"
    ]
  },
  {
    "name": "Wakad",
    "keywordCount": 1375,
    "sampleQueries": [
      "Mahindra Rivenza Wakad 2 BHK flats",
      "Mahindra Rivenza Wakad 3 BHK flats",
      "Mahindra Rivenza Wakad 3.5 BHK residences",
      "Mahindra Rivenza Wakad 4 BHK apartments"
    ]
  },
  {
    "name": "Tathawade",
    "keywordCount": 1375,
    "sampleQueries": [
      "Mahindra Rivenza Tathawade 2 BHK flats",
      "Mahindra Rivenza Tathawade 3 BHK flats",
      "Mahindra Rivenza Tathawade 3.5 BHK residences",
      "Mahindra Rivenza Tathawade 4 BHK apartments"
    ]
  },
  {
    "name": "Baner Annex",
    "keywordCount": 1320,
    "sampleQueries": [
      "Mahindra Rivenza Baner Annex 2 BHK flats",
      "Mahindra Rivenza Baner Annex 3 BHK flats",
      "Mahindra Rivenza Baner Annex 3.5 BHK residences",
      "Mahindra Rivenza Baner Annex 4 BHK apartments"
    ]
  },
  {
    "name": "Mahalunge",
    "keywordCount": 1320,
    "sampleQueries": [
      "Mahindra Rivenza Mahalunge 2 BHK flats",
      "Mahindra Rivenza Mahalunge 3 BHK flats",
      "Mahindra Rivenza Mahalunge 3.5 BHK residences",
      "Mahindra Rivenza Mahalunge 4 BHK apartments"
    ]
  },
  {
    "name": "Hinjawadi",
    "keywordCount": 1320,
    "sampleQueries": [
      "Mahindra Rivenza Hinjawadi 2 BHK flats",
      "Mahindra Rivenza Hinjawadi 3 BHK flats",
      "Mahindra Rivenza Hinjawadi 3.5 BHK residences",
      "Mahindra Rivenza Hinjawadi 4 BHK apartments"
    ]
  },
  {
    "name": "Baner",
    "keywordCount": 1320,
    "sampleQueries": [
      "Mahindra Rivenza Baner 2 BHK flats",
      "Mahindra Rivenza Baner 3 BHK flats",
      "Mahindra Rivenza Baner 3.5 BHK residences",
      "Mahindra Rivenza Baner 4 BHK apartments"
    ]
  },
  {
    "name": "Balewadi",
    "keywordCount": 1320,
    "sampleQueries": [
      "Mahindra Rivenza Balewadi 2 BHK flats",
      "Mahindra Rivenza Balewadi 3 BHK flats",
      "Mahindra Rivenza Balewadi 3.5 BHK residences",
      "Mahindra Rivenza Balewadi 4 BHK apartments"
    ]
  },
  {
    "name": "Sus",
    "keywordCount": 1320,
    "sampleQueries": [
      "Mahindra Rivenza Sus 2 BHK flats",
      "Mahindra Rivenza Sus 3 BHK flats",
      "Mahindra Rivenza Sus 3.5 BHK residences",
      "Mahindra Rivenza Sus 4 BHK apartments"
    ]
  },
  {
    "name": "Pashan",
    "keywordCount": 1320,
    "sampleQueries": [
      "Mahindra Rivenza Pashan 2 BHK flats",
      "Mahindra Rivenza Pashan 3 BHK flats",
      "Mahindra Rivenza Pashan 3.5 BHK residences",
      "Mahindra Rivenza Pashan 4 BHK apartments"
    ]
  },
  {
    "name": "Bavdhan",
    "keywordCount": 1320,
    "sampleQueries": [
      "Mahindra Rivenza Bavdhan 2 BHK flats",
      "Mahindra Rivenza Bavdhan 3 BHK flats",
      "Mahindra Rivenza Bavdhan 3.5 BHK residences",
      "Mahindra Rivenza Bavdhan 4 BHK apartments"
    ]
  },
  {
    "name": "Aundh",
    "keywordCount": 1320,
    "sampleQueries": [
      "Mahindra Rivenza Aundh 2 BHK flats",
      "Mahindra Rivenza Aundh 3 BHK flats",
      "Mahindra Rivenza Aundh 3.5 BHK residences",
      "Mahindra Rivenza Aundh 4 BHK apartments"
    ]
  },
  {
    "name": "Pune West",
    "keywordCount": 1320,
    "sampleQueries": [
      "Mahindra Rivenza Pune West 2 BHK flats",
      "Mahindra Rivenza Pune West 3 BHK flats",
      "Mahindra Rivenza Pune West 3.5 BHK residences",
      "Mahindra Rivenza Pune West 4 BHK apartments"
    ]
  },
  {
    "name": "Nande",
    "keywordCount": 1275,
    "sampleQueries": [
      "Mahindra Rivenza Nande 2 BHK flats",
      "Mahindra Rivenza Nande 3 BHK flats",
      "Mahindra Rivenza Nande 3.5 BHK residences",
      "Mahindra Rivenza Nande 4 BHK apartments"
    ]
  },
  {
    "name": "Maan",
    "keywordCount": 1275,
    "sampleQueries": [
      "Mahindra Rivenza Maan 2 BHK flats",
      "Mahindra Rivenza Maan 3 BHK flats",
      "Mahindra Rivenza Maan 3.5 BHK residences",
      "Mahindra Rivenza Maan 4 BHK apartments"
    ]
  },
  {
    "name": "Hinjawadi Phase 1",
    "keywordCount": 1275,
    "sampleQueries": [
      "Mahindra Rivenza Hinjawadi Phase 1 2 BHK flats",
      "Mahindra Rivenza Hinjawadi Phase 1 3 BHK flats",
      "Mahindra Rivenza Hinjawadi Phase 1 3.5 BHK residences",
      "Mahindra Rivenza Hinjawadi Phase 1 4 BHK apartments"
    ]
  },
  {
    "name": "Hinjawadi Phase 2",
    "keywordCount": 1275,
    "sampleQueries": [
      "Mahindra Rivenza Hinjawadi Phase 2 2 BHK flats",
      "Mahindra Rivenza Hinjawadi Phase 2 3 BHK flats",
      "Mahindra Rivenza Hinjawadi Phase 2 3.5 BHK residences",
      "Mahindra Rivenza Hinjawadi Phase 2 4 BHK apartments"
    ]
  },
  {
    "name": "Hinjawadi Phase 3",
    "keywordCount": 1275,
    "sampleQueries": [
      "Mahindra Rivenza Hinjawadi Phase 3 2 BHK flats",
      "Mahindra Rivenza Hinjawadi Phase 3 3 BHK flats",
      "Mahindra Rivenza Hinjawadi Phase 3 3.5 BHK residences",
      "Mahindra Rivenza Hinjawadi Phase 3 4 BHK apartments"
    ]
  },
  {
    "name": "West Pune",
    "keywordCount": 1275,
    "sampleQueries": [
      "Mahindra Rivenza West Pune 2 BHK flats",
      "Mahindra Rivenza West Pune 3 BHK flats",
      "Mahindra Rivenza West Pune 3.5 BHK residences",
      "Mahindra Rivenza West Pune 4 BHK apartments"
    ]
  },
  {
    "name": "Bhumkar Chowk",
    "keywordCount": 1275,
    "sampleQueries": [
      "Mahindra Rivenza Bhumkar Chowk 2 BHK flats",
      "Mahindra Rivenza Bhumkar Chowk 3 BHK flats",
      "Mahindra Rivenza Bhumkar Chowk 3.5 BHK residences",
      "Mahindra Rivenza Bhumkar Chowk 4 BHK apartments"
    ]
  },
  {
    "name": "Baner-Hinjawadi Road",
    "keywordCount": 1275,
    "sampleQueries": [
      "Mahindra Rivenza Baner-Hinjawadi Road 2 BHK flats",
      "Mahindra Rivenza Baner-Hinjawadi Road 3 BHK flats",
      "Mahindra Rivenza Baner-Hinjawadi Road 3.5 BHK residences",
      "Mahindra Rivenza Baner-Hinjawadi Road 4 BHK apartments"
    ]
  },
  {
    "name": "Pimpri",
    "keywordCount": 320,
    "sampleQueries": [
      "Mahindra Citadel Pimpri flats for sale",
      "Mahindra Citadel Pimpri apartments for sale",
      "Mahindra Citadel Pimpri 1 BHK flats",
      "Mahindra Citadel Pimpri 2 BHK flats"
    ]
  },
  {
    "name": "Kharadi Annex",
    "keywordCount": 100,
    "sampleQueries": [
      "Mahindra IvyLush Kharadi Annex flats for sale",
      "Mahindra IvyLush Kharadi Annex apartments for sale",
      "Mahindra IvyLush Kharadi Annex 1 BHK flats",
      "Mahindra IvyLush Kharadi Annex 2 BHK flats"
    ]
  },
  {
    "name": "Sopan Baug",
    "keywordCount": 100,
    "sampleQueries": [
      "Mahindra L'Artista Sopan Baug flats for sale",
      "Mahindra L'Artista Sopan Baug apartments for sale",
      "Mahindra L'Artista Sopan Baug 1 BHK flats",
      "Mahindra L'Artista Sopan Baug 2 BHK flats"
    ]
  },
  {
    "name": "Salisbury Park",
    "keywordCount": 100,
    "sampleQueries": [
      "Mahindra Retreat Salisbury Park flats for sale",
      "Mahindra Retreat Salisbury Park apartments for sale",
      "Mahindra Retreat Salisbury Park 1 BHK flats",
      "Mahindra Retreat Salisbury Park 2 BHK flats"
    ]
  },
  {
    "name": "Boat Club Road",
    "keywordCount": 100,
    "sampleQueries": [
      "Mahindra Le Mirage Boat Club Road flats for sale",
      "Mahindra Le Mirage Boat Club Road apartments for sale",
      "Mahindra Le Mirage Boat Club Road 1 BHK flats",
      "Mahindra Le Mirage Boat Club Road 2 BHK flats"
    ]
  },
  {
    "name": "Chinchwad",
    "keywordCount": 45,
    "sampleQueries": [
      "Mahindra Lifespaces Pune Chinchwad flats for sale",
      "Mahindra Lifespaces Pune Chinchwad apartments for sale",
      "Mahindra Lifespaces Pune Chinchwad 1 BHK flats",
      "Mahindra Lifespaces Pune Chinchwad 2 BHK flats"
    ]
  },
  {
    "name": "PCMC",
    "keywordCount": 45,
    "sampleQueries": [
      "Mahindra Lifespaces Pune PCMC flats for sale",
      "Mahindra Lifespaces Pune PCMC apartments for sale",
      "Mahindra Lifespaces Pune PCMC 1 BHK flats",
      "Mahindra Lifespaces Pune PCMC 2 BHK flats"
    ]
  },
  {
    "name": "Kharadi",
    "keywordCount": 45,
    "sampleQueries": [
      "Mahindra Lifespaces Pune Kharadi flats for sale",
      "Mahindra Lifespaces Pune Kharadi apartments for sale",
      "Mahindra Lifespaces Pune Kharadi 1 BHK flats",
      "Mahindra Lifespaces Pune Kharadi 2 BHK flats"
    ]
  },
  {
    "name": "Pune East",
    "keywordCount": 45,
    "sampleQueries": [
      "Mahindra Lifespaces Pune Pune East flats for sale",
      "Mahindra Lifespaces Pune Pune East apartments for sale",
      "Mahindra Lifespaces Pune Pune East 1 BHK flats",
      "Mahindra Lifespaces Pune Pune East 2 BHK flats"
    ]
  },
  {
    "name": "Central Pune",
    "keywordCount": 45,
    "sampleQueries": [
      "Mahindra Lifespaces Pune Central Pune flats for sale",
      "Mahindra Lifespaces Pune Central Pune apartments for sale",
      "Mahindra Lifespaces Pune Central Pune 1 BHK flats",
      "Mahindra Lifespaces Pune Central Pune 2 BHK flats"
    ]
  },
  {
    "name": "South Pune",
    "keywordCount": 45,
    "sampleQueries": [
      "Mahindra Lifespaces Pune South Pune flats for sale",
      "Mahindra Lifespaces Pune South Pune apartments for sale",
      "Mahindra Lifespaces Pune South Pune 1 BHK flats",
      "Mahindra Lifespaces Pune South Pune 2 BHK flats"
    ]
  },
  {
    "name": "North Pune",
    "keywordCount": 45,
    "sampleQueries": [
      "Mahindra Lifespaces Pune North Pune flats for sale",
      "Mahindra Lifespaces Pune North Pune apartments for sale",
      "Mahindra Lifespaces Pune North Pune 1 BHK flats",
      "Mahindra Lifespaces Pune North Pune 2 BHK flats"
    ]
  },
  {
    "name": "Punawale",
    "keywordCount": 45,
    "sampleQueries": [
      "Mahindra Lifespaces Pune Punawale flats for sale",
      "Mahindra Lifespaces Pune Punawale apartments for sale",
      "Mahindra Lifespaces Pune Punawale 1 BHK flats",
      "Mahindra Lifespaces Pune Punawale 2 BHK flats"
    ]
  },
  {
    "name": "Ravet",
    "keywordCount": 45,
    "sampleQueries": [
      "Mahindra Lifespaces Pune Ravet flats for sale",
      "Mahindra Lifespaces Pune Ravet apartments for sale",
      "Mahindra Lifespaces Pune Ravet 1 BHK flats",
      "Mahindra Lifespaces Pune Ravet 2 BHK flats"
    ]
  },
  {
    "name": "Pimple Saudagar",
    "keywordCount": 45,
    "sampleQueries": [
      "Mahindra Lifespaces Pune Pimple Saudagar flats for sale",
      "Mahindra Lifespaces Pune Pimple Saudagar apartments for sale",
      "Mahindra Lifespaces Pune Pimple Saudagar 1 BHK flats",
      "Mahindra Lifespaces Pune Pimple Saudagar 2 BHK flats"
    ]
  },
  {
    "name": "Kothrud",
    "keywordCount": 45,
    "sampleQueries": [
      "Mahindra Lifespaces Pune Kothrud flats for sale",
      "Mahindra Lifespaces Pune Kothrud apartments for sale",
      "Mahindra Lifespaces Pune Kothrud 1 BHK flats",
      "Mahindra Lifespaces Pune Kothrud 2 BHK flats"
    ]
  },
  {
    "name": "Hadapsar",
    "keywordCount": 45,
    "sampleQueries": [
      "Mahindra Lifespaces Pune Hadapsar flats for sale",
      "Mahindra Lifespaces Pune Hadapsar apartments for sale",
      "Mahindra Lifespaces Pune Hadapsar 1 BHK flats",
      "Mahindra Lifespaces Pune Hadapsar 2 BHK flats"
    ]
  },
  {
    "name": "Viman Nagar",
    "keywordCount": 45,
    "sampleQueries": [
      "Mahindra Lifespaces Pune Viman Nagar flats for sale",
      "Mahindra Lifespaces Pune Viman Nagar apartments for sale",
      "Mahindra Lifespaces Pune Viman Nagar 1 BHK flats",
      "Mahindra Lifespaces Pune Viman Nagar 2 BHK flats"
    ]
  }
] as CsvMicroMarketTaxonomy[],
};
