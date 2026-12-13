import eliteFunderImg from "../assets/images/elite_funder_capital_1795355125511.jpg";
import corporateHqImg from "../assets/images/corporate_hq_architecture_1795355124288.jpg";
import strategyRoomImg from "../assets/images/executive_strategy_room_1795355124159.jpg";
import globalNetworkImg from "../assets/images/global_network_horizon_1795355124395.jpg";
import eliteFashionOnyxImg from "../assets/images/elite_fashion_onyx_gold_1797121266261.jpg";
import eliteSmartOnlineOsImg from "../assets/images/elite_smart_online_os_1797122153674.jpg";
import visionSkylineImg from "../assets/images/vision_2030_skyline_horizon_1797122153613.jpg";
import tradingStudioImg from "../assets/images/trading_discipline_studio_1797122153544.jpg";
import ecosystemVaultImg from "../assets/images/elite_ecosystem_vault_1797122153814.jpg";

export const LOCAL_ASSETS = {
  eliteFunder: eliteFunderImg,
  corporateHq: corporateHqImg,
  strategyRoom: strategyRoomImg,
  globalNetwork: globalNetworkImg,
  visionSkyline: visionSkylineImg,
  tradingStudio: tradingStudioImg,
  ecosystemVault: ecosystemVaultImg,
  founderPortrait: "/assets/aistudio/IMG_7573_d82d520e.jpeg",
  eliteSoftDrinkVideo: "/assets/aistudio/Professional_video_ads_ee8b084a_81303644.mp4",
  eliteSoftDrinkHero: "/assets/aistudio/IMG_1615_de8dac6f.jpeg",
  eliteSoftDrinkEmerald: "/assets/aistudio/IMG_1613_63f88e2d.jpeg",
  eliteFashionHero: eliteFashionOnyxImg,
  eliteFashionVideo: "/assets/aistudio/_r07qxo__-_R_Download_ac89e3dc.mp4",
  eliteSmartOnlineHero: eliteSmartOnlineOsImg,
  eliteSmartOnlineVideo: "/assets/aistudio/_r07qxo__-_R_Download_2ac40614.mp4",
};

export interface SiteConfigData {
  companyName: string;
  tagline: string;
  heroEyebrow: string;
  heroTitle: string;
  heroSubtitle: string;
  missionHeadline: string;
  mission: string;
  visionHeadline: string;
  vision: string;
  globalCorridors: string;
  mdName: string;
  mdRole: string;
  mdImage: string;
  mdQuote: string;
  mdBannerQuote: string;
  totalRevenue: string;
  netWorth: string;
  multiplier: string;
  status: string;
  activeUnits: string;
  valuationTarget: string;
  contactEmail: string;
  shopUrl: string;
  linkedinUrl: string;
  twitterUrl: string;
  instagramUrl: string;
  series1Title: string;
  series1Subtitle: string;
  series1Start: number;
  series1Target: number;
  series1Status: string;
  series2Title: string;
  series2Subtitle: string;
  series2Start: number;
  series2Target: number;
  series2Status: string;
  series2Note: string;
}

