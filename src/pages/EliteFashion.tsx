import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import { Link } from "react-router-dom";
import { sanitizeHref } from "@/lib/utils";
import { usePageSeo } from "../hooks/usePageSeo";
import { useSiteConfig } from "../context/SiteContext";
import { useExecutiveChat } from "../context/ChatContext";
import { EASE_OUT_EXPO, SCROLL_VIEWPORT } from "../components/motion/MotionPrimitives";

import voltRacerImg from "../assets/images/elite_fashion_volt_racer_1797121265533.jpg";
import emberHighImg from "../assets/images/elite_fashion_ember_high_1797121265531.jpg";
import glacierOneImg from "../assets/images/elite_fashion_glacier_one_1797121265454.jpg";
import sakuraLowImg from "../assets/images/elite_fashion_sakura_low_1797121266440.jpg";
import duskTrailImg from "../assets/images/elite_fashion_dusk_trail_1797121266759.jpg";
import onyxGoldImg from "../assets/images/elite_fashion_onyx_gold_1797121266261.jpg";

interface FashionDrop {
  id: string;
  code: string;
  titleTop: string;
  titleBottom: string;
  fullName: string;
  category: string;
  materialSpec: string;
  price: string;
  releaseWindow: string;
  description: string;
  image: string;
  isLight: boolean;
  bgHex: string;
  accentHex: string;
  accentTextHex: string;
  glowRgba: string;
  swatchBg: string;
}

const FASHION_DROPS: FashionDrop[] = [
  {
    id: "volt-racer",
    code: "01",
    titleTop: "VOLT",
    titleBottom: "RACER",
    fullName: "VOLT RACER",
    category: "Road Runner",
    materialSpec: "Breathable Volt Mesh · Carbon Cushion",
    price: "$175.00",
    releaseWindow: "Future Project · Drop 01 (2026)",
    description:
      "Lightweight aerodynamic mesh runner engineered for responsive street energy, high-visibility volt accents, and sculpted foam propulsion.",
    image: voltRacerImg,
    isLight: false,
    bgHex: "#080b06",
    accentHex: "#ccff00",
    accentTextHex: "#090b06",
    glowRgba: "rgba(204, 255, 0, 0.24)",
    swatchBg: "#121a09",
  },
  {
    id: "ember-high",
    code: "02",
    titleTop: "EMBER",
    titleBottom: "HIGH",
    fullName: "EMBER HIGH",
    category: "Court High-Top",
    materialSpec: "Full-Grain Crimson Leather · Obsidian Cup",
    price: "$170.00",
    releaseWindow: "Future Project · Drop 02 (2026)",
    description:
      "Heritage court silhouette crafted in rich pebbled crimson and burnt-orange leather over an obsidian contrast sole.",
    image: emberHighImg,
    isLight: false,
    bgHex: "#140907",
    accentHex: "#f97316",
    accentTextHex: "#09090b",
    glowRgba: "rgba(249, 115, 22, 0.26)",
    swatchBg: "#27100b",
  },
  {
    id: "glacier-one",
    code: "03",
    titleTop: "GLACIER",
    titleBottom: "ONE",
    fullName: "GLACIER ONE",
    category: "Low-Top Court",
    materialSpec: "Crisp White Calfskin · Ice Sky Panelling",
    price: "$140.00",
    releaseWindow: "Future Project · Drop 03 (2026)",
    description:
      "Clean architectural court low-top combining pure white tumbled leather with calm glacier blue collars and minimalist stitched proportions.",
    image: glacierOneImg,
    isLight: true,
    bgHex: "#e8eff6",
    accentHex: "#0284c7",
    accentTextHex: "#ffffff",
    glowRgba: "rgba(14, 165, 233, 0.22)",
    swatchBg: "#dbe8f5",
  },
  {
    id: "sakura-low",
    code: "04",
    titleTop: "SAKURA",
    titleBottom: "LOW",
    fullName: "SAKURA LOW",
    category: "Studio Suede",
    materialSpec: "Pastel Blossom Suede · Gum Outsole",
    price: "$135.00",
    releaseWindow: "Future Project · Drop 04 (2027)",
    description:
      "Brushed sakura pink suede layered with cream leather overlays and a classic natural gum cup outsole for understated seasonal wear.",
    image: sakuraLowImg,
    isLight: true,
    bgHex: "#f5e9ec",
    accentHex: "#be185d",
    accentTextHex: "#ffffff",
    glowRgba: "rgba(219, 39, 119, 0.18)",
    swatchBg: "#f2dce2",
  },
  {
    id: "dusk-trail",
    code: "05",
    titleTop: "DUSK",
    titleBottom: "TRAIL",
    fullName: "DUSK TRAIL",
    category: "Technical Trail",
    materialSpec: "Ripstop Dusk Weave · All-Terrain Lug",
    price: "$160.00",
    releaseWindow: "Future Project · Drop 05 (2027)",
    description:
      "All-weather technical trail runner uniting abrasion-resistant slate-violet ripstop, protective toe bumpers, and deep-grip trail lugs.",
    image: duskTrailImg,
    isLight: false,
    bgHex: "#1c2028",
    accentHex: "#a78bfa",
    accentTextHex: "#09090b",
    glowRgba: "rgba(167, 139, 250, 0.22)",
    swatchBg: "#282e39",
  },
  {
    id: "onyx-gold",
    code: "06",
    titleTop: "ONYX",
    titleBottom: "GOLD",
    fullName: "ONYX GOLD",
    category: "Executive Reserve",
    materialSpec: "Obsidian Calf Leather · 24K Gold Hardware",
    price: "$240.00",
    releaseWindow: "Future Project · Flagship Edition (2027)",
    description:
      "Flagship ELITE 1M FASHION signature sneaker pairing deep black full-grain calfskin with brushed gold midsole plates and gilded eyelets.",
    image: onyxGoldImg,
    isLight: false,
    bgHex: "#070709",
    accentHex: "#e2be53",
    accentTextHex: "#09090b",
    glowRgba: "rgba(226, 190, 83, 0.26)",
    swatchBg: "#121110",
  },
];

