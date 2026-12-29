import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type MouseEvent as ReactMouseEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  MessageSquare,
  Pause,
  Play,
  Plus,
  Ruler,
  ShoppingBag,
} from "lucide-react";
import { Link } from "react-router-dom";
import { sanitizeHref } from "@/lib/utils";
import { usePageSeo } from "../hooks/usePageSeo";
import { useSiteConfig } from "../context/SiteContext";
import { useExecutiveChat } from "../context/ChatContext";
import { EASE_OUT_EXPO, SCROLL_VIEWPORT } from "../components/motion/MotionPrimitives";
import {
  BOUTIQUE_CORRIDORS,
  FASHION_DROPS,
  FASHION_FILTERS,
  FASHION_PHASES,
  MATERIAL_CRAFT_TABS,
  UK_SIZES,
  WIDTH_OPTIONS,
  type FashionFilterGroup,
} from "../data/fashionDrops";
import {
  ReservationBagDrawer,
  SizeGuideModal,
  type BagItem,
} from "../components/fashion/FashionDrawers";

import onyxGoldImg from "../assets/images/elite_fashion_onyx_gold_1797121266261.jpg";
import atelierCraftImg from "../assets/images/fashion_atelier_craft_1798197231848.jpg";
import campaignOnyxImg from "../assets/images/fashion_campaign_onyx_1798197231885.jpg";
import campaignStudioImg from "../assets/images/fashion_campaign_studio_1798197233841.jpg";
import flagshipBoutiqueImg from "../assets/images/fashion_flagship_boutique_1798197233970.jpg";

const BAG_STORAGE_KEY = "elite_fashion_bag_v1";
const AUTOPLAY_INTERVAL_MS = 5200;

function readInitialBag(): BagItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(BAG_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (entry): entry is BagItem =>
        Boolean(
          entry &&
            typeof entry.key === "string" &&
            typeof entry.dropId === "string" &&
            typeof entry.size === "string" &&
            (entry.width === "Standard" || entry.width === "Wide") &&
            typeof entry.quantity === "number" &&
            entry.quantity > 0
        )
    );
  } catch {
    return [];
  }
}

