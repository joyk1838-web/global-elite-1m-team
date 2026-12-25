import brandHeritageImg from "../assets/images/brand_heritage_atelier_1798195711812.jpg";
import brandDesignStudioImg from "../assets/images/brand_design_studio_1798195713262.jpg";
import eliteVenturesImg from "../assets/images/elite_ventures_flagship_1798195714436.jpg";
import brandHorizon2033Img from "../assets/images/brand_horizon_2033_1798195712004.jpg";
import corporateHqImg from "../assets/images/corporate_hq_architecture_1795355124288.jpg";
import strategyRoomImg from "../assets/images/executive_strategy_room_1795355124159.jpg";
import globalNetworkImg from "../assets/images/global_network_horizon_1795355124395.jpg";
import eliteFashionOnyxImg from "../assets/images/elite_fashion_onyx_gold_1797121266261.jpg";
import eliteSmartOnlineOsImg from "../assets/images/elite_smart_online_os_1797122153674.jpg";
import ecosystemVaultImg from "../assets/images/elite_ecosystem_vault_1797122153814.jpg";

export const LOCAL_ASSETS = {
  brandHeritage: brandHeritageImg,
  brandDesignStudio: brandDesignStudioImg,
  eliteVentures: eliteVenturesImg,
  brandHorizon2033: brandHorizon2033Img,
  corporateHq: corporateHqImg,
  strategyRoom: strategyRoomImg,
  globalNetwork: globalNetworkImg,
  ecosystemVault: ecosystemVaultImg,
  // Legacy key alias kept safely mapped to the new flagship image so stale imports never fail
  eliteFunder: eliteVenturesImg,
  visionSkyline: brandHorizon2033Img,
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
  // Optional legacy keys retained as optional strings for backward compatibility with Admin/Firestore schema
  series1Title?: string;
  series1Subtitle?: string;
  series1Start?: number;
  series1Target?: number;
  series1Status?: string;
  series2Title?: string;
  series2Subtitle?: string;
  series2Start?: number;
  series2Target?: number;
  series2Status?: string;
  series2Note?: string;
}

export const DEFAULT_SITE_CONFIG: SiteConfigData = {
  companyName: "ELITE GROUP",
  tagline: "Global Brand House · Est. 2020",
  heroEyebrow: "Est. 2020 · Global Brand House · Full Launch 2033",
  heroTitle: "Crafting An Icon",
  heroSubtitle:
    "Begun in 2020 with a long-term promise to build a lasting global brand. Today we are shaping flagship consumer, apparel, beverage, and digital divisions ahead of full global operations launch in 2033.",
  missionHeadline: "Our Brand Mission",
  mission:
    "To craft enduring, high-trust consumer and digital brands defined by timeless design, honest quality, and disciplined execution—building steadily from our 2020 origin to full global operations in 2033.",
  visionHeadline: "Vision 2033 · Global Brand House",
  vision:
    "By 2033, operating as an iconic multi-division brand house recognized across Asia, the Middle East, and Europe—uniting ELITE 1M FASHION, Elite Soft Drink, ELITE 1M SMART ONLINE সলিউশন, and ELITE VENTURES under one timeless standard.",
  globalCorridors: "Dhaka Origin (2020) · Malaysia · Saudi Arabia · Dubai · London · Singapore",
  mdName: "MD JOY HOSSEN",
  mdRole: "Founder & Brand Architect",
  mdImage: "/assets/aistudio/IMG_7573_d82d520e.jpeg",
  mdQuote: "Great brands are never rushed. They are engineered with patience, craft, and conviction.",
  mdBannerQuote:
    "We started in 2020 with one conviction: to build a genuine global brand from the ground up. Every identity decision, prototype, and team milestone prepares us for full global launch in 2033.",
  totalRevenue: "4",
  netWorth: "13",
  multiplier: "2033",
  status: "Brand Building Phase",
  activeUnits: "4 Flagship Divisions",
  valuationTarget: "2033",
  contactEmail: "contact@elitegroup.global",
  shopUrl: "https://shop.globaleliteteam.site",
  linkedinUrl: "",
  twitterUrl: "",
  instagramUrl: "",
};

/**
 * Sanitizes legacy Firestore siteConfig documents so stale trading, Series 01/02,
 * "Funder", or 2025–2030 wording never reappears on the live public interface.
 */