export const DEFAULT_SITE_CONFIG: SiteConfigData = {
  companyName: "ELITE GROUP",
  tagline: "Building Excellence",
  heroEyebrow: "Future Project · ELITE TEAM 07 · Horizon 2030",
  heroTitle: "Building The Future",
  heroSubtitle:
    "An upcoming Future Project by GLOBAL ELITE 1M TEAM (ELITE GROUP). Currently in our foundation, trading education, and blueprint phase—engineering a long-term portfolio from $1K toward $1M by 2030.",
  missionHeadline: "Future Project Mission",
  mission:
    "A future project scaling from $1K to $1M through disciplined execution, transparent learning, and long-term venture building.",
  visionHeadline: "Future Project · Vision 2030",
  vision: "Building a borderless portfolio of upcoming consumer, financial, and digital enterprises by 2030.",
  globalCorridors: "Dhaka Foundation · Saudi Arabia Ops · Dubai · London · Singapore (Planned)",
  mdName: "MD JOY HOSSEN",
  mdRole: "Founder",
  mdImage: "/assets/aistudio/IMG_7573_d82d520e.jpeg",
  mdQuote: "Vision without execution is merely an ambition.",
  mdBannerQuote:
    "We are building a disciplined future project where financial education, patience, and transparent execution lay the foundation for enduring global ventures by 2030.",
  totalRevenue: "7,200",
  netWorth: "12,450",
  multiplier: "4.2",
  status: "Future Project",
  activeUnits: "5 Planned",
  valuationTarget: "1,000,000",
  contactEmail: "contact@elitegroup.global",
  shopUrl: "https://shop.globaleliteteam.site",
  linkedinUrl: "",
  twitterUrl: "",
  instagramUrl: "",
  series1Title: "$600 → $5K Live Challenge Series",
  series1Subtitle:
    "সহজ বাংলায় ট্রেডিং শিক্ষা এবং নিয়ম মেনে $600 থেকে $5,000 ক্যাপিটাল গ্রোথের লাইভ প্রজেক্ট।",
  series1Start: 600,
  series1Target: 5000,
  series1Status: "Active Foundation",
  series2Title: "$5K → $100K Capital Expansion",
  series2Subtitle:
    "প্রথম সিরিজ ($600 → $5K) সফলভাবে সম্পন্ন হওয়ার পর পরবর্তী ধাপে $5,000 থেকে $100,000 ক্যাপিটাল স্কেলিংয়ের ভবিষ্যৎ প্রজেক্ট।",
  series2Start: 5000,
  series2Target: 100000,
  series2Status: "Future Phase",
  series2Note:
    "Unlocks upon completing Series 01 ($5,000 target) with strict risk management and compounding discipline.",
};

export interface PortfolioItem {
  id: string;
  title: string;
  category: "Capital & Trading" | "Consumer Ventures" | "Digital & Commerce";
  stage: string;
  horizon: string;
  summary: string;
  deliverables: string[];
  image: string;
  link: string;
  ctaLabel: string;
  featured?: boolean;
}

export const DEFAULT_PORTFOLIO: PortfolioItem[] = [
  {
    id: "port-series-1",
    title: "Series 01 · $600 to $5K Foundation",
    category: "Capital & Trading",
    stage: "Active Foundation · Phase 01",
    horizon: "2025 – 2026",
    summary:
      "Foundational live trading and Bengali education challenge validating risk management, emotional discipline, and rule-based compounding before multi-venture expansion.",
    deliverables: [
      "Strict risk-per-trade rules and drawdown limits",
      "Bengali educational series on trading psychology",
      "Transparent progress milestone tracking toward $5,000",
    ],
    image: "/assets/aistudio/IMG_8920_ff6da8e6.png",
    link: "/dashboard",
    ctaLabel: "View Progress Dashboard",
    featured: true,
  },
  {
    id: "port-elite-fashion",
    title: "ELITE 1M FASHION · Apparel Concept",
    category: "Consumer Ventures",
    stage: "Future Project · Pre-Launch",
    horizon: "2026 – 2027",
    summary:
      "Upcoming executive apparel, streetwear, and curated footwear brand engineered for our Shopify storefront infrastructure with tailored silhouettes and gold-accented details.",
    deliverables: [
      "Capsule wardrobe & footwear curation standards",
      "Dedicated Shopify commerce subdomain integration",
      "Global direct-to-consumer launch roadmap",
    ],
    image: eliteFashionOnyxImg,
    link: "/elite-fashion",
    ctaLabel: "Open Fashion Page",
  },
  {
    id: "port-elite-soft-drink",
    title: "Elite Soft Drink · Formulation Blueprint",
    category: "Consumer Ventures",
    stage: "Future Project · R&D Planning",
    horizon: "2027 – 2028",
    summary:
      "Planned signature beverage venture built around clean flavor formulation, distinctive executive packaging, and staged regional distribution.",
    deliverables: [
      "Product formulation & sensory benchmark research",
      "Minimalist obsidian & gold can packaging system",
      "Pilot retail distribution plan across key corridors",
    ],
    image: "/assets/aistudio/IMG_1615_de8dac6f.jpeg",
    link: "/elite-soft-drink",
    ctaLabel: "Open Brand Experience",
  },
  {
    id: "port-elite-funder",
    title: "Elite Funder · Capital Architecture",
    category: "Capital & Trading",
    stage: "Future Project · Blueprint",
    horizon: "2027 – 2030",
    summary:
      "Future capital allocation and advisory framework designed to reinvest trading reserves into internal consumer brands and high-conviction ventures.",
    deliverables: [
      "Multi-stage capital allocation playbook ($1K → $1M)",
      "Governance and transparent milestone review cycles",
      "Internal venture incubation & treasury rules",
    ],
    image: eliteFunderImg,
    link: "/mission",
    ctaLabel: "Read Project Mission",
  },
  {
    id: "port-series-2",
    title: "Series 02 · $5K to $100K Expansion",
    category: "Capital & Trading",
    stage: "Future Project · Upcoming",
    horizon: "2026 – 2028",
    summary:
      "Next-phase compounding project that unlocks once Series 01 reaches its $5,000 foundation goal, scaling disciplined capital deployment toward six figures.",
    deliverables: [
      "Unlocked strictly upon Series 01 milestone completion",
      "Scaled position sizing with preserved risk caps",
      "Bridge capital for physical venture launches",
    ],
    image: "/assets/aistudio/IMG_9147_c7b2e618.png",
    link: "/dashboard",
    ctaLabel: "Track Readiness",
  },
  {
    id: "port-digital-ecosystem",
    title: "Digital HQ & Storefront Architecture",
    category: "Digital & Commerce",
    stage: "Foundation Live · Expanding",
    horizon: "2026 – 2030",
    summary:
      "Dual-domain web platform unifying our corporate future-project showcase, AI Strategist advisory, and dedicated Shopify storefront subdomain.",
    deliverables: [
      "Corporate portal at www.globaleliteteam.site",
      "Connected commerce store at shop.globaleliteteam.site",
      "Real-time Firestore content & milestone CMS",
    ],
    image: ecosystemVaultImg,
    link: "/timeline",
    ctaLabel: "Explore 2030 Roadmap",
  },
  {
    id: "port-elite-smart-online",
    title: "ELITE 1M SMART ONLINE সলিউশন · Smart OS",
    category: "Digital & Commerce",
    stage: "Future Project · Concept",
    horizon: "2026 – 2030",
    summary:
      "Upcoming smart digital productivity platform engineered to plan daily schedules, manage structured team tasks, and track milestone progress beat by beat.",
    deliverables: [
      "Interactive calendar planning & daily focus blocks",
      "Unified task engine for ELITE TEAM 07 operations",
      "Real-time goal analytics synced across web & mobile",
    ],
    image: eliteSmartOnlineOsImg,
    link: "/elite-smart-online",
    ctaLabel: "Open Solution Page",
  },
];

