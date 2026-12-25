import voltRacerImg from "../assets/images/elite_fashion_volt_racer_1797121265533.jpg";
import emberHighImg from "../assets/images/elite_fashion_ember_high_1797121265531.jpg";
import glacierOneImg from "../assets/images/elite_fashion_glacier_one_1797121265454.jpg";
import sakuraLowImg from "../assets/images/elite_fashion_sakura_low_1797121266440.jpg";
import duskTrailImg from "../assets/images/elite_fashion_dusk_trail_1797121266759.jpg";
import onyxGoldImg from "../assets/images/elite_fashion_onyx_gold_1797121266261.jpg";

export type FashionFilterGroup = "all" | "performance" | "court" | "reserve";

export interface FashionDrop {
  id: string;
  code: string;
  titleTop: string;
  titleBottom: string;
  fullName: string;
  category: string;
  filterGroup: Exclude<FashionFilterGroup, "all">;
  materialSpec: string;
  priceAmount: number;
  price: string;
  releaseWindow: string;
  editionNote: string;
  description: string;
  image: string;
  isLight: boolean;
  bgHex: string;
  surfaceHex: string;
  accentHex: string;
  accentTextHex: string;
  glowRgba: string;
  swatchBg: string;
  specs: {
    weight: string;
    soleDrop: string;
    upper: string;
    outsole: string;
    construction: string;
    origin: string;
  };
}