export function sanitizeSiteConfig(raw?: Partial<SiteConfigData> | null): SiteConfigData {
  if (!raw) return DEFAULT_SITE_CONFIG;
  const isLegacyText = (val: unknown) => {
    const s = String(val || "").toLowerCase();
    return (
      !s.trim() ||
      s.includes("trading") ||
      s.includes("trade") ||
      s.includes("series 0") ||
      s.includes("$600") ||
      s.includes("$5k") ||
      s.includes("$100k") ||
      s.includes("$1k to $1m") ||
      s.includes("funder") ||
      s.includes("2025") ||
      s.includes("2030")
    );
  };

  return {
    ...DEFAULT_SITE_CONFIG,
    ...raw,
    tagline: isLegacyText(raw.tagline) ? DEFAULT_SITE_CONFIG.tagline : String(raw.tagline),
    heroEyebrow: isLegacyText(raw.heroEyebrow) ? DEFAULT_SITE_CONFIG.heroEyebrow : String(raw.heroEyebrow),
    heroTitle: isLegacyText(raw.heroTitle) ? DEFAULT_SITE_CONFIG.heroTitle : String(raw.heroTitle),
    heroSubtitle: isLegacyText(raw.heroSubtitle) ? DEFAULT_SITE_CONFIG.heroSubtitle : String(raw.heroSubtitle),
    missionHeadline: isLegacyText(raw.missionHeadline) ? DEFAULT_SITE_CONFIG.missionHeadline : String(raw.missionHeadline),
    mission: isLegacyText(raw.mission) ? DEFAULT_SITE_CONFIG.mission : String(raw.mission),
    visionHeadline: isLegacyText(raw.visionHeadline) ? DEFAULT_SITE_CONFIG.visionHeadline : String(raw.visionHeadline),
    vision: isLegacyText(raw.vision) ? DEFAULT_SITE_CONFIG.vision : String(raw.vision),
    mdRole: isLegacyText(raw.mdRole) ? DEFAULT_SITE_CONFIG.mdRole : String(raw.mdRole),
    mdQuote: isLegacyText(raw.mdQuote) ? DEFAULT_SITE_CONFIG.mdQuote : String(raw.mdQuote),
    mdBannerQuote: isLegacyText(raw.mdBannerQuote) ? DEFAULT_SITE_CONFIG.mdBannerQuote : String(raw.mdBannerQuote),
    status: isLegacyText(raw.status) ? DEFAULT_SITE_CONFIG.status : String(raw.status),
    globalCorridors: isLegacyText(raw.globalCorridors)
      ? DEFAULT_SITE_CONFIG.globalCorridors
      : String(raw.globalCorridors),
    activeUnits: isLegacyText(raw.activeUnits) ? DEFAULT_SITE_CONFIG.activeUnits : String(raw.activeUnits),
  };
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: "Consumer Brands" | "Digital Ecosystem" | "Brand Holdings";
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
    id: "port-brand-heritage",
    title: "ELITE Brand House · Identity & Archive",
    category: "Brand Holdings",
    stage: "Origin Established · 2020",
    horizon: "2020 – 2033",
    summary:
      "The foundational creative and strategic house uniting every ELITE division under one visual language, quality manifesto, and long-term global launch calendar.",
    deliverables: [
      "Unified brand architecture and monogram design standards",
      "Cross-division quality control and packaging aesthetics",
      "13-year brand building roadmap culminating in 2033",
    ],
    image: brandHeritageImg,
    link: "/mission",
    ctaLabel: "Explore Brand Mission",
    featured: true,
  },
  {
    id: "port-elite-fashion",
    title: "ELITE 1M FASHION · Footwear & Apparel",
    category: "Consumer Brands",
    stage: "Interactive Concept · Pre-Launch",
    horizon: "2024 – 2033",
    summary:
      "Signature footwear and contemporary apparel house featuring six sculpted sneaker silhouettes, architectural tailoring, and direct-to-consumer flagship curation.",
    deliverables: [
      "Interactive 6-drop sneaker configurator & lookbook system",
      "Premium material sourcing and limited-edition packaging",
      "Full global retail and e-commerce rollout by 2033",
    ],
    image: eliteFashionOnyxImg,
    link: "/elite-fashion",
    ctaLabel: "Open Fashion Studio",
  },
  {
    id: "port-elite-soft-drink",
    title: "Elite Soft Drink · Signature Beverages",
    category: "Consumer Brands",
    stage: "Formulation & Packaging R&D",
    horizon: "2025 – 2033",
    summary:
      "Refined beverage label crafted around crisp flavor balance, metallic Silver & Emerald Lime reserve cans, and elevated modern lifestyle presentation.",
    deliverables: [
      "Silver Reserve and Emerald Lime Reserve editions",
      "Sensory formulation testing and visual campaign direction",
      "Regional distributor partnerships toward 2033 launch",
    ],
    image: "/assets/aistudio/IMG_1615_de8dac6f.jpeg",
    link: "/elite-soft-drink",
    ctaLabel: "Open Brand Experience",
  },
  {
    id: "port-elite-ventures",
    title: "ELITE VENTURES · Brand Holdings Division",
    category: "Brand Holdings",
    stage: "Strategic Planning · Blueprint",
    horizon: "2026 – 2033",
    summary:
      "Our multi-division holding and incubation arm responsible for intellectual property stewardship, cross-market partnerships, and sustainable scaling of every ELITE brand.",
    deliverables: [
      "Multi-brand governance and trademark protection",
      "Strategic retail & manufacturing partnership pipeline",
      "Global market entry blueprint for 2033 full operations",
    ],
    image: eliteVenturesImg,
    link: "/vision",
    ctaLabel: "View Vision 2033",
  },
  {
    id: "port-elite-smart-online",
    title: "ELITE 1M SMART ONLINE সলিউশন · Digital OS",
    category: "Digital Ecosystem",
    stage: "Concept Architecture · Active R&D",
    horizon: "2025 – 2033",
    summary:
      "Smart digital workspace and productivity suite built to unify scheduling, brand operations, creative calendars, and team execution across regions.",
    deliverables: [
      "Interactive 6-chapter workflow and calendar system",
      "Unified collaboration layer for ELITE TEAM 07",
      "Cross-device cloud platform ready for global rollout",
    ],
    image: eliteSmartOnlineOsImg,
    link: "/elite-smart-online",
    ctaLabel: "Open Solution Page",
  },
  {
    id: "port-design-lab",
    title: "Brand Craft & Packaging Lab",
    category: "Consumer Brands",
    stage: "Creative Direction · Active",
    horizon: "2022 – 2033",
    summary:
      "Dedicated industrial design, typography, and tactile material studio shaping every physical bottle, shoebox, garment tag, and unboxing experience.",
    deliverables: [
      "Tactile material & finish standards (obsidian, brushed gold)",
      "Sustainable luxury packaging prototypes",
      "Visual campaign film & studio photography library",
    ],
    image: brandDesignStudioImg,
    link: "/gallery",
    ctaLabel: "Inspect Visual Archive",
  },
  {
    id: "port-digital-ecosystem",
    title: "Digital HQ & Official Storefront",
    category: "Digital Ecosystem",
    stage: "Platform Live · Expanding",
    horizon: "2024 – 2033",
    summary:
      "Dual-domain web architecture linking our corporate brand showcase at globaleliteteam.site with our upcoming commerce flagship at shop.globaleliteteam.site.",
    deliverables: [
      "Brand headquarters portal at www.globaleliteteam.site",
      "Dedicated commerce storefront at shop.globaleliteteam.site",
      "Executive AI brand advisor and roadmap hub",
    ],
    image: ecosystemVaultImg,
    link: "/timeline",
    ctaLabel: "Explore 2020–2033 Roadmap",
  },
];