export const DEFAULT_BRANDS = [
  {
    id: "brand-1",
    name: "Elite Soft Drink",
    tagline: "Future Consumer Venture · R&D",
    image: "/assets/aistudio/IMG_1615_de8dac6f.jpeg",
    link: "/elite-soft-drink",
    desc: "Upcoming ultra-premium beverage concept planned for peak clarity, refined taste, and modern lifestyle positioning.",
    order: 1,
  },
  {
    id: "brand-2",
    name: "Elite Funder",
    tagline: "Future Capital & Advisory",
    image: eliteFunderImg,
    link: "/portfolio",
    desc: "Planned capital allocation framework, structured venture funding blueprint, and long-term wealth architecture toward 2030.",
    order: 2,
  },
  {
    id: "brand-3",
    name: "ELITE 1M FASHION",
    tagline: "Pre-Launch Apparel & Footwear",
    image: eliteFashionOnyxImg,
    link: "/elite-fashion",
    desc: "Upcoming streetwear, curated footwear, and tailored craftsmanship designed for our official storefront launch across global markets.",
    order: 3,
  },
  {
    id: "brand-4",
    name: "ELITE 1M SMART ONLINE সলিউশন",
    tagline: "Future Project · Smart Digital OS",
    image: eliteSmartOnlineOsImg,
    link: "/elite-smart-online",
    desc: "Upcoming smart online task, calendar, and progress analytics suite redefining structured execution toward 2030.",
    order: 4,
  },
];