export const FASHION_DROPS: FashionDrop[] = [
  {
    id: "volt-racer",
    code: "01",
    titleTop: "VOLT",
    titleBottom: "RACER",
    fullName: "VOLT RACER",
    category: "Road Runner",
    filterGroup: "performance",
    materialSpec: "Breathable Volt Mesh · Carbon Cushion",
    priceAmount: 175,
    price: "$175.00",
    releaseWindow: "Future Project · Capsule 01",
    editionNote: "Limited Release Run",
    description:
      "Lightweight aerodynamic mesh runner engineered for responsive street energy, high-visibility volt accents, and sculpted foam propulsion.",
    image: voltRacerImg,
    isLight: false,
    bgHex: "#080b06",
    surfaceHex: "#10160c",
    accentHex: "#ccff00",
    accentTextHex: "#090b06",
    glowRgba: "rgba(204, 255, 0, 0.24)",
    swatchBg: "#121a09",
    specs: {
      weight: "248 g",
      soleDrop: "8 mm",
      upper: "Engineered Monofilament Mesh",
      outsole: "Dual-Density Carbon Rubber",
      construction: "Seamless Bonded Cage",
      origin: "Design Studio · Prototype Spec",
    },
  },
  {
    id: "ember-high",
    code: "02",
    titleTop: "EMBER",
    titleBottom: "HIGH",
    fullName: "EMBER HIGH",
    category: "Court High-Top",
    filterGroup: "court",
    materialSpec: "Full-Grain Crimson Leather · Obsidian Cup",
    priceAmount: 170,
    price: "$170.00",
    releaseWindow: "Future Project · Capsule 02",
    editionNote: "Archival Court Silhouette",
    description:
      "Heritage court silhouette crafted in rich pebbled crimson and burnt-orange leather over an obsidian contrast sole with structured ankle support.",
    image: emberHighImg,
    isLight: false,
    bgHex: "#140907",
    surfaceHex: "#1f0e0b",
    accentHex: "#f97316",
    accentTextHex: "#09090b",
    glowRgba: "rgba(249, 115, 22, 0.26)",
    swatchBg: "#27100b",
    specs: {
      weight: "412 g",
      soleDrop: "6 mm",
      upper: "Pebbled Full-Grain Cowhide",
      outsole: "Stitched Obsidian Cupsole",
      construction: "Padded High Collar Last",
      origin: "Leather Atelier · Prototype Spec",
    },
  },
  {
    id: "glacier-one",
    code: "03",
    titleTop: "GLACIER",
    titleBottom: "ONE",
    fullName: "GLACIER ONE",
    category: "Low-Top Court",
    filterGroup: "court",
    materialSpec: "Crisp White Calfskin · Ice Sky Panelling",
    priceAmount: 140,
    price: "$140.00",
    releaseWindow: "Future Project · Capsule 03",
    editionNote: "Core Minimalist Line",
    description:
      "Clean architectural court low-top combining pure white tumbled leather with calm glacier blue collars and minimalist stitched proportions.",
    image: glacierOneImg,
    isLight: true,
    bgHex: "#e8eff6",
    surfaceHex: "#dce6f0",
    accentHex: "#0369a1",
    accentTextHex: "#ffffff",
    glowRgba: "rgba(14, 165, 233, 0.22)",
    swatchBg: "#dbe8f5",
    specs: {
      weight: "345 g",
      soleDrop: "5 mm",
      upper: "Tumbled Smooth Calfskin",
      outsole: "Tone-Matched Natural Rubber",
      construction: "Strobel-Stitched Low Profile",
      origin: "Court Studio · Prototype Spec",
    },
  },
  {
    id: "sakura-low",
    code: "04",
    titleTop: "SAKURA",
    titleBottom: "LOW",
    fullName: "SAKURA LOW",
    category: "Studio Suede",
    filterGroup: "court",
    materialSpec: "Pastel Blossom Suede · Gum Outsole",
    priceAmount: 135,
    price: "$135.00",
    releaseWindow: "Future Project · Capsule 04",
    editionNote: "Seasonal Studio Edition",
    description:
      "Brushed sakura pink suede layered with cream leather overlays and a classic natural gum cup outsole for understated seasonal wear.",
    image: sakuraLowImg,
    isLight: true,
    bgHex: "#f5e9ec",
    surfaceHex: "#eddce0",
    accentHex: "#9d174d",
    accentTextHex: "#ffffff",
    glowRgba: "rgba(219, 39, 119, 0.18)",
    swatchBg: "#f2dce2",
    specs: {
      weight: "338 g",
      soleDrop: "5 mm",
      upper: "Italian Brushed Calf Suede",
      outsole: "Raw Honey Gum Rubber",
      construction: "Hand-Lasted Cream Lining",
      origin: "Material Lab · Prototype Spec",
    },
  },
  {
    id: "dusk-trail",
    code: "05",
    titleTop: "DUSK",
    titleBottom: "TRAIL",
    fullName: "DUSK TRAIL",
    category: "Technical Trail",
    filterGroup: "performance",
    materialSpec: "Ripstop Dusk Weave · All-Terrain Lug",
    priceAmount: 160,
    price: "$160.00",
    releaseWindow: "Future Project · Capsule 05",
    editionNote: "All-Weather Spec",
    description:
      "All-weather technical trail runner uniting abrasion-resistant slate-violet ripstop, protective toe bumpers, and deep-grip trail lugs.",
    image: duskTrailImg,
    isLight: false,
    bgHex: "#1c2028",
    surfaceHex: "#252a35",
    accentHex: "#a78bfa",
    accentTextHex: "#09090b",
    glowRgba: "rgba(167, 139, 250, 0.22)",
    swatchBg: "#282e39",
    specs: {
      weight: "316 g",
      soleDrop: "10 mm",
      upper: "Weather-Sealed Cordura Ripstop",
      outsole: "4.5 mm Multi-Direction Lug",
      construction: "Reinforced TPU Mudguard",
      origin: "Outdoor Lab · Prototype Spec",
    },
  },
  {
    id: "onyx-gold",
    code: "06",
    titleTop: "ONYX",
    titleBottom: "GOLD",
    fullName: "ONYX GOLD",
    category: "Executive Reserve",
    filterGroup: "reserve",
    materialSpec: "Obsidian Calf Leather · Gilded Hardware",
    priceAmount: 240,
    price: "$240.00",
    releaseWindow: "Future Project · Flagship Edition",
    editionNote: "Numbered House Reserve",
    description:
      "Flagship ELITE 1M FASHION signature sneaker pairing deep black full-grain calfskin with brushed gold midsole plates and gilded eyelets.",
    image: onyxGoldImg,
    isLight: false,
    bgHex: "#070709",
    surfaceHex: "#111115",
    accentHex: "#e2be53",
    accentTextHex: "#09090b",
    glowRgba: "rgba(226, 190, 83, 0.26)",
    swatchBg: "#121110",
    specs: {
      weight: "390 g",
      soleDrop: "6 mm",
      upper: "Full-Grain Obsidian Calfskin",
      outsole: "Vulcanized Matte Rubber",
      construction: "Brushed Gold Eyelets & Shank",
      origin: "ELITE Atelier · Flagship Spec",
    },
  },
];