export const DEFAULT_BRANDS = [
  {
    id: "brand-1",
    name: "Elite Soft Drink",
    tagline: "Signature Beverage Division · R&D",
    image: "/assets/aistudio/IMG_1615_de8dac6f.jpeg",
    link: "/elite-soft-drink",
    desc: "Signature beverage brand featuring Silver Reserve and Emerald Lime Reserve editions—crafted for clarity, bold taste, and iconic shelf presence ahead of 2033 launch.",
    order: 1,
  },
  {
    id: "brand-2",
    name: "ELITE VENTURES",
    tagline: "Brand Holdings & Strategic Growth",
    image: eliteVenturesImg,
    link: "/portfolio",
    desc: "Strategic brand-holding division guiding intellectual property, retail partnerships, and multi-market expansion across all ELITE labels toward 2033.",
    order: 2,
  },
  {
    id: "brand-3",
    name: "ELITE 1M FASHION",
    tagline: "Footwear & Contemporary Apparel",
    image: eliteFashionOnyxImg,
    link: "/elite-fashion",
    desc: "Curated footwear and contemporary fashion brand led by six signature sneaker drops engineered for our global direct-to-consumer storefront.",
    order: 3,
  },
  {
    id: "brand-4",
    name: "ELITE 1M SMART ONLINE সলিউশন",
    tagline: "Digital Workspace & Smart OS",
    image: eliteSmartOnlineOsImg,
    link: "/elite-smart-online",
    desc: "Smart digital productivity and planning suite built to coordinate modern teams, schedules, and multi-division execution through 2033.",
    order: 4,
  },
];