export const DEFAULT_TEAM = [
  {
    id: "joy",
    name: "MD JOY HOSSEN",
    role: "Founder",
    bio: "Founder of GLOBAL ELITE 1M TEAM (ELITE GROUP), directing long-term vision, capital discipline, and ecosystem growth.",
    image: "/assets/aistudio/IMG_7573_d82d520e.jpeg",
    badges: [] as string[],
    initials: "JH",
    email: "",
    linkedin: "",
    twitter: "",
    order: 1,
  },
  {
    id: "asif",
    name: "ASIF HOSSAIN",
    role: "Operations Team",
    bio: "Operations Team member based in Saudi Arabia, contributing to active execution and operational coordination across GLOBAL ELITE 1M TEAM.",
    image: "",
    badges: ["Saudi Arabia"],
    initials: "AH",
    email: "",
    linkedin: "",
    twitter: "",
    order: 2,
  },
  {
    id: "tarif",
    name: "TARIF HOSSAIN",
    role: "Future Team Member",
    bio: "Future Team Member aligned with ELITE TEAM 07's long-term vision and upcoming operational expansion.",
    image: "",
    badges: [] as string[],
    initials: "TH",
    email: "",
    linkedin: "",
    twitter: "",
    order: 3,
  },
  {
    id: "anisur",
    name: "ANISUR RAHMAN",
    role: "Future Team Member",
    bio: "Future Team Member aligned with ELITE TEAM 07's long-term vision and upcoming growth roadmap.",
    image: "",
    badges: [] as string[],
    initials: "AR",
    email: "",
    linkedin: "",
    twitter: "",
    order: 4,
  },
  {
    id: "babu",
    name: "AHAMMED BABU",
    role: "Future Team Member",
    bio: "Future Team Member aligned with ELITE TEAM 07's long-term vision and collaborative momentum.",
    image: "",
    badges: [] as string[],
    initials: "AB",
    email: "",
    linkedin: "",
    twitter: "",
    order: 5,
  },
];

export function isFounderMember(member: any): boolean {
  if (!member) return false;
  if (member.id === "joy") return true;
  const role = String(member.role || "").trim().toLowerCase();
  return role === "founder" || role === "funder";
}

export function getMemberLocation(member: any): string {
  if (!member) return "";
  if (Array.isArray(member.badges) && member.badges.length > 0) {
    return String(member.badges[0] || "").trim();
  }
  return "";
}

export function getMemberInitials(member: any): string {
  if (member?.initials && String(member.initials).trim()) {
    return String(member.initials).trim().slice(0, 2).toUpperCase();
  }
  const parts = String(member?.name || "")
    .trim()
    .split(/\s+/)
    .filter((w) => w && w.toUpperCase() !== "MD");
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }
  if (parts.length === 1) {
    return parts[0].slice(0, 2).toUpperCase();
  }
  return "EG";
}

export function getDefaultMemberPortrait(member: any): string {
  if (!member) return "";
  if (isFounderMember(member)) return LOCAL_ASSETS.founderPortrait;
  return "";
}

export function normalizeTeamMembers(members: any[]): any[] {
  const normalized = (members || []).map((member) => {
    const founder = isFounderMember(member);
    const rawImage = typeof member?.image === "string" ? member.image.trim() : "";
    const rawName = String(member?.name || "").trim();
    const lowerName = rawName.toLowerCase();

    const isAsif = member?.id === "asif" || lowerName === "md asif hossain" || lowerName === "asif hossain";
    const isTarif = member?.id === "tarif" || lowerName === "md tarif hossain" || lowerName === "tarif hossain";
    const isAnisur = member?.id === "anisur" || lowerName === "anisur rahman";
    const isBabu =
      member?.id === "babu" ||
      lowerName === "babu" ||
      lowerName === "babu ahammed" ||
      lowerName === "ahammed babu";

    let displayName = rawName;
    if (founder && lowerName === "md joy hossen") {
      displayName = "MD JOY HOSSEN";
    } else if (isAsif && (lowerName === "md asif hossain" || lowerName === "asif hossain")) {
      displayName = "ASIF HOSSAIN";
    } else if (isTarif && (lowerName === "md tarif hossain" || lowerName === "tarif hossain")) {
      displayName = "TARIF HOSSAIN";
    } else if (isAnisur) {
      displayName = "ANISUR RAHMAN";
    } else if (isBabu && (lowerName === "babu" || lowerName === "babu ahammed" || lowerName === "ahammed babu")) {
      displayName = "AHAMMED BABU";
    }

    let role = String(member?.role || "").trim();
    if (founder) {
      role = "Founder";
    } else if (isAsif && (!role || role === "Team Member")) {
      role = "Operations Team";
    } else if (
      (isTarif || isAnisur || isBabu) &&
      (!role || role === "Team Member" || role === "ভবিষ্যত টিম মেম্বার")
    ) {
      role = "Future Team Member";
    } else if (role === "ভবিষ্যত টিম মেম্বার") {
      role = "Future Team Member";
    } else if (!role) {
      role = "Team Member";
    }

    let badges: string[] = Array.isArray(member?.badges)
      ? member.badges.filter(Boolean).map((b: string) => (b === "সৌদি আরব" ? "Saudi Arabia" : b))
      : [];
    if (isAsif && badges.length === 0) {
      badges = ["Saudi Arabia"];
    }

    let order = Number(member?.order ?? 99);
    if (founder) order = 1;
    else if (isAsif && order === 3) order = 2;
    else if (isTarif && order === 2) order = 3;
    else if (isAnisur) order = 4;
    else if (isBabu) order = 5;

    const defaultMeta = DEFAULT_TEAM.find((d) => d.id === member?.id);
    const rawBio = String(member?.bio || "");
    const hasLegacyBio =
      !rawBio ||
      rawBio.includes("Core member of ELITE TEAM 07") ||
      rawBio.includes("সৌদি আরব") ||
      rawBio.includes("ভবিষ্যত টিম মেম্বার");
    const bio = hasLegacyBio ? defaultMeta?.bio || rawBio : rawBio;

    const normalizedInitials =
      isBabu
        ? "AB"
        : getMemberInitials({ ...member, name: displayName });

    return {
      ...member,
      name: displayName || member?.name || "",
      role,
      badges,
      order,
      bio,
      // Only the Founder retains a portrait image; all non-founder photos are removed.
      image: founder ? rawImage || LOCAL_ASSETS.founderPortrait : "",
      initials: normalizedInitials,
    };
  });

  return normalized.sort((a, b) => (Number(a.order) || 99) - (Number(b.order) || 99));
}