export default function EliteFashion() {
  usePageSeo({
    title: "ELITE 1M FASHION — Footwear & Apparel House (2020–2033) | GLOBAL ELITE 1M TEAM",
    description:
      "Explore ELITE 1M FASHION — an interactive luxury footwear and apparel capsule featuring Volt Racer, Ember High, Glacier One, Sakura Low, Dusk Trail, and Onyx Gold editions.",
    path: "/elite-fashion",
    image: onyxGoldImg,
  });

  const { config } = useSiteConfig();
  const { openChat } = useExecutiveChat();
  const prefersReducedMotion = useReducedMotion();

  const stageRef = useRef<HTMLElement | null>(null);
  const swipeStartX = useRef<number | null>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [selectedSize, setSelectedSize] = useState("UK 9");
  const [selectedWidth, setSelectedWidth] = useState<"Standard" | "Wide">("Standard");
  const [isAutoPlaying, setIsAutoPlaying] = useState(false);
  const [isStageHovered, setIsStageHovered] = useState(false);

  const [bagItems, setBagItems] = useState<BagItem[]>(() => readInitialBag());
  const [bagOpen, setBagOpen] = useState(false);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [justAddedKey, setJustAddedKey] = useState<string | null>(null);

  const [activeFilter, setActiveFilter] = useState<FashionFilterGroup>("all");
  const [activeMaterialId, setActiveMaterialId] = useState(MATERIAL_CRAFT_TABS[0].id);

  // 3D parallax motion values for hero centerpiece
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 160, damping: 24, mass: 0.5 });
  const smoothY = useSpring(pointerY, { stiffness: 160, damping: 24, mass: 0.5 });
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [7, -7]);
  const floatX = useTransform(smoothX, [-0.5, 0.5], [-14, 14]);
  const floatY = useTransform(smoothY, [-0.5, 0.5], [-8, 8]);

  const drop = FASHION_DROPS[activeIndex] || FASHION_DROPS[0];
  const safeShopUrl = sanitizeHref(config.shopUrl, "");
  const totalBagCount = useMemo(
    () => bagItems.reduce((sum, item) => sum + item.quantity, 0),
    [bagItems]
  );

  const filteredDrops = useMemo(() => {
    if (activeFilter === "all") return FASHION_DROPS;
    return FASHION_DROPS.filter((item) => item.filterGroup === activeFilter);
  }, [activeFilter]);

  const activeMaterial = useMemo(
    () => MATERIAL_CRAFT_TABS.find((tab) => tab.id === activeMaterialId) || MATERIAL_CRAFT_TABS[0],
    [activeMaterialId]
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(BAG_STORAGE_KEY, JSON.stringify(bagItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [bagItems]);

  useEffect(() => {
    if (!justAddedKey) return;
    const timer = window.setTimeout(() => setJustAddedKey(null), 2000);
    return () => window.clearTimeout(timer);
  }, [justAddedKey]);

  const selectDrop = (nextIndex: number, scrollToStage = false) => {
    const normalized = (nextIndex + FASHION_DROPS.length) % FASHION_DROPS.length;
    setDirection(normalized >= activeIndex ? 1 : -1);
    setActiveIndex(normalized);
    if (scrollToStage && stageRef.current) {
      stageRef.current.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
    }
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (bagOpen || sizeGuideOpen) return;
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA")) return;

      if (e.key === "ArrowRight") {
        setDirection(1);
        setActiveIndex((prev) => (prev + 1) % FASHION_DROPS.length);
      } else if (e.key === "ArrowLeft") {
        setDirection(-1);
        setActiveIndex((prev) => (prev - 1 + FASHION_DROPS.length) % FASHION_DROPS.length);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [bagOpen, sizeGuideOpen]);

  useEffect(() => {
    if (!isAutoPlaying || isStageHovered || bagOpen || sizeGuideOpen || prefersReducedMotion) {
      return;
    }
    const interval = window.setInterval(() => {
      setDirection(1);
      setActiveIndex((prev) => (prev + 1) % FASHION_DROPS.length);
    }, AUTOPLAY_INTERVAL_MS);
    return () => window.clearInterval(interval);
  }, [isAutoPlaying, isStageHovered, bagOpen, sizeGuideOpen, prefersReducedMotion]);

  const addToBag = (dropId: string, size: string, width: "Standard" | "Wide") => {
    const key = `${dropId}-${size}-${width}`;
    setBagItems((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { key, dropId, size, width, quantity: 1 }];
    });
    setJustAddedKey(key);
  };

  const handleUpdateBagQty = (key: string, delta: number) => {
    setBagItems((prev) =>
      prev
        .map((item) => (item.key === key ? { ...item, quantity: item.quantity + delta } : item))
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveBagItem = (key: string) => {
    setBagItems((prev) => prev.filter((item) => item.key !== key));
  };

  const handleClearBag = () => {
    setBagItems([]);
  };

  const handleStageMouseMove = (e: ReactMouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    pointerX.set(x);
    pointerY.set(y);
  };

  const handleStageMouseLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const handlePointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    swipeStartX.current = e.clientX;
  };

  const handlePointerUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (swipeStartX.current === null) return;
    const deltaX = e.clientX - swipeStartX.current;
    swipeStartX.current = null;
    if (Math.abs(deltaX) > 48) {
      selectDrop(deltaX < 0 ? activeIndex + 1 : activeIndex - 1);
    }
  };

  const currentSelectionKey = `${drop.id}-${selectedSize}-${selectedWidth}`;
  const isCurrentJustAdded = justAddedKey === currentSelectionKey;

  const isMidTone = drop.id === "dusk-trail";
  const mutedTextClass = drop.isLight
    ? "text-zinc-800"
    : isMidTone
    ? "text-zinc-200"
    : "text-zinc-400";
  const bodyTextClass = drop.isLight
    ? "text-zinc-900"
    : isMidTone
    ? "text-zinc-100"
    : "text-zinc-300";
  const primaryTextClass = drop.isLight ? "text-zinc-950" : "text-zinc-50";
  const borderHairlineClass = drop.isLight ? "border-zinc-900/18" : "border-white/[0.14]";
  const panelSurfaceClass = drop.isLight
    ? "bg-white/92 border-zinc-900/14 text-zinc-950 shadow-xl shadow-black/[0.08]"
    : isMidTone
    ? "bg-[#191f26]/82 border-white/[0.16] text-zinc-50 shadow-2xl shadow-black/45"
    : "bg-black/55 border-white/[0.12] text-zinc-50 shadow-2xl shadow-black/50";
  const secondaryBtnClass = drop.isLight
    ? "border-zinc-900/22 text-zinc-900 hover:border-zinc-900/55 hover:bg-zinc-900/[0.05]"
    : "border-white/20 text-zinc-100 hover:border-white/45 hover:bg-white/[0.06]";

  return (
    <div
      className="relative w-full transition-colors duration-500 overflow-x-clip"
      style={{ backgroundColor: drop.bgHex }}
    >
      {/* Dynamic Atmospheric Stage Spotlight */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[110vh] transition-opacity duration-500 z-0"
        aria-hidden="true"
        style={{
          background: `radial-gradient(ellipse 65% 55% at 50% 42%, ${drop.glowRgba} 0%, transparent 68%)`,
        }}
      />

      {/* 1. Interactive Full-Viewport Capsule Showcase Stage */}
      <section
        ref={stageRef}
        onMouseEnter={() => setIsStageHovered(true)}
        onMouseLeave={() => setIsStageHovered(false)}
        className="relative z-10 min-h-[calc(100vh-4rem)] max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 pt-6 pb-10 flex flex-col justify-between gap-6 scroll-mt-16"
      >
        {/* Top Utility Rail */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/portfolio"
            className={`inline-flex items-center gap-2 text-xs font-medium transition-colors min-h-[40px] whitespace-nowrap shrink-0 ${
              drop.isLight
                ? "text-zinc-800 hover:text-zinc-950"
                : "text-zinc-200 hover:text-white"
            }`}
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Portfolio
          </Link>

          <div className={`hidden sm:flex items-center gap-2.5 text-xs ${mutedTextClass}`}>
            <span className="font-semibold tracking-[0.16em]" style={{ color: drop.accentHex }}>
              ELITE 1M FASHION
            </span>
            <span aria-hidden="true">·</span>
            <span>Est. 2020</span>
            <span aria-hidden="true">·</span>
            <span>Full Launch 2033</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">
              {drop.code} / {String(FASHION_DROPS.length).padStart(2, "0")}
            </span>
          </div>

          <button
            type="button"
            onClick={() => setBagOpen(true)}
            className={`inline-flex items-center gap-2 h-10 px-4 rounded-xl border text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${secondaryBtnClass}`}
          >
            <ShoppingBag className="w-3.5 h-3.5 shrink-0" />
            <span>Bag</span>
            <span
              className="font-mono text-[11px] tabular-nums px-1.5 py-0.5 rounded-md min-w-[20px] text-center"
              style={{
                backgroundColor: totalBagCount > 0 ? drop.accentHex : "transparent",
                color: totalBagCount > 0 ? drop.accentTextHex : "inherit",
              }}
            >
              {totalBagCount}
            </span>
          </button>
        </div>

        {/* Main 3-Column Interactive Showcase */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-6 items-center my-auto py-2">
          {/* Left Column: Edition Identity, Narrative & Precision Metrics */}
          <div className="lg:col-span-3 space-y-5 order-2 lg:order-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={drop.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.34, ease: EASE_OUT_EXPO }}
                className="space-y-4"
              >
                <div className={`flex items-center gap-2 text-xs ${mutedTextClass}`}>
                  <span>{drop.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{drop.editionNote}</span>
                </div>

                <h1
                  className={`font-heading font-bold tracking-tight leading-[0.94] ${primaryTextClass}`}
                  style={{ fontSize: "clamp(2.5rem, 4vw, 3.75rem)" }}
                >
                  <span className="block">{drop.titleTop}</span>
                  <span className="block" style={{ color: drop.accentHex }}>
                    {drop.titleBottom}
                  </span>
                </h1>

                <p className={`text-sm leading-relaxed max-w-sm ${bodyTextClass}`}>
                  {drop.description}
                </p>

                {/* Crisp Unboxed Spec Row */}
                <div
                  className={`grid grid-cols-2 gap-4 pt-3 border-t ${borderHairlineClass} text-xs`}
                >
                  <div>
                    <p className={`text-[11px] ${mutedTextClass}`}>Weight</p>
                    <p className={`font-mono font-semibold tabular-nums mt-0.5 ${primaryTextClass}`}>
                      {drop.specs.weight}
                    </p>
                  </div>
                  <div>
                    <p className={`text-[11px] ${mutedTextClass}`}>Heel-Toe Drop</p>
                    <p className={`font-mono font-semibold tabular-nums mt-0.5 ${primaryTextClass}`}>
                      {drop.specs.soleDrop}
                    </p>
                  </div>
                </div>

                <div
                  className={`pt-4 border-t ${borderHairlineClass} flex items-end justify-between gap-4`}
                >
                  <div>
                    <p className={`text-[11px] ${mutedTextClass}`}>Projected Retail</p>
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
                      className={`w-10 h-10 rounded-full border flex items-center justify-center transition-colors cursor-pointer ${secondaryBtnClass}`}
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => selectDrop(activeIndex + 1)}
                      aria-label="Next footwear edition"
                      className={`w-10 h-10 rounded-full border flex items-center justify-center transition-colors cursor-pointer ${secondaryBtnClass}`}
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Center Column: Interactive 3D Parallax & Swipe Turntable */}
          <div
            onMouseMove={handleStageMouseMove}
            onMouseLeave={handleStageMouseLeave}
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
            className="lg:col-span-6 relative flex flex-col items-center justify-center order-1 lg:order-2 min-h-[280px] sm:min-h-[380px] lg:min-h-[460px] select-none touch-pan-y cursor-grab active:cursor-grabbing"
            style={{ perspective: 1100 }}
          >
            {/* Precision Orbital Ring Accent (Compositor Transform Only) */}
            <div
              className="pointer-events-none absolute w-[250px] h-[250px] sm:w-[360px] sm:h-[360px] lg:w-[410px] lg:h-[410px] rounded-full border transition-colors duration-500 animate-orbit-slow"
              style={{
                borderColor: drop.isLight ? "rgba(15,23,42,0.12)" : "rgba(255,255,255,0.08)",
                borderStyle: "dashed",
              }}
              aria-hidden="true"
            />

            {/* Ambient Stage Halo */}
            <div
              className="pointer-events-none absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full blur-3xl opacity-40 transition-colors duration-500"
              style={{ backgroundColor: drop.glowRgba }}
              aria-hidden="true"
            />

            {/* Outer 3D Parallax Wrapper (Isolated from AnimatePresence x/rotate) */}
            <motion.div
              style={
                prefersReducedMotion
                  ? undefined
                  : {
                      rotateX,
                      rotateY,
                      x: floatX,
                      y: floatY,
                      transformStyle: "preserve-3d",
                    }
              }
              className="relative w-full max-w-[600px] aspect-[4/3] flex items-center justify-center"
            >
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={drop.id}
                  custom={direction}
                  initial={{ opacity: 0, x: direction * 46, scale: 0.94, rotate: direction * -3 }}
                  animate={{ opacity: 1, x: 0, scale: 1, rotate: 0 }}
                  exit={{ opacity: 0, x: direction * -46, scale: 0.94, rotate: direction * 3 }}
                  transition={{ duration: 0.42, ease: EASE_OUT_EXPO }}
                  className="relative w-full h-full flex items-center justify-center"
                >
                  <img
                    src={drop.image}
                    alt={`${drop.fullName} — ELITE 1M FASHION silhouette`}
                    draggable={false}
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain pointer-events-none"
                    style={{
                      maskImage:
                        "radial-gradient(ellipse 96% 92% at 50% 50%, #000 72%, transparent 100%)",
                      WebkitMaskImage:
                        "radial-gradient(ellipse 96% 92% at 50% 50%, #000 72%, transparent 100%)",
                    }}
                  />
                </motion.div>
              </AnimatePresence>
            </motion.div>

            {/* Single-Line Material Metadata Below Turntable */}
            <p className={`mt-3 text-xs text-center ${mutedTextClass}`}>
              {drop.specs.upper} · {drop.specs.outsole}
            </p>
          </div>

          {/* Right Column: Contiguous Pick Your Pair Configurator */}
          <div className="lg:col-span-3 order-3">
            <div
              className={`rounded-2xl border backdrop-blur-xl p-5 sm:p-6 space-y-5 transition-colors duration-500 ${panelSurfaceClass}`}
            >
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-heading text-xs font-bold uppercase tracking-[0.16em]">
                  Pick Your Pair
                </h2>
                <span className={`font-mono text-[11px] tabular-nums ${mutedTextClass}`}>
                  Drop {drop.code}
                </span>
              </div>

              {/* UK Size Matrix + Size Guide Trigger */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className={mutedTextClass}>UK Size · {selectedSize}</span>
                  <button
                    type="button"
                    onClick={() => setSizeGuideOpen(true)}
                    className={`inline-flex items-center gap-1 text-[11px] font-medium underline underline-offset-4 cursor-pointer whitespace-nowrap ${
                      drop.isLight
                        ? "text-zinc-700 hover:text-zinc-950"
                        : "text-zinc-300 hover:text-white"
                    }`}
                  >
                    <Ruler className="w-3 h-3" />
                    Size Guide
                  </button>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {UK_SIZES.map((size) => {
                    const active = selectedSize === size;
                    return (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setSelectedSize(size)}
                        className={`min-h-[40px] px-2 rounded-lg border font-mono text-xs font-semibold tabular-nums transition-all cursor-pointer whitespace-nowrap ${
                          active
                            ? "border-transparent shadow-sm"
                            : drop.isLight
                            ? "border-zinc-900/15 bg-white/70 text-zinc-800 hover:border-zinc-900/40"
                            : "border-white/15 bg-white/[0.04] text-zinc-200 hover:border-white/35"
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

              {/* Fit / Width Segmented Control */}
              <div className="space-y-2">
                <span className={`text-xs block ${mutedTextClass}`}>Fit Width</span>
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
                        onClick={() => setSelectedWidth(width)}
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

              {/* Summary Line */}
              <div
                className={`pt-3 border-t ${borderHairlineClass} flex items-center justify-between text-xs`}
              >
                <span className={mutedTextClass}>Pre-Launch Estimate</span>
                <span className="font-mono font-semibold tabular-nums">{drop.price}</span>
              </div>

              {/* Primary Add to Reservation Bag Action */}
              <div className="space-y-2.5">
                <button
                  type="button"
                  onClick={() => addToBag(drop.id, selectedSize, selectedWidth)}
                  className="w-full h-11 px-4 rounded-xl text-xs font-bold tracking-wide transition-all cursor-pointer flex items-center justify-center gap-2 whitespace-nowrap active:scale-[0.99]"
                  style={{
                    backgroundColor: drop.accentHex,
                    color: drop.accentTextHex,
                  }}
                >
                  {isCurrentJustAdded ? (
                    <>
                      <Check className="w-4 h-4" />
                      Added to Bag
                    </>
                  ) : (
                    <>
                      <Plus className="w-4 h-4" />
                      Add to Reservation Bag
                    </>
                  )}
                </button>

                {totalBagCount > 0 && (
                  <button
                    type="button"
                    onClick={() => setBagOpen(true)}
                    className={`w-full h-9 text-[11px] font-medium underline underline-offset-4 cursor-pointer whitespace-nowrap ${bodyTextClass}`}
                  >
                    View Reservation Bag ({totalBagCount}{" "}
                    {totalBagCount === 1 ? "pair" : "pairs"})
                  </button>
                )}

                <div className="grid grid-cols-2 gap-2 pt-1">
                  {safeShopUrl ? (
                    <a
                      href={safeShopUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`h-10 px-3 rounded-lg border text-[11px] font-semibold flex items-center justify-center gap-1 transition-colors whitespace-nowrap ${secondaryBtnClass}`}
                    >
                      <ShoppingBag className="w-3 h-3 shrink-0" />
                      Store
                      <ArrowUpRight className="w-3 h-3 shrink-0" />
                    </a>
                  ) : (
                    <Link
                      to="/portfolio"
                      className={`h-10 px-3 rounded-lg border text-[11px] font-semibold flex items-center justify-center gap-1 transition-colors whitespace-nowrap ${secondaryBtnClass}`}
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
                    className={`h-10 px-3 rounded-lg border text-[11px] font-semibold flex items-center justify-center gap-1 transition-colors cursor-pointer whitespace-nowrap ${secondaryBtnClass}`}
                  >
                    <MessageSquare className="w-3 h-3 shrink-0" style={{ color: drop.accentHex }} />
                    Ask Brief
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Pair Switcher Dock + Auto-Cycle Reel Toggle */}
        <div className="pt-2 flex flex-col items-center gap-3">
          <div
            className={`inline-flex items-center gap-2 p-2.5 rounded-2xl border backdrop-blur-xl max-w-full overflow-x-auto ${
              drop.isLight
                ? "bg-white/88 border-zinc-900/14 shadow-lg shadow-black/[0.06]"
                : "bg-black/60 border-white/14 shadow-xl shadow-black/50"
            }`}
            role="tablist"
            aria-label="Select ELITE 1M FASHION edition"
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
                  className={`relative w-11 h-11 sm:w-12 sm:h-12 rounded-xl overflow-hidden transition-transform cursor-pointer shrink-0 border-2 ${
                    isSelected
                      ? "scale-105 shadow-md"
                      : "opacity-65 hover:opacity-100 border-transparent"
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

            <div
              className={`w-px h-7 mx-0.5 shrink-0 ${
                drop.isLight ? "bg-zinc-900/12" : "bg-white/15"
              }`}
              aria-hidden="true"
            />

            <button
              type="button"
              onClick={() => setIsAutoPlaying((prev) => !prev)}
              aria-label={isAutoPlaying ? "Pause edition showcase" : "Auto-play edition showcase"}
              className={`w-11 h-11 sm:w-12 sm:h-12 rounded-xl border flex items-center justify-center transition-colors cursor-pointer shrink-0 ${secondaryBtnClass}`}
            >
              {isAutoPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
            </button>
          </div>

          <p className={`text-[11px] ${mutedTextClass}`}>
            {drop.fullName} · Swipe stage, press arrow keys, or choose any colorway above
          </p>
        </div>
      </section>

      {/* Smooth Atmospheric Bridge Into Obsidian Collection Grid */}
      <div
        className="relative z-10 h-16 -mt-4 pointer-events-none"
        aria-hidden="true"
        style={{
          background: "linear-gradient(to bottom, transparent 0%, #050507 100%)",
        }}
      />

      {/* 2. Featured 6-Drop Capsule Lookbook Grid */}
      <section className="relative z-10 bg-[#050507] py-16 lg:py-24 px-4 sm:px-6 lg:px-10">
        <div className="max-w-[1320px] mx-auto space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <p className="text-xs font-medium tracking-[0.2em] uppercase text-primary">
                Complete Capsule · 06 Editions
              </p>
              <h2 className="font-heading text-3xl sm:text-4xl font-semibold text-zinc-50 tracking-tight">
                The Footwear Collection
              </h2>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Explore every prototype silhouette side by side. Filter by discipline, inspect on
                the stage above, or add directly to your reservation bag.
              </p>
            </div>

            <div
              className="inline-flex items-center gap-1 p-1 rounded-xl bg-white/[0.04] border border-white/[0.08] overflow-x-auto max-w-full"
              role="tablist"
              aria-label="Filter footwear collection"
            >
              {FASHION_FILTERS.map((filter) => {
                const isActive = activeFilter === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(filter.id)}
                    className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[36px] ${
                      isActive
                        ? "bg-primary text-primary-foreground font-semibold"
                        : "text-zinc-400 hover:text-zinc-100"
                    }`}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            key={activeFilter}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
          >
            {filteredDrops.map((item) => {
              const globalIdx = FASHION_DROPS.findIndex((d) => d.id === item.id);
              const quickKey = `${item.id}-${selectedSize}-${selectedWidth}`;
              const isQuickAdded = justAddedKey === quickKey;
              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.32, ease: EASE_OUT_EXPO }}
                  className="group rounded-2xl border border-white/[0.08] bg-[#0b0b10] overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-0.5 hover:border-white/20"
                >
                  <button
                    type="button"
                    onClick={() => selectDrop(globalIdx, true)}
                    className="relative aspect-[4/3] w-full overflow-hidden cursor-pointer block"
                    style={{ backgroundColor: item.swatchBg }}
                    aria-label={`Inspect ${item.fullName} on interactive stage`}
                  >
                    <img
                      src={item.image}
                      alt={`${item.fullName} — ${item.category}`}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </button>

                  <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2 text-xs text-zinc-400">
                        <span>{item.category}</span>
                        <span className="font-mono tabular-nums">Drop {item.code}</span>
                      </div>

                      <div className="flex items-baseline justify-between gap-3">
                        <h3 className="font-heading text-lg font-semibold text-zinc-50">
                          {item.fullName}
                        </h3>
                        <p className="font-mono text-sm font-semibold text-zinc-100 tabular-nums shrink-0">
                          {item.price}
                        </p>
                      </div>

                      <p className="text-xs text-zinc-400 leading-relaxed">{item.materialSpec}</p>
                    </div>

                    <div className="flex items-center gap-2.5 pt-4 border-t border-white/[0.08]">
                      <button
                        type="button"
                        onClick={() => selectDrop(globalIdx, true)}
                        className="flex-1 h-10 px-3 rounded-lg border border-white/12 text-xs font-medium text-zinc-200 hover:border-white/35 hover:text-white transition-colors cursor-pointer whitespace-nowrap"
                      >
                        View on Stage
                      </button>
                      <button
                        type="button"
                        onClick={() => addToBag(item.id, selectedSize, selectedWidth)}
                        className="h-10 px-4 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap inline-flex items-center gap-1.5"
                        style={{
                          backgroundColor: isQuickAdded ? "#e2be53" : "rgba(255,255,255,0.08)",
                          color: isQuickAdded ? "#09090b" : "#f4f4f5",
                        }}
                      >
                        {isQuickAdded ? (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            Added
                          </>
                        ) : (
                          <>
                            <Plus className="w-3.5 h-3.5" />
                            Quick Add
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Apparel Campaign Lookbook Split */}
      <section className="relative z-10 bg-[#08080c] border-t border-white/[0.08] py-20 lg:py-24 px-4 sm:px-6 lg:px-10">
        <div className="max-w-[1320px] mx-auto space-y-12">
          <div className="max-w-2xl space-y-2.5">
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-primary">
              Ready-to-Wear Direction
            </p>
            <h2 className="font-heading text-3xl sm:text-4xl font-semibold text-zinc-50 tracking-tight">
              Tailored Apparel Built Around Every Silhouette
            </h2>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Beyond footwear, ELITE 1M FASHION pairs heavyweight jersey knitwear, technical weather
              shells, and architectural trousers engineered for calm everyday authority.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 items-stretch">
            <motion.figure
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={SCROLL_VIEWPORT}
              transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
              className="rounded-2xl border border-white/[0.08] bg-[#0c0c12] overflow-hidden flex flex-col"
            >
              <div className="aspect-[3/4] w-full overflow-hidden bg-[#111116]">
                <img
                  src={campaignOnyxImg}
                  alt="ELITE 1M FASHION obsidian heavyweight hoodie and tailored trousers paired with Onyx Gold sneakers"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="p-6 flex items-end justify-between gap-4 mt-auto">
                <div className="space-y-1">
                  <p className="text-[11px] uppercase tracking-[0.16em] text-primary">
                    Look 01 · Obsidian Reserve
                  </p>
                  <p className="font-heading text-lg font-semibold text-zinc-50">
                    Heavyweight Fleece &amp; Onyx Gold
                  </p>
                  <p className="text-xs text-zinc-400">
                    Structured 480 gsm loopback cotton hoodie with wide technical drape.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => selectDrop(5, true)}
                  className="h-10 px-4 rounded-lg border border-white/15 text-xs font-medium text-zinc-100 hover:border-primary hover:text-primary transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Inspect Pair
                </button>
              </figcaption>
            </motion.figure>

            <motion.figure
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={SCROLL_VIEWPORT}
              transition={{ duration: 0.55, delay: 0.08, ease: EASE_OUT_EXPO }}
              className="rounded-2xl border border-white/[0.08] bg-[#0c0c12] overflow-hidden flex flex-col"
            >
              <div className="aspect-[3/4] w-full overflow-hidden bg-[#14171d]">
                <img
                  src={campaignStudioImg}
                  alt="ELITE 1M FASHION glacier white technical shell layered over knitwear with Glacier One sneakers"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="p-6 flex items-end justify-between gap-4 mt-auto">
                <div className="space-y-1">
                  <p className="text-[11px] uppercase tracking-[0.16em] text-primary">
                    Look 02 · Architectural Studio
                  </p>
                  <p className="font-heading text-lg font-semibold text-zinc-50">
                    Glacier Shell &amp; Court Low
                  </p>
                  <p className="text-xs text-zinc-400">
                    Seam-sealed matte shell layered over heavy ribbed knit and Glacier One.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => selectDrop(2, true)}
                  className="h-10 px-4 rounded-lg border border-white/15 text-xs font-medium text-zinc-100 hover:border-primary hover:text-primary transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Inspect Pair
                </button>
              </figcaption>
            </motion.figure>
          </div>
        </div>
      </section>

      {/* 4. Material & Craft Atelier */}
      <section className="relative z-10 bg-[#050507] border-t border-white/[0.08] py-20 lg:py-24 px-4 sm:px-6 lg:px-10">
        <div className="max-w-[1320px] mx-auto grid lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-7 rounded-2xl overflow-hidden border border-white/[0.08] bg-[#0b0b10]">
            <img
              src={atelierCraftImg}
              alt="ELITE 1M FASHION footwear craftsmanship table with calfskin leather, brushed gold eyelets, and wooden shoe last"
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className="w-full h-full min-h-[300px] object-cover aspect-[16/9] lg:aspect-auto"
            />
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            <div className="space-y-5">
              <div className="space-y-2">
                <p className="text-xs font-medium tracking-[0.2em] uppercase text-primary">
                  Material Atelier
                </p>
                <h2 className="font-heading text-3xl font-semibold text-zinc-50 tracking-tight">
                  Designed to Outlast Seasonal Trends
                </h2>
              </div>

              <div
                className="flex flex-wrap gap-2 border-b border-white/[0.08] pb-3"
                role="tablist"
                aria-label="Inspect material specifications"
              >
                {MATERIAL_CRAFT_TABS.map((tab) => {
                  const isActive = tab.id === activeMaterialId;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveMaterialId(tab.id)}
                      className={`px-3 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap cursor-pointer min-h-[38px] ${
                        isActive
                          ? "bg-primary/15 text-primary border border-primary/35"
                          : "text-zinc-400 hover:text-zinc-100 border border-transparent"
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeMaterial.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
                  className="space-y-5"
                >
                  <div className="space-y-2">
                    <h3 className="font-heading text-xl font-semibold text-zinc-100">
                      {activeMaterial.headline}
                    </h3>
                    <p className="text-sm text-zinc-400 leading-relaxed">
                      {activeMaterial.summary}
                    </p>
                  </div>

                  <dl className="divide-y divide-white/[0.08] border-t border-white/[0.08]">
                    {activeMaterial.highlights.map((row) => (
                      <div
                        key={row.label}
                        className="py-3.5 flex items-baseline justify-between gap-4 text-xs"
                      >
                        <dt className="text-zinc-400">{row.label}</dt>
                        <dd className="text-zinc-100 font-medium text-right tabular-nums">
                          {row.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => setSizeGuideOpen(true)}
                className="inline-flex items-center gap-2 h-11 px-5 rounded-xl border border-white/15 text-xs font-semibold text-zinc-100 hover:border-primary hover:text-primary transition-colors cursor-pointer whitespace-nowrap"
              >
                <Ruler className="w-3.5 h-3.5" />
                Open Footwear Size &amp; Last Guide
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Flagship Boutique Vision & 2020–2033 Launch Roadmap */}
      <section className="relative z-10 bg-[#07070a] border-t border-white/[0.08] py-20 lg:py-24 px-4 sm:px-6 lg:px-10">
        <div className="max-w-[1320px] mx-auto space-y-12">
          {/* Panoramic Flagship Concept */}
          <div className="relative rounded-2xl overflow-hidden border border-white/[0.08] bg-[#0b0b10]">
            <img
              src={flagshipBoutiqueImg}
              alt="ELITE 1M FASHION Vision 2033 flagship boutique interior with obsidian and travertine plinths"
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className="w-full h-[320px] sm:h-[420px] lg:h-[480px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <p className="text-xs font-medium tracking-[0.2em] uppercase text-primary">
                  Vision 2033 · Global Flagship Concept
                </p>
                <h2 className="font-heading text-2xl sm:text-4xl font-semibold text-white tracking-tight">
                  From Atelier Concept to International Showrooms
                </h2>
              </div>
              <p className="text-xs text-zinc-300 max-w-sm leading-relaxed">
                Planned presence: {BOUTIQUE_CORRIDORS.join(" · ")}.
              </p>
            </div>
          </div>

          {/* 2020–2033 Roadmap & Connected Ventures */}
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 rounded-2xl border border-white/[0.08] bg-[#0b0b10] p-7 sm:p-9 space-y-6">
              <div className="space-y-1.5">
                <p className="text-xs font-medium tracking-[0.2em] uppercase text-primary">
                  Brand Chronology · 2020 – 2033
                </p>
                <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-zinc-50">
                  ELITE 1M FASHION Launch Roadmap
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
            </div>

            <div className="lg:col-span-5 rounded-2xl border border-white/[0.08] bg-[#0b0b10] p-7 sm:p-9 space-y-6">
              <div className="space-y-1.5">
                <p className="text-xs font-medium tracking-[0.2em] uppercase text-primary">
                  Connected Ventures
                </p>
                <h2 className="font-heading text-2xl font-semibold text-zinc-50">
                  Explore Brand House
                </h2>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  Discover our digital retail storefront and sister divisions under GLOBAL ELITE 1M
                  TEAM.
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
                      Brand House Portfolio
                    </p>
                    <p className="text-xs text-zinc-500">All divisions &amp; initiatives (2020–2033)</p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-zinc-500 group-hover:text-primary shrink-0 transition-colors" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Modals & Drawers */}
      <SizeGuideModal
        open={sizeGuideOpen}
        onClose={() => setSizeGuideOpen(false)}
        selectedSize={selectedSize}
        onSelectSize={(size) => setSelectedSize(size)}
      />

      <ReservationBagDrawer
        open={bagOpen}
        onClose={() => setBagOpen(false)}
        items={bagItems}
        onUpdateQty={handleUpdateBagQty}
        onRemove={handleRemoveBagItem}
        onClear={handleClearBag}
        onConsultAdvisor={(summary) => openChat(summary)}
      />
    </div>
  );
}