export const BRAND_SHOWCASE_SLIDES = [
  {
    id: "brand-origin-2020",
    label: "01. 2020 Origin",
    title: "২০২০ সাল থেকে একটি বিশ্বমানের ব্র্যান্ড গড়ার যাত্রা",
    subtitle: "Rooted in discipline, patience, and timeless visual identity since 2020.",
    url: brandHeritageImg,
    description:
      "Every enduring global brand begins with a quiet decade of crafting its standards. Since 2020, ELITE GROUP has laid the creative, operational, and leadership blueprint for our multi-division house.",
  },
  {
    id: "brand-craft-studio",
    label: "02. Design Craft",
    title: "প্যাকেজিং, প্রোডাক্ট ও আইডেন্টিটি ডিজাইন স্টুডিও",
    subtitle: "Material research, product prototypes, and tactile packaging systems.",
    url: brandDesignStudioImg,
    description:
      "From sculpted footwear silhouettes and metallic beverage reserves to digital interface systems, every division shares one unmistakable standard of craftsmanship.",
  },
  {
    id: "brand-launch-2033",
    label: "03. 2033 Launch",
    title: "২০৩৩ সালে পূর্ণাঙ্গ গ্লোবাল অপারেশন চালু",
    subtitle: "Unifying four flagship divisions across international corridors in 2033.",
    url: brandHorizon2033Img,
    description:
      "Our full commercial operations window opens in 2033—bringing ready-to-scale consumer products, digital platforms, and retail experiences to audiences worldwide.",
  },
];

export const DIVISION_READINESS = [
  {
    id: "div-fashion",
    name: "ELITE 1M FASHION",
    category: "Apparel & Footwear",
    phase: "Concept & 6-Drop Showcase Live",
    readiness: 72,
    launchWindow: "2033 Full Launch",
    milestone: "6 signature silhouettes & interactive storefront prototype complete.",
    link: "/elite-fashion",
  },
  {
    id: "div-beverage",
    name: "Elite Soft Drink",
    category: "Signature Beverage",
    phase: "Packaging & Edition Showcase Live",
    readiness: 68,
    launchWindow: "2033 Full Launch",
    milestone: "Silver Reserve & Emerald Lime Reserve visual editions unveiled.",
    link: "/elite-soft-drink",
  },
  {
    id: "div-digital",
    name: "ELITE 1M SMART ONLINE সলিউশন",
    category: "Digital Ecosystem",
    phase: "Interactive Architecture Live",
    readiness: 64,
    launchWindow: "2033 Full Launch",
    milestone: "6-chapter workflow blueprint and productivity architecture defined.",
    link: "/elite-smart-online",
  },
  {
    id: "div-ventures",
    name: "ELITE VENTURES",
    category: "Brand Holdings",
    phase: "Governance & IP Planning",
    readiness: 58,
    launchWindow: "2033 Full Launch",
    milestone: "Multi-division brand standards, trademark roadmap, and corridor plan active.",
    link: "/portfolio",
  },
];