export const FASHION_FILTERS: Array<{ id: FashionFilterGroup; label: string }> = [
  { id: "all", label: "All Editions" },
  { id: "performance", label: "Performance" },
  { id: "court", label: "Court & Studio" },
  { id: "reserve", label: "Executive Reserve" },
];

export const UK_SIZES = ["UK 6", "UK 7", "UK 8", "UK 9", "UK 10", "UK 11"];
export const WIDTH_OPTIONS: Array<"Standard" | "Wide"> = ["Standard", "Wide"];

export interface SizeGuideRow {
  uk: string;
  us: string;
  eu: string;
  cm: string;
}

export const SIZE_GUIDE_ROWS: SizeGuideRow[] = [
  { uk: "UK 6", us: "US 7", eu: "EU 40", cm: "25.0 cm" },
  { uk: "UK 7", us: "US 8", eu: "EU 41", cm: "25.8 cm" },
  { uk: "UK 8", us: "US 9", eu: "EU 42.5", cm: "26.7 cm" },
  { uk: "UK 9", us: "US 10", eu: "EU 44", cm: "27.5 cm" },
  { uk: "UK 10", us: "US 11", eu: "EU 45", cm: "28.4 cm" },
  { uk: "UK 11", us: "US 12", eu: "EU 46", cm: "29.2 cm" },
];

export interface MaterialCraftTab {
  id: string;
  label: string;
  headline: string;
  summary: string;
  highlights: Array<{ label: string; value: string }>;
}

export const MATERIAL_CRAFT_TABS: MaterialCraftTab[] = [
  {
    id: "calfskin",
    label: "Full-Grain Calfskin",
    headline: "Supple Structure That Ages With Character",
    summary:
      "Every court and reserve edition starts with dense, drum-dyed calfskin panels cut to uniform grain thickness so the silhouette holds crisp architectural creases after years of wear.",
    highlights: [
      { label: "Hide Thickness", value: "1.4 – 1.6 mm" },
      { label: "Lining", value: "Breathable Vegetable-Tanned Leather" },
      { label: "Featured On", value: "Ember High · Glacier One · Onyx Gold" },
    ],
  },
  {
    id: "ripstop",
    label: "Technical Weaves",
    headline: "Engineered Breathability & Weather Defense",
    summary:
      "Performance silhouettes pair single-layer monofilament mesh and abrasion-resistant ripstop weaves with heat-bonded seams for lightweight stability across warm and wet climates.",
    highlights: [
      { label: "Weave Density", value: "High-Tenacity Cordura & Mono Mesh" },
      { label: "Protection", value: "Water-Repellent Toe Bumper & Mudguard" },
      { label: "Featured On", value: "Volt Racer · Dusk Trail" },
    ],
  },
  {
    id: "hardware",
    label: "Gilded Hardware & Sole",
    headline: "Balanced Last Geometry & Tactile Finish",
    summary:
      "Custom metal eyelets, waxed cotton laces, and stitched rubber cupsoles unify every release with consistent underfoot balance, clean repairability, and quiet visual authority.",
    highlights: [
      { label: "Eyelets", value: "Brushed Champagne-Gold & Matte Alloy" },
      { label: "Midsole Shank", value: "Dual-Density Stability Core" },
      { label: "Last Options", value: "Standard (D) & Wide (EE) Fits" },
    ],
  },
];

export const FASHION_PHASES = [
  {
    period: "Phase 01 · 2020 – 2025",
    title: "Brand House Foundation & Aesthetic Direction",
    detail:
      "Establishing the ELITE 1M FASHION visual language, silhouette studies, typography, and signature obsidian-and-champagne palette under GLOBAL ELITE 1M TEAM.",
  },
  {
    period: "Phase 02 · 2026 – 2029",
    title: "Capsule Prototyping & Digital Storefront",
    detail:
      "Completing footwear last tooling, material QC samples, and tailored apparel trims alongside multi-currency pre-launch reservations through our official digital retail portal.",
  },
  {
    period: "Phase 03 · 2030 – 2033",
    title: "Global Flagship Boutiques & Full Launch",
    detail:
      "Opening full seasonal collections and flagship showroom experiences across Malaysia, Dhaka, Saudi Arabia, Dubai, London, and Singapore as full group operations launch in 2033.",
  },
];

export const BOUTIQUE_CORRIDORS = [
  "Malaysia",
  "Dhaka",
  "Saudi Arabia",
  "Dubai",
  "London",
  "Singapore",
];