export const DEFAULT_MILESTONES = [
  {
    id: "ms1",
    title: "Corporate Foundation",
    description: "Official governance structure and brand architecture established.",
    date: "Jan 2025",
    completed: true,
    order: 1,
  },
  {
    id: "ms2",
    title: "Initial $1K Revenue",
    description: "Validated unit economics and closed inaugural commercial revenue.",
    date: "Feb 2025",
    completed: true,
    order: 2,
  },
  {
    id: "ms3",
    title: "Executive Core Assembly",
    description: "Founding leadership appointed across strategy, operations, and technology.",
    date: "Mar 2025",
    completed: true,
    order: 3,
  },
  {
    id: "ms4",
    title: "$10K Foundation",
    description: "Stabilizing recurring capital inflows and multi-venture cashflow.",
    date: "Sep 2025",
    completed: false,
    order: 4,
  },
  {
    id: "ms5",
    title: "Global Expansion",
    description: "Establishing international commercial distribution and presence.",
    date: "2027",
    completed: false,
    order: 5,
  },
];

export const DEFAULT_GROWTH = [
  { id: "g1", month: "Jan", amount: 1200, order: 1 },
  { id: "g2", month: "Feb", amount: 2100, order: 2 },
  { id: "g3", month: "Mar", amount: 1800, order: 3 },
  { id: "g4", month: "Apr", amount: 3500, order: 4 },
  { id: "g5", month: "May", amount: 4200, order: 5 },
  { id: "g6", month: "Jun", amount: 5800, order: 6 },
  { id: "g7", month: "Jul", amount: 7200, order: 7 },
];

export const DEFAULT_TIMELINE = [
  {
    id: "ev1",
    year: "2025",
    title: "The Ignition",
    desc: "ELITE GROUP launched with a clear mandate: build financial sovereignty and enduring enterprise value.",
    icon: "Rocket",
    status: "completed",
    order: 1,
  },
  {
    id: "ev2",
    year: "2026",
    title: "Systems & Governance",
    desc: "Standardizing internal operations, scalable technology infrastructure, and capital discipline.",
    icon: "Shield",
    status: "current",
    order: 2,
  },
  {
    id: "ev3",
    year: "2027",
    title: "Multi-Venture Synergy",
    desc: "Scaling flagship consumer and financial divisions while expanding executive capabilities.",
    icon: "Milestone",
    status: "upcoming",
    order: 3,
  },
  {
    id: "ev4",
    year: "2028",
    title: "International Footprint",
    desc: "Opening strategic commercial corridors across Dhaka, Dubai, London, and Singapore.",
    icon: "Flag",
    status: "upcoming",
    order: 4,
  },
  {
    id: "ev5",
    year: "2030",
    title: "The $1M Milestone",
    desc: "Achieving seven-figure enterprise scale and sustained global market presence.",
    icon: "Crown",
    status: "upcoming",
    order: 5,
  },
];