export const DEFAULT_TEAM = [
  {
    id: "joy",
    name: "MD JOY HOSSEN",
    role: "Founder & Brand Architect",
    bio: "Founder & Brand Architect of GLOBAL ELITE 1M TEAM (ELITE GROUP). Initiated the brand journey in 2020 and directs multi-division creative vision, identity standards, and global readiness toward full launch in 2033.",
    image: "/assets/aistudio/IMG_7573_d82d520e.jpeg",
    badges: ["Est. 2020"],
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
    bio: "Operations Team lead based in Saudi Arabia, coordinating cross-border brand readiness, regional relationships, and operational alignment for GLOBAL ELITE 1M TEAM.",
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
    bio: "Future Team Member aligned with ELITE TEAM 07's long-term brand house vision and 2033 global operations expansion.",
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
    bio: "Future Team Member supporting the creative craft, community trust, and phased growth roadmap toward 2033.",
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
    bio: "Future Team Member aligned with ELITE TEAM 07's collaborative momentum and brand launch preparations.",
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
  return role === "founder" || role.includes("brand architect");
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
    const rawRoleLower = String(member?.role || "").trim().toLowerCase();
    const founder = isFounderMember(member) || rawRoleLower === "funder";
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
      role = "Founder & Brand Architect";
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
    if (founder && badges.length === 0) {
      badges = ["Est. 2020"];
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
      rawBio.includes("capital discipline") ||
      rawBio.includes("trading") ||
      rawBio.includes("সৌদি আরব") ||
      rawBio.includes("ভবিষ্যত টিম মেম্বার");
    const bio = hasLegacyBio ? defaultMeta?.bio || rawBio : rawBio;

    const normalizedInitials = isBabu ? "AB" : getMemberInitials({ ...member, name: displayName });

    return {
      ...member,
      name: displayName || member?.name || "",
      role,
      badges,
      order,
      bio,
      image: founder ? rawImage || LOCAL_ASSETS.founderPortrait : "",
      initials: normalizedInitials,
    };
  });

  return normalized.sort((a, b) => (Number(a.order) || 99) - (Number(b.order) || 99));
}

export const DEFAULT_MILESTONES = [
  {
    id: "ms1",
    title: "Brand Genesis & Vision Mandate",
    description: "Work initiated in 2020 with a long-term promise to craft a world-class global brand.",
    date: "2020",
    completed: true,
    order: 1,
  },
  {
    id: "ms2",
    title: "Identity System & Name Architecture",
    description: "Established GLOBAL ELITE 1M TEAM (ELITE GROUP) monogram, visual standards, and core values.",
    date: "2022",
    completed: true,
    order: 2,
  },
  {
    id: "ms3",
    title: "Core Leadership & Regional Presence",
    description: "Founder and active operations coordination aligned across Dhaka, Malaysia, and Saudi Arabia.",
    date: "2024",
    completed: true,
    order: 3,
  },
  {
    id: "ms4",
    title: "Digital HQ & Division Showcases",
    description: "Launched globaleliteteam.site with dedicated Fashion, Soft Drink, and Smart Online previews.",
    date: "2026",
    completed: true,
    order: 4,
  },
  {
    id: "ms5",
    title: "Product Prototyping & Pilot Editions",
    description: "Refining packaging, textile sourcing, beverage formulation, and software beta builds.",
    date: "2028 – 2030",
    completed: false,
    order: 5,
  },
  {
    id: "ms6",
    title: "Full Global Operations Launch",
    description: "All four flagship divisions open simultaneously across international retail and digital markets.",
    date: "2033",
    completed: false,
    order: 6,
  },
];

export const DEFAULT_GROWTH = [
  { id: "g1", month: "2020", amount: 12, order: 1 },
  { id: "g2", month: "2022", amount: 24, order: 2 },
  { id: "g3", month: "2024", amount: 42, order: 3 },
  { id: "g4", month: "2026", amount: 64, order: 4 },
  { id: "g5", month: "2028", amount: 78, order: 5 },
  { id: "g6", month: "2030", amount: 90, order: 6 },
  { id: "g7", month: "2033", amount: 100, order: 7 },
];

