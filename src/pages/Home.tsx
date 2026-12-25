import { useState, useEffect, useRef, type FormEvent } from "react";
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Mail,
  MessageSquare,
  Send,
  Quote,
  MapPin,
  ShoppingBag,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { sanitizeHref, sanitizeImageSrc } from "@/lib/utils";
import { usePageSeo } from "../hooks/usePageSeo";
import { getBrands, getTeam } from "../services/firebase";
import { Logo } from "@/components/ui/Logo";
import { useSiteConfig } from "../context/SiteContext";
import { useExecutiveChat } from "../context/ChatContext";
import {
  BRAND_SHOWCASE_SLIDES,
  DEFAULT_BRANDS,
  DEFAULT_PORTFOLIO,
  DEFAULT_TEAM,
  LOCAL_ASSETS,
  getMemberLocation,
  isFounderMember,
  normalizeTeamMembers,
} from "../lib/defaults";
import { MemberPortrait } from "../components/team/MemberPortrait";
import { MemberProfileModal } from "../components/team/MemberProfileModal";
import { ParticleSculpture, type ParticleShape } from "../components/motion/ParticleSculpture";
import { SpotlightCard } from "../components/motion/SpotlightCard";
import {
  EASE_OUT_EXPO,
  SCROLL_VIEWPORT,
  ArchitecturalDivider,
  InteractiveCapitalCurve,
  OrbitalCorridorMap,
  TextMaskReveal,
  WordStaggerReveal,
  KineticMarquee,
  MagneticWrap,
  ParallaxFrame,
} from "../components/motion/MotionPrimitives";

const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const fadeUpItem = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: EASE_OUT_EXPO },
  },
};

const scaleRevealItem = {
  hidden: { opacity: 0, y: 28, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.7, ease: EASE_OUT_EXPO },
  },
};

interface CapabilityItem {
  num: string;
  title: string;
  category: string;
  shape: ParticleShape;
  summary: string;
  pillars: string[];
}

const CAPABILITIES: CapabilityItem[] = [
  {
    num: "01",
    title: "Brand Architecture",
    category: "Identity · Monogram · Systems",
    shape: "sphere",
    summary:
      "Designing a timeless visual language uniting every ELITE division under one recognizable standard built since 2020.",
    pillars: ["Visual Identity", "House Standards", "Long-Term Equity"],
  },
  {
    num: "02",
    title: "Digital Brand OS",
    category: "Platforms · Productivity",
    shape: "cube",
    summary:
      "Building smart scheduling, workflow, and flagship web platforms led by ELITE 1M SMART ONLINE সলিউশন.",
    pillars: ["Flagship Web", "Smart OS", "Global Scale"],
  },
  {
    num: "03",
    title: "Strategic Growth",
    category: "ELITE VENTURES · 2020–2033",
    shape: "chart",
    summary:
      "Coordinating intellectual property, retail partnerships, and phased market readiness toward our 2033 full launch.",
    pillars: ["Brand Holdings", "IP Stewardship", "Launch Readiness"],
  },
  {
    num: "04",
    title: "Beverage Craft",
    category: "Elite Soft Drink · R&D",
    shape: "helix",
    summary:
      "Formulating crisp signature editions—Silver Reserve and Emerald Lime Reserve—for iconic global shelf presence.",
    pillars: ["Formulation", "Metallic Packaging", "Distribution"],
  },
  {
    num: "05",
    title: "Footwear & Apparel",
    category: "ELITE 1M FASHION · Drops",
    shape: "diamonds",
    summary:
      "Curating six sculptural sneaker silhouettes and contemporary apparel engineered for discerning modern audiences.",
    pillars: ["Design Drops", "Material Craft", "Direct Retail"],
  },
  {
    num: "06",
    title: "Executive Advisory",
    category: "Brand Direction · Intelligence",
    shape: "constellation",
    summary:
      "Guiding our multi-region leadership with clear roadmaps, scenario reviews, and dedicated brand advisor support.",
    pillars: ["Roadmap Clarity", "Global Sync", "Advisor Chat"],
  },
];