export const SERIES_ONE_ASSETS = [
  {
    id: "series-1-challenge",
    label: "01. $600 → $5K Challenge",
    title: "নিয়ম মেনেই কি সম্ভব? $600 → $5K চ্যালেঞ্জ সিরিজ",
    subtitle: "Rule-based capital growth from $600 starting equity to a $5,000 target.",
    url: "/assets/aistudio/IMG_8920_ff6da8e6.png",
  },
  {
    id: "series-1-education",
    label: "02. Trading Education",
    title: "সহজ বাংলায় ট্রেডিং শিক্ষা — লাইভ চ্যালেঞ্জ: $600 → $5K",
    subtitle: "Risk Management · Trading Psychology · Professional Mindset",
    url: "/assets/aistudio/IMG_9147_c7b2e618.png",
  },
];

export const DEFAULT_GALLERY = [
  {
    id: "gal-founder-joy",
    url: "/assets/aistudio/IMG_7573_d82d520e.jpeg",
    title: "MD JOY HOSSEN — Founder of GLOBAL ELITE 1M TEAM",
    category: "Leadership",
    uploadedAt: "2026-11-24T18:00:00.000Z",
  },
  {
    id: "gal-s1-1",
    url: "/assets/aistudio/IMG_8920_ff6da8e6.png",
    title: "Series 01 — $600 → $5K চ্যালেঞ্জ সিরিজ",
    category: "Series 01",
    uploadedAt: "2026-11-22T15:00:00.000Z",
  },
  {
    id: "gal-s1-2",
    url: "/assets/aistudio/IMG_9147_c7b2e618.png",
    title: "Series 01 — সহজ বাংলায় ট্রেডিং শিক্ষা ($600 → $5K)",
    category: "Series 01",
    uploadedAt: "2026-11-22T15:01:00.000Z",
  },
  {
    id: "gal1",
    url: ecosystemVaultImg,
    title: "ELITE GROUP — Sovereign Architectural Vault",
    category: "Headquarters",
    uploadedAt: "2026-12-12T10:12:00.000Z",
  },
  {
    id: "gal-trading-studio",
    url: tradingStudioImg,
    title: "Capital Discipline — Trading Command Studio",
    category: "Series 01",
    uploadedAt: "2026-12-12T10:15:00.000Z",
  },
  {
    id: "gal-vision-horizon",
    url: visionSkylineImg,
    title: "Vision 2030 — Borderless Commercial Corridors",
    category: "Vision 2030",
    uploadedAt: "2026-12-12T10:18:00.000Z",
  },
  {
    id: "gal-smart-online-os",
    url: eliteSmartOnlineOsImg,
    title: "ELITE 1M SMART ONLINE সলিউশন — Workspace UI",
    category: "Ventures",
    uploadedAt: "2026-12-12T10:20:00.000Z",
  },
  {
    id: "gal2",
    url: strategyRoomImg,
    title: "Executive Strategy Summit",
    category: "Leadership",
    uploadedAt: "2026-02-10T10:00:00.000Z",
  },
  {
    id: "gal6",
    url: "/assets/aistudio/IMG_1615_de8dac6f.jpeg",
    title: "Elite Soft Drink — Silver Reserve Pour Edition",
    category: "Ventures",
    uploadedAt: "2026-12-12T10:00:00.000Z",
  },
  {
    id: "gal-soft-drink-emerald",
    url: "/assets/aistudio/IMG_1613_63f88e2d.jpeg",
    title: "Elite Soft Drink — Emerald Lime Reserve Can",
    category: "Ventures",
    uploadedAt: "2026-12-12T10:05:00.000Z",
  },
  {
    id: "gal7",
    url: eliteFunderImg,
    title: "Elite Funder — Capital & Advisory Boardroom",
    category: "Ventures",
    uploadedAt: "2026-03-10T10:00:00.000Z",
  },
  {
    id: "gal8",
    url: eliteFashionOnyxImg,
    title: "ELITE 1M FASHION — Onyx Gold Reserve",
    category: "Ventures",
    uploadedAt: "2026-12-12T10:10:00.000Z",
  },
];