const UK_SIZES = ["UK 6", "UK 7", "UK 8", "UK 9", "UK 10", "UK 11"];
const WIDTH_OPTIONS: Array<"Standard" | "Wide"> = ["Standard", "Wide"];

const FASHION_PHASES = [
  {
    period: "Phase 01 · 2026",
    title: "Capsule Prototyping & Material Sourcing",
    detail:
      "Completing footwear last tooling, leather and ripstop QC samples, and tailored apparel trims for the 6-drop Future Project lineup.",
  },
  {
    period: "Phase 02 · 2026 – 2027",
    title: "Shopify Storefront Pre-Launch Drops",
    detail:
      "Activating multi-currency checkout (PayPal, Apple Pay, Google Pay, Visa) on shop.globaleliteteam.site for early priority reservations.",
  },
  {
    period: "Phase 03 · 2027 – 2028",
    title: "Global Capsule Releases & Executive Reserve",
    detail:
      "Scaling seasonal releases across Dhaka, Saudi Arabia, Dubai, and international direct-to-consumer shipping corridors.",
  },
];

export default function EliteFashion() {
  usePageSeo({
    title: "ELITE 1M FASHION — Future Project Footwear & Apparel | GLOBAL ELITE 1M TEAM",
    description:
      "Explore ELITE 1M FASHION — an interactive Future Project capsule featuring Volt Racer, Ember High, Glacier One, Sakura Low, Dusk Trail, and Onyx Gold editions.",
    path: "/elite-fashion",
    image: onyxGoldImg,
  });

  const { config } = useSiteConfig();
  const { openChat } = useExecutiveChat();

  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [selectedSize, setSelectedSize] = useState("UK 9");
  const [selectedWidth, setSelectedWidth] = useState<"Standard" | "Wide">("Standard");
  const [reservedDropKey, setReservedDropKey] = useState<string | null>(null);

  const drop = FASHION_DROPS[activeIndex] || FASHION_DROPS[0];
  const safeShopUrl = sanitizeHref(config.shopUrl, "");

  const selectDrop = (nextIndex: number) => {
    const normalized = (nextIndex + FASHION_DROPS.length) % FASHION_DROPS.length;
    setDirection(normalized >= activeIndex ? 1 : -1);
    setActiveIndex(normalized);
    setReservedDropKey(null);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        setDirection(1);
        setActiveIndex((prev) => (prev + 1) % FASHION_DROPS.length);
        setReservedDropKey(null);
      } else if (e.key === "ArrowLeft") {
        setDirection(-1);
        setActiveIndex((prev) => (prev - 1 + FASHION_DROPS.length) % FASHION_DROPS.length);
        setReservedDropKey(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const currentReservationKey = `${drop.id}-${selectedSize}-${selectedWidth}`;
  const isReserved = reservedDropKey === currentReservationKey;

  const mutedTextClass = drop.isLight ? "text-zinc-600" : "text-zinc-400";
  const bodyTextClass = drop.isLight ? "text-zinc-700" : "text-zinc-300";
  const primaryTextClass = drop.isLight ? "text-zinc-950" : "text-zinc-50";
  const borderHairlineClass = drop.isLight ? "border-zinc-900/12" : "border-white/[0.12]";
  const panelSurfaceClass = drop.isLight
    ? "bg-white/82 border-zinc-900/12 text-zinc-950 shadow-xl shadow-black/[0.06]"
    : "bg-black/45 border-white/[0.12] text-zinc-50 shadow-2xl shadow-black/50";

  return (
    <div
      className="relative w-full transition-colors duration-500 overflow-x-clip"
      style={{ backgroundColor: drop.bgHex }}
    >
      {/* Dynamic Atmospheric Radial Spotlight */}
      <div
        className="pointer-events-none fixed inset-0 transition-opacity duration-500 z-0"
        aria-hidden="true"
        style={{
          background: `radial-gradient(circle at 50% 44%, ${drop.glowRgba} 0%, transparent 56%)`,
        }}
      />

      {/* 1. Interactive Full-Viewport Capsule Showcase Stage */}
      <section className="relative z-10 min-h-[calc(100vh-4rem)] max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10 pt-6 pb-8 flex flex-col justify-between gap-6">
        {/* Sub-Header Utility Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/portfolio"
            className={`inline-flex items-center gap-2 text-xs font-medium transition-colors min-h-[40px] ${
              drop.isLight
                ? "text-zinc-700 hover:text-zinc-950"
                : "text-zinc-300 hover:text-white"
            }`}
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Project Portfolio
          </Link>

          <div className={`flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs ${mutedTextClass}`}>
            <span className="font-semibold uppercase tracking-[0.18em]" style={{ color: drop.accentHex }}>
              ELITE 1M FASHION
            </span>
            <span aria-hidden="true">·</span>
            <span>Future Project</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">
              {drop.code} / {String(FASHION_DROPS.length).padStart(2, "0")}
            </span>
          </div>
        </div>

        {/* Main 3-Column Interactive Showcase */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-6 items-center my-auto py-2">
          {/* Left Column: Drop Identity & Specs */}
          <div className="lg:col-span-3 space-y-5 order-2 lg:order-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={drop.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
                className="space-y-4"
              >
                <p className={`text-xs font-medium tracking-[0.18em] uppercase ${mutedTextClass}`}>
                  {drop.releaseWindow}
                </p>

                <h1
                  className={`font-heading font-bold tracking-tight leading-[0.95] ${primaryTextClass}`}
                  style={{ fontSize: "clamp(2.35rem, 3.8vw, 3.5rem)" }}
                >
                  <span className="block">{drop.titleTop}</span>
                  <span className="block" style={{ color: drop.accentHex }}>
                    {drop.titleBottom}
                  </span>
                </h1>

                <div className={`text-xs space-y-1 ${bodyTextClass}`}>
                  <p className="font-semibold">{drop.category}</p>
                  <p className={mutedTextClass}>{drop.materialSpec}</p>
                </div>

                <p className={`text-sm leading-relaxed max-w-sm ${bodyTextClass}`}>
                  {drop.description}
                </p>

                <div className={`pt-4 border-t ${borderHairlineClass} flex items-baseline justify-between gap-4`}>
                  <div>
                    <p className={`text-[11px] uppercase tracking-wider ${mutedTextClass}`}>
                      Projected Drop Price
                    </p>
                    <p
                      className={`font-mono text-2xl sm:text-3xl font-semibold tabular-nums mt-0.5 ${primaryTextClass}`}
                    >
                      {drop.price}
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => selectDrop(activeIndex - 1)}
                      aria-label="Previous footwear edition"
                      className={`w-10 h-10 rounded-full border flex items-center justify-center transition-colors cursor-pointer ${
                        drop.isLight
                          ? "border-zinc-900/15 text-zinc-700 hover:border-zinc-900 hover:text-zinc-950"
                          : "border-white/15 text-zinc-300 hover:border-white/40 hover:text-white"
                      }`}
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => selectDrop(activeIndex + 1)}
                      aria-label="Next footwear edition"
                      className={`w-10 h-10 rounded-full border flex items-center justify-center transition-colors cursor-pointer ${
                        drop.isLight
                          ? "border-zinc-900/15 text-zinc-700 hover:border-zinc-900 hover:text-zinc-950"
                          : "border-white/15 text-zinc-300 hover:border-white/40 hover:text-white"
                      }`}
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Center Column: Floating Studio Sneaker Spotlight */}
          <div className="lg:col-span-6 relative flex items-center justify-center order-1 lg:order-2 min-h-[260px] sm:min-h-[360px] lg:min-h-[430px]">
            {/* Ambient Stage Halo */}
            <div
              className="absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full blur-3xl opacity-45 pointer-events-none transition-colors duration-500"
              style={{ backgroundColor: drop.glowRgba }}
              aria-hidden="true"
            />

            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={drop.id}
                custom={direction}
                initial={{ opacity: 0, x: direction * 48, scale: 0.92, rotate: direction * -4 }}
                animate={{ opacity: 1, x: 0, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, x: direction * -48, scale: 0.92, rotate: direction * 4 }}
                transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
                className="relative w-full max-w-[560px] aspect-[4/3] flex items-center justify-center"
              >
                <img
                  src={drop.image}
                  alt={`${drop.fullName} — ELITE 1M FASHION Future Project`}
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain select-none"
                  style={{
                    maskImage:
                      "radial-gradient(ellipse 74% 70% at 50% 50%, #000 60%, transparent 98%)",
                    WebkitMaskImage:
                      "radial-gradient(ellipse 74% 70% at 50% 50%, #000 60%, transparent 98%)",
                  }}
                />
              </motion.div>
            </AnimatePresence>

            {/* Studio Ground Shadow */}
            <div
              className="pointer-events-none absolute bottom-4 sm:bottom-6 w-2/3 h-6 rounded-full blur-xl opacity-35"
              style={{
                background: drop.isLight ? "rgba(15, 23, 42, 0.35)" : "rgba(0, 0, 0, 0.85)",
              }}
              aria-hidden="true"
            />
          </div>

          {/* Right Column: Interactive PICK YOUR PAIR Configurator */}
          <div className="lg:col-span-3 order-3">
            <div
              className={`rounded-2xl border backdrop-blur-xl p-5 sm:p-6 space-y-5 transition-colors duration-500 ${panelSurfaceClass}`}
            >
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-heading text-xs font-bold uppercase tracking-[0.18em]">
                  Pick Your Pair
                </h2>
                <span className={`font-mono text-[11px] tabular-nums ${mutedTextClass}`}>
                  Drop {drop.code}
                </span>
              </div>

              {/* UK Size Matrix */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-[11px]">
                  <span className={mutedTextClass}>Size</span>
                  <span className="font-mono font-semibold tabular-nums">{selectedSize}</span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {UK_SIZES.map((size) => {
                    const active = selectedSize === size;
                    return (
                      <button
                        key={size}
                        type="button"
                        onClick={() => {
                          setSelectedSize(size);
                          setReservedDropKey(null);
                        }}
                        className={`min-h-[40px] px-2 rounded-lg border font-mono text-xs font-semibold tabular-nums transition-all cursor-pointer whitespace-nowrap ${
                          active
                            ? "border-transparent shadow-sm"
                            : drop.isLight
                            ? "border-zinc-900/15 bg-white/60 text-zinc-700 hover:border-zinc-900/35"
                            : "border-white/15 bg-white/[0.04] text-zinc-300 hover:border-white/35"
                        }`}
                        style={
                          active
                            ? {
                                backgroundColor: drop.accentHex,
                                color: drop.accentTextHex,
                              }
                            : undefined
                        }
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Fit / Width Toggle */}
              <div className="space-y-2">
                <span className={`text-[11px] block ${mutedTextClass}`}>Fit</span>
                <div
                  className={`grid grid-cols-2 gap-1.5 p-1 rounded-xl border ${
                    drop.isLight
                      ? "bg-zinc-900/[0.05] border-zinc-900/10"
                      : "bg-white/[0.04] border-white/10"
                  }`}
                >
                  {WIDTH_OPTIONS.map((width) => {
                    const active = selectedWidth === width;
                    return (
                      <button
                        key={width}
                        type="button"
                        onClick={() => {
                          setSelectedWidth(width);
                          setReservedDropKey(null);
                        }}
                        className={`min-h-[38px] rounded-lg text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                          active
                            ? drop.isLight
                              ? "bg-white text-zinc-950 shadow-sm"
                              : "bg-white/15 text-white"
                            : mutedTextClass
                        }`}
                      >
                        {width}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Edition Summary */}
              <div className={`pt-3 border-t ${borderHairlineClass} flex items-center justify-between text-xs`}>
                <span className={mutedTextClass}>Pre-Launch Est.</span>
                <span className="font-mono font-semibold tabular-nums">{drop.price}</span>
              </div>

              {/* Primary Configurator CTA + Instant Priority Confirmation */}
              <div className="space-y-2.5">
                <button
                  type="button"
                  onClick={() => setReservedDropKey(currentReservationKey)}
                  className="w-full h-11 px-4 rounded-xl text-xs font-bold tracking-wide transition-all cursor-pointer flex items-center justify-center gap-2 whitespace-nowrap"
                  style={{
                    backgroundColor: drop.accentHex,
                    color: drop.accentTextHex,
                  }}
                >
                  {isReserved ? (
                    <>
                      <Check className="w-4 h-4" />
                      Saved to Future Waitlist
                    </>
                  ) : (
                    <>
                      Reserve Future Drop
                      <ArrowRight className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>

                {isReserved && (
                  <p className={`text-[11px] leading-relaxed text-center ${bodyTextClass}`}>
                    {drop.fullName} ({selectedSize} · {selectedWidth}) queued for Drop {drop.code} priority notice.
                  </p>
                )}

                <div className="grid grid-cols-2 gap-2 pt-1">
                  {safeShopUrl ? (
                    <a
                      href={safeShopUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`h-10 px-3 rounded-lg border text-[11px] font-semibold flex items-center justify-center gap-1 transition-colors whitespace-nowrap ${
                        drop.isLight
                          ? "border-zinc-900/15 text-zinc-800 hover:border-zinc-900/40"
                          : "border-white/15 text-zinc-200 hover:border-white/40"
                      }`}
                    >
                      <ShoppingBag className="w-3 h-3 shrink-0" />
                      Store
                      <ArrowUpRight className="w-3 h-3 shrink-0" />
                    </a>
                  ) : (
                    <Link
                      to="/portfolio"
                      className={`h-10 px-3 rounded-lg border text-[11px] font-semibold flex items-center justify-center gap-1 transition-colors whitespace-nowrap ${
                        drop.isLight
                          ? "border-zinc-900/15 text-zinc-800 hover:border-zinc-900/40"
                          : "border-white/15 text-zinc-200 hover:border-white/40"
                      }`}
                    >
                      Portfolio
                    </Link>
                  )}

                  <button
                    type="button"
                    onClick={() =>
                      openChat(
                        `Share sizing, material craft, and pre-launch release details for ELITE 1M FASHION's ${drop.fullName} (${selectedSize}, ${selectedWidth}).`
                      )
                    }
                    className={`h-10 px-3 rounded-lg border text-[11px] font-semibold flex items-center justify-center gap-1 transition-colors cursor-pointer whitespace-nowrap ${
                      drop.isLight
                        ? "border-zinc-900/15 text-zinc-800 hover:border-zinc-900/40"
                        : "border-white/15 text-zinc-200 hover:border-white/40"
                    }`}
                  >
                    <Sparkles className="w-3 h-3 shrink-0" style={{ color: drop.accentHex }} />
                    Ask Brief
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Pair Switcher Thumbnail Dock */}
        <div className="pt-2 flex flex-col items-center gap-2.5">
          <div
            className={`inline-flex items-center gap-2 p-2 rounded-2xl border backdrop-blur-xl ${
              drop.isLight
                ? "bg-white/75 border-zinc-900/12 shadow-lg shadow-black/[0.05]"
                : "bg-black/50 border-white/12 shadow-xl shadow-black/50"
            }`}
            role="tablist"
            aria-label="Select ELITE 1M FASHION drop"
          >
            {FASHION_DROPS.map((item, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-label={`Select ${item.fullName}`}
                  onClick={() => selectDrop(idx)}
                  className={`relative w-11 h-11 sm:w-12 sm:h-12 rounded-xl overflow-hidden transition-all cursor-pointer shrink-0 border-2 ${
                    isSelected ? "scale-105 shadow-md" : "opacity-65 hover:opacity-100 border-transparent"
                  }`}
                  style={{
                    backgroundColor: item.swatchBg,
                    borderColor: isSelected ? drop.accentHex : "transparent",
                  }}
                >
                  <img
                    src={item.image}
                    alt={item.fullName}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </button>
              );
            })}
          </div>
          <p className={`text-[11px] ${mutedTextClass}`}>
            {drop.fullName} · Use arrows or select any colorway above
          </p>
        </div>
      </section>

      {/* 2. Future Project Commercialization Roadmap */}
      <section className="relative z-10 bg-[#050507] border-t border-white/10 py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-8 items-start">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={SCROLL_VIEWPORT}
            transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
            className="lg:col-span-7 rounded-2xl border border-white/[0.08] bg-[#0b0b0f] p-7 sm:p-9 space-y-6"
          >
            <div className="space-y-1.5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                ELITE 1M FASHION · Future Project
              </p>
              <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-zinc-50">
                Six-Drop Capsule Roadmap (2026–2028)
              </h2>
            </div>

            <div className="divide-y divide-white/[0.08]">
              {FASHION_PHASES.map((phase) => (
                <div key={phase.period} className="py-5 first:pt-2 last:pb-0 space-y-1.5">
                  <p className="font-mono text-xs text-primary tabular-nums">{phase.period}</p>
                  <h3 className="font-heading text-lg font-semibold text-zinc-100">
                    {phase.title}
                  </h3>
                  <p className="text-sm text-zinc-400 leading-relaxed">{phase.detail}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={SCROLL_VIEWPORT}
            transition={{ duration: 0.55, delay: 0.08, ease: EASE_OUT_EXPO }}
            className="lg:col-span-5 rounded-2xl border border-white/[0.08] bg-[#0b0b0f] p-7 sm:p-9 space-y-6"
          >
            <div className="space-y-1.5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                Connected Ventures
              </p>
              <h2 className="font-heading text-2xl font-semibold text-zinc-50">
                Explore Ecosystem
              </h2>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Browse our linked Shopify commerce portal and sister divisions under GLOBAL ELITE 1M TEAM.
              </p>
            </div>

            <div className="divide-y divide-white/[0.08]">
              {safeShopUrl && (
                <a
                  href={safeShopUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-4 flex items-center justify-between gap-4 group"
                >
                  <div>
                    <p className="text-sm font-semibold text-primary inline-flex items-center gap-1.5">
                      <ShoppingBag className="w-3.5 h-3.5" />
                      Official Shopify Storefront
                    </p>
                    <p className="text-xs text-zinc-500">Pre-launch digital retail portal</p>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-primary shrink-0" />
                </a>
              )}

              <Link
                to="/elite-soft-drink"
                className="py-4 flex items-center justify-between gap-4 group"
              >
                <div>
                  <p className="text-sm font-semibold text-zinc-100 group-hover:text-primary transition-colors">
                    ELITE SOFT DRINKS
                  </p>
                  <p className="text-xs text-zinc-500">Silver &amp; Emerald Reserve editions</p>
                </div>
                <ArrowRight className="w-4 h-4 text-zinc-500 group-hover:text-primary shrink-0 transition-colors" />
              </Link>

              <Link
                to="/elite-smart-online"
                className="py-4 flex items-center justify-between gap-4 group"
              >
                <div>
                  <p className="text-sm font-semibold text-zinc-100 group-hover:text-primary transition-colors">
                    ELITE 1M SMART ONLINE সলিউশন
                  </p>
                  <p className="text-xs text-zinc-500">Future project digital productivity OS</p>
                </div>
                <ArrowRight className="w-4 h-4 text-zinc-500 group-hover:text-primary shrink-0 transition-colors" />
              </Link>

              <Link
                to="/portfolio"
                className="py-4 flex items-center justify-between gap-4 group"
              >
                <div>
                  <p className="text-sm font-semibold text-zinc-100 group-hover:text-primary transition-colors">
                    Future Project Portfolio
                  </p>
                  <p className="text-xs text-zinc-500">All planned initiatives (2025–2030)</p>
                </div>
                <ArrowRight className="w-4 h-4 text-zinc-500 group-hover:text-primary shrink-0 transition-colors" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
