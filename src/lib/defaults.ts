import eliteFunderImg from "../assets/images/elite_funder_capital_1795355125511.jpg";
import corporateHqImg from "../assets/images/corporate_hq_architecture_1795355124288.jpg";
import strategyRoomImg from "../assets/images/executive_strategy_room_1795355124159.jpg";
import globalNetworkImg from "../assets/images/global_network_horizon_1795355124395.jpg";

export const LOCAL_ASSETS = {
  eliteFunder: eliteFunderImg,
  corporateHq: corporateHqImg,
  strategyRoom: strategyRoomImg,
  globalNetwork: globalNetworkImg,
  founderPortrait: "/assets/aistudio/IMG_7573_d82d520e.jpeg",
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
  heroEyebrow: "ELITE TEAM 07 · The $1M Horizon",
  heroTitle: "Building Excellence",
  heroSubtitle:
    "From $1K to $1M and beyond. Engineering a disciplined portfolio of high-conviction ventures built for financial sovereignty and global scale.",
  missionHeadline: "Our Corporate Mission",
  mission: "Scale from $1K to $1M and achieve enduring financial freedom.",
  visionHeadline: "Vision 2030",
  vision: "A borderless portfolio of category-leading enterprises by 2030.",
  globalCorridors: "Dhaka HQ · Dubai · London · Singapore",
  mdName: "MD JOY HOSSEN",
  mdRole: "Founder",
  mdImage: "/assets/aistudio/IMG_7573_d82d520e.jpeg",
  mdQuote: "Vision without execution is merely an ambition.",
  mdBannerQuote:
    "We are not simply building a company; we are building an enduring institution where financial independence is the baseline and global impact is the standard.",
  totalRevenue: "7,200",
  netWorth: "12,450",
  multiplier: "4.2",
  status: "Foundation",
  activeUnits: "15",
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
  series1Status: "Active",
  series2Title: "$5K → $100K Capital Expansion",
  series2Subtitle:
    "প্রথম সিরিজ ($600 → $5K) সফলভাবে সম্পন্ন হওয়ার পর পরবর্তী ধাপে $5,000 থেকে $100,000 ক্যাপিটাল স্কেলিং সিরিজ।",
  series2Start: 5000,
  series2Target: 100000,
  series2Status: "Upcoming",
  series2Note:
    "Unlocks upon completing Series 01 ($5,000 target) with strict risk management and compounding discipline.",
};

export const DEFAULT_BRANDS = [
  {
    id: "brand-1",
    name: "Elite Soft Drink",
    tagline: "Consumer Beverage",
    image: "https://lh3.googleusercontent.com/d/1zd5W3ODQ-8wdU8zn_ABNn8CR7a-6BTgz",
    link: "/vision",
    desc: "Ultra-premium formulation crafted for peak clarity, refined taste, and modern lifestyle positioning.",
    order: 1,
  },
  {
    id: "brand-2",
    name: "Elite Funder",
    tagline: "Capital & Advisory",
    image: eliteFunderImg,
    link: "/dashboard",
    desc: "Disciplined capital allocation, structured business funding, and long-term wealth architecture.",
    order: 2,
  },
  {
    id: "brand-3",
    name: "Elite Fashion",
    tagline: "Bespoke Apparel",
    image: "https://lh3.googleusercontent.com/d/1J1UaPpZ95un_go-wFGAQ8sMiUMUsdIDZ",
    link: "/gallery",
    desc: "Tailored executive craftsmanship designed for discerning leaders across global markets.",
    order: 3,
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
    url: corporateHqImg,
    title: "Corporate Headquarters Architecture",
    category: "Headquarters",
    uploadedAt: "2026-01-15T10:00:00.000Z",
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
    url: "https://lh3.googleusercontent.com/d/1zd5W3ODQ-8wdU8zn_ABNn8CR7a-6BTgz",
    title: "Elite Soft Drink — Flagship Consumer Venture",
    category: "Ventures",
    uploadedAt: "2026-03-01T10:00:00.000Z",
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
    url: "https://lh3.googleusercontent.com/d/1J1UaPpZ95un_go-wFGAQ8sMiUMUsdIDZ",
    title: "Elite Fashion — Bespoke Executive Collection",
    category: "Ventures",
    uploadedAt: "2026-03-15T10:00:00.000Z",
  },
];