export const DEFAULT_TIMELINE = [
  {
    id: "ev1",
    year: "2020",
    title: "The Origin",
    desc: "Our journey began in 2020 with a quiet commitment: build an original, respected global brand house defined by quality and patience.",
    icon: "Rocket",
    status: "completed",
    order: 1,
  },
  {
    id: "ev2",
    year: "2022",
    title: "Brand Architecture & Research",
    desc: "Codifying the ELITE monogram, core philosophy, consumer category studies, and multi-division naming framework.",
    icon: "Shield",
    status: "completed",
    order: 2,
  },
  {
    id: "ev3",
    year: "2026",
    title: "Digital Flagship & Concept Reveals",
    desc: "Launching our official brand portal alongside interactive showcases for ELITE 1M FASHION, Elite Soft Drink, and ELITE 1M SMART ONLINE সলিউশন.",
    icon: "Milestone",
    status: "current",
    order: 3,
  },
  {
    id: "ev4",
    year: "2029",
    title: "Prototyping & Supply Chain Readiness",
    desc: "Finalizing manufacturing partners, sustainable luxury packaging, beverage production runs, and cross-border logistics.",
    icon: "Flag",
    status: "upcoming",
    order: 4,
  },
  {
    id: "ev5",
    year: "2031",
    title: "Pilot Releases & Flagship Previews",
    desc: "Controlled limited drops, invitation-only community releases, and retail readiness audits across Malaysia, Saudi Arabia, and Dubai.",
    icon: "Shield",
    status: "upcoming",
    order: 5,
  },
  {
    id: "ev6",
    year: "2033",
    title: "Full Global Operations Launch",
    desc: "Official worldwide activation of ELITE GROUP across consumer goods, fashion, beverage, digital OS, and ELITE VENTURES.",
    icon: "Crown",
    status: "upcoming",
    order: 6,
  },
];

// Kept empty so no legacy trading image assets are ever rendered
export const SERIES_ONE_ASSETS: Array<{
  id: string;
  label: string;
  title: string;
  subtitle: string;
  url: string;
}> = [];

export const DEFAULT_GALLERY = [
  {
    id: "gal-founder-joy",
    url: "/assets/aistudio/IMG_7573_d82d520e.jpeg",
    title: "MD JOY HOSSEN — Founder & Brand Architect",
    category: "Leadership",
    uploadedAt: "2026-12-01T10:00:00.000Z",
  },
  {
    id: "gal-heritage-2020",
    url: brandHeritageImg,
    title: "Brand Genesis Atelier — Origin 2020",
    category: "Heritage 2020",
    uploadedAt: "2026-12-12T09:50:00.000Z",
  },
  {
    id: "gal-design-studio",
    url: brandDesignStudioImg,
    title: "Product & Packaging Craft Studio",
    category: "Brand Craft",
    uploadedAt: "2026-12-12T10:00:00.000Z",
  },
  {
    id: "gal-horizon-2033",
    url: brandHorizon2033Img,
    title: "Vision 2033 — Full Global Operations Horizon",
    category: "Vision 2033",
    uploadedAt: "2026-12-12T10:08:00.000Z",
  },
  {
    id: "gal-elite-ventures",
    url: eliteVenturesImg,
    title: "ELITE VENTURES — Flagship Brand House Atrium",
    category: "Divisions",
    uploadedAt: "2026-12-12T10:12:00.000Z",
  },
  {
    id: "gal1",
    url: ecosystemVaultImg,
    title: "ELITE GROUP — Architectural Brand Vault",
    category: "Headquarters",
    uploadedAt: "2026-12-12T10:15:00.000Z",
  },
  {
    id: "gal-smart-online-os",
    url: eliteSmartOnlineOsImg,
    title: "ELITE 1M SMART ONLINE সলিউশন — Workspace Concept",
    category: "Divisions",
    uploadedAt: "2026-12-12T10:20:00.000Z",
  },
  {
    id: "gal2",
    url: strategyRoomImg,
    title: "Brand Direction & Strategy Summit",
    category: "Leadership",
    uploadedAt: "2026-12-12T10:25:00.000Z",
  },
  {
    id: "gal6",
    url: "/assets/aistudio/IMG_1615_de8dac6f.jpeg",
    title: "Elite Soft Drink — Silver Reserve Pour Edition",
    category: "Divisions",
    uploadedAt: "2026-12-12T10:30:00.000Z",
  },
  {
    id: "gal-soft-drink-emerald",
    url: "/assets/aistudio/IMG_1613_63f88e2d.jpeg",
    title: "Elite Soft Drink — Emerald Lime Reserve Can",
    category: "Divisions",
    uploadedAt: "2026-12-12T10:35:00.000Z",
  },
  {
    id: "gal8",
    url: eliteFashionOnyxImg,
    title: "ELITE 1M FASHION — Onyx Gold Reserve",
    category: "Divisions",
    uploadedAt: "2026-12-12T10:40:00.000Z",
  },
];