export default function Home() {
  usePageSeo({
    title: "GLOBAL ELITE 1M TEAM | Global Brand House (2020–2033)",
    description:
      "Begun in 2020 by Founder & Brand Architect MD JOY HOSSEN — building ELITE 1M FASHION, Elite Soft Drink, ELITE 1M SMART ONLINE সলিউশন, and ELITE VENTURES for full global launch in 2033.",
    path: "/",
    image: LOCAL_ASSETS.founderPortrait,
  });

  const navigate = useNavigate();
  const { config } = useSiteConfig();
  const { openChat } = useExecutiveChat();
  const [brands, setBrands] = useState<any[]>(DEFAULT_BRANDS);
  const [teamMembers, setTeamMembers] = useState<any[]>(normalizeTeamMembers(DEFAULT_TEAM));
  const [activeCapIndex, setActiveCapIndex] = useState(0);
  const [activeVentureIndex, setActiveVentureIndex] = useState(0);
  const [activeStoryIndex, setActiveStoryIndex] = useState(0);
  const [selectedMember, setSelectedMember] = useState<any | null>(null);
  const [inlinePrompt, setInlinePrompt] = useState("");

  const heroRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress: heroScrollProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const smoothHeroProgress = useSpring(heroScrollProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });
  const heroSphereY = useTransform(smoothHeroProgress, [0, 1], [0, 84]);
  const heroSphereScale = useTransform(smoothHeroProgress, [0, 1], [1, 1.08]);
  const heroSphereOpacity = useTransform(smoothHeroProgress, [0, 0.85], [1, 0.2]);

  useEffect(() => {
    getBrands().then((data) => {
      if (data && data.length > 0) {
        const normalized = data.map((b: any) => {
          const nameLower = String(b?.name || "").toLowerCase();
          if (b?.id === "brand-1" || /elite\s*soft\s*drink/.test(nameLower)) {
            return {
              ...b,
              name: "Elite Soft Drink",
              tagline: "Signature Beverage Division · R&D",
              image: LOCAL_ASSETS.eliteSoftDrinkHero,
              desc: DEFAULT_BRANDS[0].desc,
            };
          }
          if (b?.id === "brand-2" || nameLower.includes("funder") || nameLower.includes("venture")) {
            return {
              ...b,
              name: "ELITE VENTURES",
              tagline: "Brand Holdings & Strategic Growth",
              image: LOCAL_ASSETS.eliteVentures,
              link: "/portfolio",
              desc: DEFAULT_BRANDS[1].desc,
            };
          }
          if (b?.id === "brand-3" || /elite.*fashion/.test(nameLower)) {
            return {
              ...b,
              name: "ELITE 1M FASHION",
              tagline: "Footwear & Contemporary Apparel",
              image: LOCAL_ASSETS.eliteFashionHero,
              desc: DEFAULT_BRANDS[2].desc,
            };
          }
          if (b?.id === "brand-4" || /smart\s*online/.test(nameLower)) {
            return {
              ...b,
              tagline: "Digital Workspace & Smart OS",
              image: LOCAL_ASSETS.eliteSmartOnlineHero,
              desc: DEFAULT_BRANDS[3].desc,
            };
          }
          return b;
        });
        const existingIds = new Set(normalized.map((b: any) => b.id));
        const missingDefaults = DEFAULT_BRANDS.filter((d) => !existingIds.has(d.id));
        setBrands(
          [...normalized, ...missingDefaults].sort(
            (a: any, b: any) => (Number(a.order) || 99) - (Number(b.order) || 99)
          )
        );
      }
    });
    getTeam().then((data) => {
      if (data && data.length > 0) {
        setTeamMembers(normalizeTeamMembers(data));
      } else {
        setTeamMembers(normalizeTeamMembers(DEFAULT_TEAM));
      }
    });
  }, []);

  const activeCap = CAPABILITIES[activeCapIndex] || CAPABILITIES[0];
  const activeVenture = brands[activeVentureIndex] || brands[0] || DEFAULT_BRANDS[0];
  const activeStory = BRAND_SHOWCASE_SLIDES[activeStoryIndex] || BRAND_SHOWCASE_SLIDES[0];

  const handleInlineAsk = (e: FormEvent) => {
    e.preventDefault();
    if (!inlinePrompt.trim()) {
      openChat();
      return;
    }
    const query = inlinePrompt.trim();
    setInlinePrompt("");
    openChat(query);
  };

  const titleWords = (config.heroTitle || "Crafting An Icon").trim().split(/\s+/);
  const leadWords = titleWords.length > 1 ? titleWords.slice(0, -1).join(" ") : "";
  const accentWord = titleWords.length > 1 ? titleWords[titleWords.length - 1] : titleWords[0];
  const safeShopUrl = sanitizeHref(config.shopUrl, "");
  const shopHostLabel = (() => {
    if (!safeShopUrl) return "";
    try {
      return new URL(safeShopUrl).hostname;
    } catch {
      return "shop.globaleliteteam.site";
    }
  })();

  const currentYear = new Date().getFullYear();
  const yearsRemaining = Math.max(0, 2033 - currentYear);

  return (
    <div className="w-full overflow-x-clip">
      {/* 1. Full-Bleed Obsidian Brand House Hero */}
      <section
        ref={heroRef}
        className="relative min-h-[calc(100vh-4rem)] flex flex-col justify-between bg-[#050507] overflow-hidden"
      >
        {/* Masked Architectural Grid & Ambient Illumination */}
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div
            className="absolute inset-0 architectural-grid opacity-85"
            style={{
              maskImage: "radial-gradient(ellipse 75% 70% at 55% 42%, #000 20%, transparent 100%)",
              WebkitMaskImage:
                "radial-gradient(ellipse 75% 70% at 55% 42%, #000 20%, transparent 100%)",
            }}
          />
          <div
            className="absolute inset-0 dot-matrix-bg opacity-35"
            style={{
              maskImage: "radial-gradient(ellipse 52% 52% at 72% 45%, #000 10%, transparent 85%)",
              WebkitMaskImage:
                "radial-gradient(ellipse 52% 52% at 72% 45%, #000 10%, transparent 85%)",
            }}
          />
          <div
            className="absolute -inset-1/4 animate-ambient-pan"
            style={{
              background:
                "radial-gradient(circle at 68% 42%, rgba(226, 190, 83, 0.19) 0%, transparent 45%), radial-gradient(circle at 20% 24%, rgba(148, 163, 184, 0.08) 0%, transparent 42%)",
            }}
          />
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#050507] to-transparent" />
        </div>

        {/* Interactive 3D Particle Sphere Stage */}
        <motion.div
          style={{ y: heroSphereY, scale: heroSphereScale, opacity: heroSphereOpacity }}
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.15, ease: EASE_OUT_EXPO }}
          className="relative lg:absolute lg:inset-y-0 lg:right-0 lg:w-[56%] h-[300px] sm:h-[380px] lg:h-full z-10"
        >
          <ParticleSculpture shape="sphere" interactive density={680} />
        </motion.div>

        {/* Main Hero Content */}
        <div className="relative z-20 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-6 lg:pt-24 pb-10 flex-1 flex flex-col justify-between pointer-events-none">
          <div className="max-w-2xl space-y-7">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
              className="flex items-center gap-3.5"
            >
              <Logo size="sm" />
              <span className="text-[11px] sm:text-xs font-medium tracking-[0.18em] uppercase text-zinc-300">
                GLOBAL ELITE 1M TEAM · EST. 2020 · LAUNCH 2033
              </span>
            </motion.div>

            <h1 className="font-heading text-4xl sm:text-6xl lg:text-[5.2rem] font-semibold tracking-[-0.035em] leading-[1.04] text-zinc-50">
              {leadWords && (
                <TextMaskReveal immediate delay={0.05} className="text-zinc-50">
                  {leadWords}
                </TextMaskReveal>
              )}
              <TextMaskReveal immediate delay={0.14} className="gold-gradient">
                {accentWord}
              </TextMaskReveal>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.22, ease: EASE_OUT_EXPO }}
              className="text-base sm:text-lg text-zinc-400 max-w-xl leading-relaxed"
            >
              {config.heroSubtitle}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.26, ease: EASE_OUT_EXPO }}
              className="text-xs font-medium tracking-[0.18em] uppercase text-primary/90"
            >
              ONE TEAM. ONE VISION. ONE GOAL. · CRAFT · INTEGRITY · LEGACY
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.3, ease: EASE_OUT_EXPO }}
              className="flex flex-wrap items-center gap-4 sm:gap-5 pt-2 pointer-events-auto"
            >
              <MagneticWrap>
                <Link
                  to="/portfolio"
                  className="inline-flex items-center gap-2.5 h-12 px-7 rounded-full bg-zinc-50 text-zinc-950 hover:bg-primary hover:text-zinc-950 text-sm font-semibold transition-all duration-200 hover:scale-[1.02]"
                >
                  Explore Brand Portfolio
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </MagneticWrap>

              <MagneticWrap strength={0.16}>
                <button
                  type="button"
                  onClick={() => openChat()}
                  className="inline-flex items-center gap-2 h-12 px-6 rounded-full border border-white/15 bg-white/[0.02] hover:border-primary/45 hover:text-primary text-sm font-medium text-zinc-200 transition-colors cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4" />
                  Ask Brand Advisor
                </button>
              </MagneticWrap>
            </motion.div>
          </div>

          {/* Hairline Bottom Heritage Rail */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.32, ease: EASE_OUT_EXPO }}
            className="mt-12 sm:mt-14 pt-8 border-t border-white/[0.08] flex flex-wrap items-end justify-between gap-8"
          >
            <div className="grid grid-cols-3 gap-6 sm:gap-12 w-full sm:w-auto">
              <div className="space-y-1">
                <p className="font-mono text-2xl sm:text-3xl font-medium text-zinc-50 tabular-nums">
                  2020
                </p>
                <p className="text-xs text-zinc-500">Work Started</p>
              </div>
              <div className="space-y-1">
                <p className="font-mono text-2xl sm:text-3xl font-medium text-primary tabular-nums">
                  2033
                </p>
                <p className="text-xs text-zinc-500">Full Launch</p>
              </div>
              <div className="space-y-1">
                <p className="font-mono text-2xl sm:text-3xl font-medium text-zinc-50 tabular-nums">
                  04
                </p>
                <p className="text-xs text-zinc-500">Brand Divisions</p>
              </div>
            </div>

            <p className="hidden md:block text-xs text-zinc-500 tracking-wide font-mono tabular-nums">
              {yearsRemaining} years to full global launch · 2020–2033
            </p>
          </motion.div>
        </div>
      </section>

      {/* Kinetic Brand House Marquee */}
      <KineticMarquee
        items={[
          "GLOBAL BRAND HOUSE · EST. 2020",
          "FULL OPERATIONS LAUNCH · 2033",
          "ELITE 1M FASHION",
          "Elite Soft Drink",
          "ELITE 1M SMART ONLINE সলিউশন",
          "ELITE VENTURES",
          ...(shopHostLabel ? [`Official Store · ${shopHostLabel}`] : []),
          "CRAFT · INTEGRITY · CONSISTENCY · LEGACY",
        ]}
      />

      {/* 2. Brand Genesis 2020 → Full Launch 2033 Showcase */}
      <section className="border-t border-white/[0.07] py-24 sm:py-32 bg-[#07070a] relative overflow-hidden">
        <div
          className="pointer-events-none absolute -top-24 right-0 w-[420px] h-[420px] rounded-full blur-3xl opacity-15"
          style={{ background: "radial-gradient(circle, rgba(226, 190, 83, 0.28), transparent 70%)" }}
          aria-hidden="true"
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14 relative z-10">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={SCROLL_VIEWPORT}
            className="flex flex-col md:flex-row md:items-end justify-between gap-6"
          >
            <motion.div variants={fadeUpItem} className="space-y-3">
              <p className="text-xs font-medium tracking-[0.2em] uppercase text-primary">
                Brand Building Journey · 2020 – 2033
              </p>
              <h2 className="font-heading text-3xl sm:text-5xl font-semibold tracking-tight text-zinc-50">
                <WordStaggerReveal text="Thirteen Years to Craft a Global Name" />
              </h2>
            </motion.div>
            <motion.p
              variants={fadeUpItem}
              className="max-w-md text-sm sm:text-base text-zinc-400 leading-relaxed"
            >
              আমাদের কাজ শুরু হয়েছে ২০২০ সালে—ধাপে ধাপে একটি শক্তিশালী, বিশ্বমানের ব্র্যান্ড তৈরি করে ২০৩৩ সালে পূর্ণাঙ্গ অপারেশন চালুর লক্ষ্যে।
            </motion.p>
          </motion.div>

          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Story Chapter Narrative */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={SCROLL_VIEWPORT}
              className="lg:col-span-5 space-y-7"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStory.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
                  className="space-y-3"
                >
                  <p className="text-xs font-mono text-primary uppercase tracking-[0.18em]">
                    {activeStory.label}
                  </p>
                  <h3 className="font-heading text-2xl sm:text-3xl font-semibold text-zinc-100 leading-snug">
                    {activeStory.title}
                  </h3>
                  <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
                    {activeStory.description}
                  </p>
                </motion.div>
              </AnimatePresence>

              <div className="space-y-5 py-6 border-y border-white/[0.08]">
                <div className="grid grid-cols-3 gap-5">
                  <div className="space-y-1">
                    <p className="font-mono text-xl sm:text-3xl font-medium text-zinc-50 tabular-nums">
                      2020
                    </p>
                    <p className="text-xs text-zinc-500">শুরু · Origin</p>
                  </div>
                  <div className="space-y-1">
                    <p className="font-mono text-xl sm:text-3xl font-medium text-primary tabular-nums">
                      2033
                    </p>
                    <p className="text-xs text-zinc-500">চালু · Launch</p>
                  </div>
                  <div className="space-y-1">
                    <p className="font-mono text-xl sm:text-3xl font-medium text-zinc-50 tabular-nums">
                      13 Yrs
                    </p>
                    <p className="text-xs text-zinc-500">Brand Craft</p>
                  </div>
                </div>

                {/* Progress Beam */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between font-mono text-[11px] text-zinc-400 tabular-nums">
                    <span>2020 Origin</span>
                    <span className="text-primary">Full Operations · 2033</span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-white/[0.07] overflow-hidden">
                    <motion.div
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={SCROLL_VIEWPORT}
                      transition={{ duration: 1.25, delay: 0.15, ease: EASE_OUT_EXPO }}
                      className="h-full w-1/2 origin-left rounded-full bg-gradient-to-r from-primary/65 via-primary to-[#f3df9b]"
                    />
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <Link
                  to="/dashboard"
                  className="inline-flex items-center gap-2 h-11 px-6 rounded-full bg-zinc-50 text-zinc-950 hover:bg-primary text-xs sm:text-sm font-semibold transition-colors"
                >
                  Open Brand Hub
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/timeline"
                  className="inline-flex items-center gap-2 h-11 px-6 rounded-full border border-white/15 hover:border-primary/45 hover:text-primary text-xs sm:text-sm font-medium text-zinc-200 transition-colors"
                >
                  2020–2033 Roadmap
                </Link>
              </div>
            </motion.div>

            {/* Right Interactive 16:9 Chapter Switcher */}
            <ParallaxFrame offsetY={20} className="lg:col-span-7">
              <motion.div
                variants={scaleRevealItem}
                initial="hidden"
                whileInView="visible"
                viewport={SCROLL_VIEWPORT}
                className="space-y-4"
              >
                <SpotlightCard active className="p-2 bg-[#0b0b0f]">
                  <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-black">
                    <AnimatePresence mode="wait">
                      <motion.img
                        key={activeStory.id}
                        src={sanitizeImageSrc(activeStory.url, LOCAL_ASSETS.brandHeritage)}
                        alt={activeStory.title}
                        loading="lazy"
                        decoding="async"
                        initial={{ opacity: 0, scale: 1.04, filter: "blur(6px)" }}
                        animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                        exit={{ opacity: 0, scale: 0.985, filter: "blur(4px)" }}
                        transition={{ duration: 0.42, ease: EASE_OUT_EXPO }}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </AnimatePresence>
                  </div>
                </SpotlightCard>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                  {BRAND_SHOWCASE_SLIDES.map((item, idx) => {
                    const isCurrent = idx === activeStoryIndex;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setActiveStoryIndex(idx)}
                        className={`relative group text-left rounded-xl border p-2.5 transition-colors cursor-pointer flex items-center gap-3 overflow-hidden ${
                          isCurrent
                            ? "border-primary/50 bg-[#121218]"
                            : "border-white/[0.08] bg-[#0b0b0f] hover:border-white/20"
                        }`}
                      >
                        {isCurrent && (
                          <motion.span
                            layoutId="story-active-indicator"
                            transition={{ type: "spring", stiffness: 360, damping: 32 }}
                            className="absolute inset-x-3 bottom-0 h-[2px] bg-primary rounded-full"
                            aria-hidden="true"
                          />
                        )}
                        <div className="w-14 aspect-video rounded-md overflow-hidden bg-black shrink-0">
                          <img
                            src={sanitizeImageSrc(item.url, LOCAL_ASSETS.brandHeritage)}
                            alt={item.label}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                        <p className={`text-xs font-semibold truncate ${isCurrent ? "text-primary" : "text-zinc-200"}`}>
                          {item.label}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            </ParallaxFrame>
          </div>

          {/* Interactive Brand Evolution Curve */}
          <InteractiveCapitalCurve />
        </div>
      </section>

      {/* 3. Morphing 3D Brand Capabilities Showcase */}
      <section className="border-t border-white/[0.07] py-24 sm:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={SCROLL_VIEWPORT}
            className="flex flex-col md:flex-row md:items-end justify-between gap-6"
          >
            <motion.div variants={fadeUpItem} className="space-y-3">
              <p className="text-xs font-medium tracking-[0.2em] uppercase text-primary">
                Craft &amp; Capability
              </p>
              <h2 className="font-heading text-3xl sm:text-5xl font-semibold tracking-tight text-zinc-50">
                Engineered as a Living Brand House
              </h2>
            </motion.div>
            <motion.p
              variants={fadeUpItem}
              className="max-w-md text-sm sm:text-base text-zinc-400 leading-relaxed"
            >
              Hover or select any pillar below to inspect how our divisions share design discipline, digital reach, and operational unity.
            </motion.p>
          </motion.div>

          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Sticky Morphing 3D Canvas */}
            <motion.div
              variants={scaleRevealItem}
              initial="hidden"
              whileInView="visible"
              viewport={SCROLL_VIEWPORT}
              className="lg:col-span-5 lg:sticky lg:top-24 space-y-6"
            >
              <div className="h-[320px] sm:h-[380px] lg:h-[420px] relative">
                <ParticleSculpture shape={activeCap.shape} interactive density={520} />
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCap.num}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
                  className="pt-5 border-t border-white/[0.08] flex items-center justify-between gap-4"
                >
                  <div>
                    <p className="text-xs text-zinc-500">{activeCap.category}</p>
                    <p className="font-heading text-xl font-semibold text-zinc-100 mt-0.5">
                      {activeCap.num}. {activeCap.title}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      openChat(`Explain ELITE GROUP's ${activeCap.title} direction.`)
                    }
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:underline cursor-pointer shrink-0"
                  >
                    Ask Advisor
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </motion.div>
              </AnimatePresence>
            </motion.div>

            {/* Right Interactive Grid */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={SCROLL_VIEWPORT}
              className="lg:col-span-7 grid sm:grid-cols-2 gap-4"
            >
              {CAPABILITIES.map((cap, idx) => {
                const isActive = idx === activeCapIndex;
                return (
                  <motion.div key={cap.num} variants={fadeUpItem} className="h-full relative">
                    <SpotlightCard
                      active={isActive}
                      onMouseEnter={() => setActiveCapIndex(idx)}
                      onFocus={() => setActiveCapIndex(idx)}
                      className="h-full"
                    >
                      {isActive && (
                        <motion.span
                          layoutId="cap-active-indicator"
                          transition={{ type: "spring", stiffness: 360, damping: 32 }}
                          className="absolute top-0 inset-x-6 h-[2px] bg-primary rounded-full pointer-events-none"
                          aria-hidden="true"
                        />
                      )}
                      <button
                        type="button"
                        onClick={() => setActiveCapIndex(idx)}
                        className="w-full h-full text-left p-6 flex flex-col justify-between gap-5 cursor-pointer"
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div className="space-y-1">
                            <span
                              className={`font-mono text-xs tabular-nums ${
                                isActive ? "text-primary" : "text-zinc-500"
                              }`}
                            >
                              {cap.num}
                            </span>
                            <h3 className="font-heading text-lg font-semibold text-zinc-100">
                              {cap.title}
                            </h3>
                          </div>
                          <ArrowUpRight
                            className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                              isActive
                                ? "text-primary translate-x-0.5 -translate-y-0.5"
                                : "text-zinc-600"
                            }`}
                          />
                        </div>

                        <p className="text-sm text-zinc-400 leading-relaxed">
                          {cap.summary}
                        </p>

                        <div className="pt-3 border-t border-white/[0.06] flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-zinc-500">
                          {cap.pillars.map((pillar, pIdx) => (
                            <span key={pillar} className="inline-flex items-center gap-2">
                              <span className={isActive ? "text-zinc-300" : "text-zinc-500"}>
                                {pillar}
                              </span>
                              {pIdx < cap.pillars.length - 1 && (
                                <span aria-hidden="true" className="text-zinc-700">
                                  ·
                                </span>
                              )}
                            </span>
                          ))}
                        </div>
                      </button>
                    </SpotlightCard>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4. Flagship Brand Divisions Index & Live Preview */}
      <section className="border-t border-white/[0.07] py-24 sm:py-32 bg-[#07070a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={SCROLL_VIEWPORT}
            className="flex flex-col md:flex-row md:items-end justify-between gap-6"
          >
            <motion.div variants={fadeUpItem} className="space-y-3">
              <p className="text-xs font-medium tracking-[0.2em] uppercase text-primary">
                House of Brands · 2020 – 2033
              </p>
              <h2 className="font-heading text-3xl sm:text-5xl font-semibold tracking-tight text-zinc-50">
                Our Four Flagship Divisions
              </h2>
            </motion.div>
            <motion.div variants={fadeUpItem} className="max-w-md space-y-3">
              <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
                Click any brand below to enter its dedicated showcase across beverage, fashion, smart digital solutions, and brand holdings.
              </p>
              <div className="flex flex-wrap items-center gap-5">
                <Link
                  to="/portfolio"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-zinc-100 hover:text-primary transition-colors"
                >
                  Full Brand Portfolio
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                {safeShopUrl && (
                  <a
                    href={safeShopUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-primary hover:text-zinc-50 transition-colors"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    Official Store · {shopHostLabel}
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>

          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={SCROLL_VIEWPORT}
              className="lg:col-span-7 divide-y divide-white/[0.08] border-y border-white/[0.08]"
            >
              {brands.map((brand, idx) => {
                const isSelected = idx === activeVentureIndex;
                const nameStr = String(brand?.name || "");
                const isSoftDrink = brand?.id === "brand-1" || /elite\s*soft\s*drink/i.test(nameStr);
                const isFashion = brand?.id === "brand-3" || /elite.*fashion/i.test(nameStr);
                const isSmartOnline = brand?.id === "brand-4" || /smart\s*online/i.test(nameStr);
                const targetHref = isSoftDrink
                  ? "/elite-soft-drink"
                  : isFashion
                  ? "/elite-fashion"
                  : isSmartOnline
                  ? "/elite-smart-online"
                  : sanitizeHref(
                      brand.link && brand.link !== "#" ? brand.link : "/portfolio",
                      "/portfolio"
                    );
                const isInteractivePage = isSoftDrink || isFashion || isSmartOnline;
                const linkClass = `relative z-10 w-10 h-10 rounded-full border flex items-center justify-center shrink-0 transition-all duration-200 ${
                  isSelected
                    ? "border-primary bg-primary text-zinc-950 scale-105"
                    : "border-white/15 text-zinc-500 group-hover:border-white/35 group-hover:text-zinc-100"
                }`;
                return (
                  <motion.div
                    key={brand.id || idx}
                    variants={fadeUpItem}
                    onMouseEnter={() => setActiveVentureIndex(idx)}
                    onClick={() => {
                      if (isInteractivePage) {
                        navigate(targetHref);
                      } else {
                        setActiveVentureIndex(idx);
                      }
                    }}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        if (isInteractivePage) {
                          navigate(targetHref);
                        } else {
                          setActiveVentureIndex(idx);
                        }
                      }
                    }}
                    className="relative group py-7 px-3 sm:px-5 transition-colors cursor-pointer flex items-center justify-between gap-6"
                  >
                    {isSelected && (
                      <motion.div
                        layoutId="venture-active-bg"
                        transition={{ type: "spring", stiffness: 320, damping: 32 }}
                        className="absolute inset-0 bg-white/[0.035] pointer-events-none"
                        aria-hidden="true"
                      />
                    )}
                    <div className="relative z-10 flex items-baseline gap-6 sm:gap-8 min-w-0">
                      <span
                        className={`font-mono text-xs tabular-nums shrink-0 transition-colors ${
                          isSelected ? "text-primary" : "text-zinc-600"
                        }`}
                      >
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <div className="min-w-0 space-y-1">
                        <h3
                          className={`font-heading text-2xl sm:text-3xl font-semibold tracking-tight transition-colors truncate ${
                            isSelected ? "text-zinc-50" : "text-zinc-400 group-hover:text-zinc-100"
                          }`}
                        >
                          {isFashion ? "ELITE 1M FASHION" : brand.name}
                        </h3>
                        <p className="text-xs text-zinc-500">
                          <span>{brand.tagline}</span>
                          <span aria-hidden="true" className="mx-2 text-zinc-700">·</span>
                          <span>{isInteractivePage ? "Interactive Experience" : "Brand Holdings"}</span>
                        </p>
                      </div>
                    </div>

                    <Link
                      to={targetHref}
                      aria-label={`Explore ${brand.name}`}
                      onClick={(e) => e.stopPropagation()}
                      className={linkClass}
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>
                  </motion.div>
                );
              })}
            </motion.div>

            {/* Sticky Preview Frame */}
            <motion.div
              variants={scaleRevealItem}
              initial="hidden"
              whileInView="visible"
              viewport={SCROLL_VIEWPORT}
              className="lg:col-span-5 lg:sticky lg:top-24"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeVenture?.id || activeVentureIndex}
                  initial={{ opacity: 0, y: 12, scale: 0.98, filter: "blur(6px)" }}
                  animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -10, scale: 0.985, filter: "blur(4px)" }}
                  transition={{ duration: 0.36, ease: EASE_OUT_EXPO }}
                  className="rounded-2xl border border-white/[0.08] bg-[#0b0b0f] overflow-hidden"
                >
                  <div className="aspect-[16/10] relative overflow-hidden bg-zinc-950">
                    <motion.img
                      src={sanitizeImageSrc(activeVenture?.image, LOCAL_ASSETS.brandHeritage)}
                      alt={activeVenture?.name || "ELITE GROUP Brand"}
                      loading="lazy"
                      decoding="async"
                      initial={{ scale: 1.07 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 1.3, ease: EASE_OUT_EXPO }}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b0f] via-black/15 to-transparent" />
                  </div>

                  <div className="p-7 space-y-4">
                    <div className="space-y-1">
                      <p className="text-xs font-medium text-primary">
                        {activeVenture?.tagline}
                      </p>
                      <h3 className="font-heading text-2xl font-semibold text-zinc-50">
                        {activeVenture?.name}
                      </h3>
                    </div>
                    <p className="text-sm text-zinc-400 leading-relaxed">
                      {activeVenture?.desc}
                    </p>
                    <div className="pt-3 border-t border-white/[0.07] flex flex-wrap items-center justify-between gap-4">
                      <Link
                        to={sanitizeHref(activeVenture?.link, "/portfolio")}
                        className="inline-flex items-center text-xs font-semibold uppercase tracking-widest text-zinc-100 hover:text-primary transition-colors"
                      >
                        Explore Division
                        <ArrowRight className="ml-2 w-3.5 h-3.5" />
                      </Link>
                      <button
                        type="button"
                        onClick={() => openChat(`Tell me about ${activeVenture?.name} and its 2033 launch plan.`)}
                        className="text-xs text-zinc-400 hover:text-primary transition-colors cursor-pointer"
                      >
                        Ask Advisor
                      </button>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </motion.div>
          </div>

          {/* Highlighted Portfolio Cards */}
          <div className="pt-8 border-t border-white/[0.07] space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-1.5">
                <p className="text-xs font-medium tracking-[0.18em] uppercase text-primary">
                  Portfolio Highlights · 2020–2033
                </p>
                <h3 className="font-heading text-2xl sm:text-3xl font-semibold text-zinc-50">
                  Selected Brand Initiatives
                </h3>
              </div>
              <Link
                to="/portfolio"
                className="inline-flex items-center gap-2 h-10 px-5 rounded-full border border-white/15 hover:border-primary/45 hover:text-primary text-xs font-medium text-zinc-200 transition-colors self-start sm:self-auto whitespace-nowrap shrink-0"
              >
                View All {DEFAULT_PORTFOLIO.length} Initiatives
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {DEFAULT_PORTFOLIO.slice(0, 3).map((item) => (
                <Link
                  key={item.id}
                  to={
                    item.id === "port-elite-soft-drink"
                      ? "/elite-soft-drink"
                      : item.id === "port-elite-fashion"
                      ? "/elite-fashion"
                      : item.id === "port-elite-smart-online"
                      ? "/elite-smart-online"
                      : "/portfolio"
                  }
                  className="group rounded-2xl border border-white/[0.08] bg-[#0b0b0f] overflow-hidden flex flex-col justify-between hover:border-primary/40 transition-colors"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden bg-zinc-950 relative">
                    <img
                      src={sanitizeImageSrc(item.image, LOCAL_ASSETS.brandHeritage)}
                      alt={item.title}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b0f] via-black/25 to-transparent" />
                  </div>
                  <div className="p-6 space-y-2.5">
                    <div className="flex flex-wrap items-center gap-x-2 text-[11px] text-zinc-400">
                      <span className="text-primary font-medium">{item.stage}</span>
                      <span aria-hidden="true" className="text-zinc-600">·</span>
                      <span className="font-mono tabular-nums">{item.horizon}</span>
                    </div>
                    <h4 className="font-heading text-lg font-semibold text-zinc-50 group-hover:text-primary transition-colors">
                      {item.title}
                    </h4>
                    <p className="text-xs text-zinc-400 leading-relaxed line-clamp-2">
                      {item.summary}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Luminous Curved Horizon & Leadership */}
      <section className="relative border-t border-white/[0.07] pt-24 pb-24 sm:pb-32 overflow-hidden">
        <motion.div
          initial={{ opacity: 0, scaleX: 0.92 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={SCROLL_VIEWPORT}
          transition={{ duration: 0.9, ease: EASE_OUT_EXPO }}
          className="pointer-events-none max-w-6xl mx-auto px-4 relative"
          aria-hidden="true"
        >
          <svg viewBox="0 0 1200 160" preserveAspectRatio="none" className="w-full h-24 sm:h-36">
            <defs>
              <radialGradient id="horizonRimGlow" cx="50%" cy="100%" r="65%">
                <stop offset="0%" stopColor="rgba(226, 190, 83, 0.28)" />
                <stop offset="60%" stopColor="rgba(226, 190, 83, 0.06)" />
                <stop offset="100%" stopColor="rgba(5, 5, 7, 0)" />
              </radialGradient>
            </defs>
            <motion.path
              d="M 0 150 Q 600 8 1200 150 L 1200 160 L 0 160 Z"
              fill="url(#horizonRimGlow)"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={SCROLL_VIEWPORT}
              transition={{ duration: 1.1, ease: EASE_OUT_EXPO }}
            />
            <motion.path
              d="M 0 150 Q 600 8 1200 150"
              fill="none"
              stroke="rgba(226, 190, 83, 0.5)"
              strokeWidth="1.25"
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={SCROLL_VIEWPORT}
              transition={{ duration: 1.25, ease: EASE_OUT_EXPO }}
            />
          </svg>
        </motion.div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={SCROLL_VIEWPORT}
            className="max-w-3xl mx-auto text-center space-y-5 -mt-4"
          >
            <motion.p
              variants={fadeUpItem}
              className="text-xs font-medium uppercase tracking-[0.2em] text-primary"
            >
              Global Presence Roadmap
            </motion.p>
            <motion.h2
              variants={fadeUpItem}
              className="font-heading text-3xl sm:text-5xl font-semibold tracking-tight text-zinc-50"
            >
              Full Global Launch in 2033
            </motion.h2>
            <motion.p
              variants={fadeUpItem}
              className="text-sm sm:text-base text-zinc-400 leading-relaxed"
            >
              {config.vision}
            </motion.p>
          </motion.div>

          <OrbitalCorridorMap />

          <ArchitecturalDivider />

          {/* Founder & Leadership Board */}
          <div className="space-y-12">
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={SCROLL_VIEWPORT}
              className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/[0.08] pb-8"
            >
              <motion.div variants={fadeUpItem} className="space-y-2.5">
                <p className="text-xs font-medium tracking-[0.2em] uppercase text-primary">
                  ELITE TEAM 07
                </p>
                <h2 className="font-heading text-3xl sm:text-5xl font-semibold tracking-tight text-zinc-50">
                  Founder &amp; Team
                </h2>
              </motion.div>
              <motion.div variants={fadeUpItem}>
                <Link
                  to="/team"
                  className="inline-flex items-center gap-2 h-10 px-5 rounded-full border border-white/15 hover:border-primary/45 hover:text-primary text-xs font-medium text-zinc-200 transition-colors self-start md:self-auto"
                >
                  View Full Team
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </motion.div>
            </motion.div>

            {(() => {
              const founder = teamMembers.find((m) => isFounderMember(m));
              const members = teamMembers.filter((m) => !isFounderMember(m));
              const founderImg = sanitizeImageSrc(
                founder?.image || config.mdImage,
                LOCAL_ASSETS.founderPortrait
              );
              const founderName = founder?.name || "MD JOY HOSSEN";
              return (
                <div className="space-y-6">
                  {founder && (
                    <motion.div
                      initial={{ opacity: 0, y: 24, scale: 0.98 }}
                      whileInView={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
                      viewport={SCROLL_VIEWPORT}
                    >
                      <SpotlightCard active tilt={false} className="p-6 sm:p-8 bg-[#0b0b10] group">
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                          <div className="flex items-start sm:items-center gap-5 sm:gap-6">
                            <div className="w-20 h-24 sm:w-24 sm:h-28 rounded-xl border border-primary/45 overflow-hidden shrink-0">
                              <MemberPortrait
                                member={{ ...founder, image: founderImg }}
                                isFounder
                                className="w-full h-full"
                              />
                            </div>
                            <div className="space-y-1.5">
                              <p className="text-xs font-medium tracking-[0.18em] uppercase text-primary">
                                Founder &amp; Brand Architect · Est. 2020
                              </p>
                              <h3 className="font-heading text-2xl sm:text-3xl font-semibold text-zinc-50">
                                <Link
                                  to="/md-joy-hossen"
                                  className="hover:text-primary transition-colors"
                                >
                                  {founderName}
                                </Link>
                              </h3>
                              <div className="flex flex-wrap items-center gap-4 pt-1">
                                <Link
                                  to="/md-joy-hossen"
                                  className="inline-flex items-center gap-1.5 text-xs font-medium text-primary/90 hover:text-primary transition-colors"
                                >
                                  Founder Profile
                                  <ArrowRight className="w-3 h-3" />
                                </Link>
                                <button
                                  type="button"
                                  onClick={() =>
                                    setSelectedMember({ ...founder, image: founderImg })
                                  }
                                  className="text-xs text-zinc-400 hover:text-zinc-100 transition-colors cursor-pointer"
                                >
                                  Quick Brief
                                </button>
                              </div>
                            </div>
                          </div>
                          {founder.bio && (
                            <p className="text-sm text-zinc-400 leading-relaxed max-w-xl">
                              {founder.bio}
                            </p>
                          )}
                        </div>
                      </SpotlightCard>
                    </motion.div>
                  )}

                  <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                    {members.map((member, i) => {
                      const location = getMemberLocation(member);
                      const isOps = String(member?.role || "").trim() === "Operations Team";
                      return (
                        <motion.div
                          key={member.id || i}
                          initial={{ opacity: 0, y: 24, scale: 0.97 }}
                          whileInView={{ opacity: 1, y: 0, scale: 1 }}
                          transition={{ duration: 0.6, delay: i * 0.08, ease: EASE_OUT_EXPO }}
                          viewport={SCROLL_VIEWPORT}
                          className="h-full"
                        >
                          <SpotlightCard
                            active={isOps}
                            tilt={false}
                            className="p-0 h-full overflow-hidden bg-[#0a0a0e] group cursor-pointer"
                          >
                            <button
                              type="button"
                              onClick={() => setSelectedMember(member)}
                              aria-label={`View profile of ${member.name}`}
                              className="w-full h-full flex flex-col justify-between text-left cursor-pointer"
                            >
                              <div className="relative aspect-[4/4.2] w-full border-b border-white/[0.07]">
                                <MemberPortrait member={member} className="w-full h-full" />
                                <span className="pointer-events-none absolute top-3 right-3 font-mono text-[11px] text-zinc-300/85 bg-black/55 backdrop-blur-sm px-2 py-0.5 rounded-md tabular-nums">
                                  {String(i + 1).padStart(2, "0")}
                                </span>
                              </div>

                              <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4 w-full">
                                <div className="space-y-2">
                                  <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-zinc-400">
                                    <span className={isOps ? "text-primary font-semibold" : "text-primary/90 font-medium"}>
                                      {member.role || "Team Member"}
                                    </span>
                                    {location && (
                                      <>
                                        <span aria-hidden="true" className="text-zinc-600">·</span>
                                        <span className="inline-flex items-center gap-1 text-zinc-200">
                                          <MapPin className="w-3 h-3 text-primary" aria-hidden="true" />
                                          {location}
                                        </span>
                                      </>
                                    )}
                                  </div>
                                  <h3 className="font-heading text-xl font-semibold text-zinc-50 group-hover:text-primary transition-colors leading-snug">
                                    {member.name}
                                  </h3>
                                  {member.bio && (
                                    <p className="text-xs text-zinc-400 leading-relaxed line-clamp-3">
                                      {member.bio}
                                    </p>
                                  )}
                                </div>

                                <div className="pt-3 border-t border-white/[0.07] flex items-center justify-between text-xs font-medium text-zinc-300 group-hover:text-primary transition-colors">
                                  <span>View Profile</span>
                                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                                </div>
                              </div>
                            </button>
                          </SpotlightCard>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>
              );
            })()}
          </div>
        </div>
      </section>

      {/* 6. Brand Advisor Bar & Closing Editorial Statement */}
      <section className="border-t border-white/[0.07] bg-[#07070a] py-24 sm:py-32 relative overflow-hidden">
        <div
          className="pointer-events-none absolute -inset-y-16 left-1/4 w-2/3 bg-gradient-to-r from-transparent via-primary/[0.12] to-transparent blur-3xl animate-silk-sweep"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <motion.div
            variants={scaleRevealItem}
            initial="hidden"
            whileInView="visible"
            viewport={SCROLL_VIEWPORT}
            className="rounded-2xl border border-white/[0.09] bg-[#0c0c12]/90 backdrop-blur-xl p-6 sm:p-8 space-y-5"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <p className="text-xs font-medium tracking-[0.18em] uppercase text-primary">
                  Brand Concierge
                </p>
                <h2 className="font-heading text-2xl font-semibold text-zinc-50 mt-1">
                  Consult the Brand Advisor
                </h2>
              </div>
              <p className="text-xs text-zinc-500">2020–2033 Roadmap &amp; Division Insights</p>
            </div>

            <form onSubmit={handleInlineAsk} className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <input
                type="text"
                value={inlinePrompt}
                onChange={(e) => setInlinePrompt(e.target.value)}
                placeholder="Ask about our 2020 origin, divisions, or 2033 global launch..."
                className="flex-1 h-12 px-5 rounded-full bg-black/50 border border-white/15 focus:border-primary/60 text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none transition-colors"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 h-12 px-7 rounded-full bg-zinc-50 text-zinc-950 hover:bg-primary text-sm font-semibold transition-colors shrink-0 cursor-pointer"
              >
                <Send className="w-4 h-4" />
                Start Briefing
              </button>
            </form>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-zinc-500">
              <span>Quick topics:</span>
              {["2020–2033 Story", "ELITE 1M FASHION", "Elite Soft Drink", "ELITE VENTURES"].map((topic) => (
                <button
                  key={topic}
                  type="button"
                  onClick={() => openChat(`Tell me about ${topic}`)}
                  className="text-zinc-300 hover:text-primary underline underline-offset-4 cursor-pointer transition-colors"
                >
                  {topic}
                </button>
              ))}
            </div>
            <div className="pt-3 border-t border-white/[0.07] flex flex-wrap items-center justify-between gap-4 text-xs text-zinc-400">
              <span>Direct Organization Contact:</span>
              <div className="flex flex-wrap items-center gap-4">
                {config.contactEmail && (
                  <a
                    href={sanitizeHref(`mailto:${config.contactEmail.trim()}`, "")}
                    className="inline-flex items-center gap-1.5 text-zinc-200 hover:text-primary transition-colors font-medium"
                  >
                    <Mail className="w-3.5 h-3.5 text-primary" />
                    {config.contactEmail}
                  </a>
                )}
                <Link to="/team" className="text-primary hover:underline font-medium">
                  Connect with Leadership
                </Link>
              </div>
            </div>
          </motion.div>

          {/* Closing Editorial Quote */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={SCROLL_VIEWPORT}
            className="text-center space-y-6 pt-4"
          >
            <motion.div variants={fadeUpItem}>
              <Quote className="w-6 h-6 text-primary/70 mx-auto" />
            </motion.div>
            <motion.h2
              variants={fadeUpItem}
              className="font-heading text-3xl sm:text-5xl font-semibold tracking-tight text-zinc-50 leading-tight"
            >
              Built with patience since 2020. Launching worldwide in 2033.
            </motion.h2>
            <motion.p
              variants={fadeUpItem}
              className="text-base sm:text-lg text-zinc-400 leading-relaxed max-w-2xl mx-auto"
            >
              "{config.mdBannerQuote}"
            </motion.p>
            <motion.p
              variants={fadeUpItem}
              className="text-xs font-medium tracking-widest uppercase text-primary"
            >
              <Link to="/md-joy-hossen" className="hover:underline">
                {config.mdName || "MD JOY HOSSEN"}
              </Link>{" "}
              · Founder &amp; Brand Architect · GLOBAL ELITE 1M TEAM
            </motion.p>
            <motion.div
              variants={fadeUpItem}
              className="pt-3 flex flex-wrap items-center justify-center gap-4"
            >
              <Link
                to="/vision"
                className="inline-flex items-center gap-2 h-12 px-8 rounded-full bg-primary text-zinc-950 hover:brightness-110 text-sm font-semibold transition-all"
              >
                Explore Vision 2033
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/mission"
                className="inline-flex items-center gap-2 h-12 px-7 rounded-full border border-white/15 hover:border-primary/45 hover:text-primary text-sm font-medium text-zinc-200 transition-colors"
              >
                Read Brand Mission
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <MemberProfileModal
        member={selectedMember}
        onClose={() => setSelectedMember(null)}
        onAskStrategist={(name) =>
          openChat(`Tell me about ${name} and their role in GLOBAL ELITE 1M TEAM.`)
        }
      />
    </div>
  );
}
