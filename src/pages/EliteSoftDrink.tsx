import { useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Maximize2,
  Pause,
  Play,
  ShoppingBag,
  Sparkles,
  Volume2,
  VolumeX,
} from "lucide-react";
import { Link } from "react-router-dom";
import { sanitizeHref, sanitizeImageSrc } from "@/lib/utils";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { usePageSeo } from "../hooks/usePageSeo";
import { useSiteConfig } from "../context/SiteContext";
import { useExecutiveChat } from "../context/ChatContext";
import { LOCAL_ASSETS } from "../lib/defaults";
import { SpotlightCard } from "../components/motion/SpotlightCard";
import {
  EASE_OUT_EXPO,
  SCROLL_VIEWPORT,
  TextMaskReveal,
} from "../components/motion/MotionPrimitives";

interface BeverageEdition {
  id: string;
  code: string;
  name: string;
  tagline: string;
  format: string;
  flavorNotes: string;
  summary: string;
  image: string;
  aspectClass: string;
  spanClass: string;
}

const BEVERAGE_EDITIONS: BeverageEdition[] = [
  {
    id: "silver-reserve",
    code: "Edition 01",
    name: "Silver Reserve · Botanical Cola",
    tagline: "Redefine Refreshment · Crafted for the Extraordinary",
    format: "330 ml Brushed Silver Can",
    flavorNotes: "Botanical Cola · Cold-Pressed Lemon · Serve Chilled",
    summary:
      "Signature condensation-finished silver aluminum can paired with crisp dark botanical cola calibrated for clean ice-poured clarity without heavy syrupy finish.",
    image: LOCAL_ASSETS.eliteSoftDrinkHero,
    aspectClass: "aspect-[16/10]",
    spanClass: "lg:col-span-7",
  },
  {
    id: "emerald-lime",
    code: "Edition 02",
    name: "Emerald Reserve · Crisp Lime",
    tagline: "Emerald Obsidian Matte · Sparkling Citrus",
    format: "330 ml Emerald & Gold Monolith",
    flavorNotes: "Crushed Lime Peel · Mineral Fizz · Zero Heavy Aftertaste",
    summary:
      "Limited visual concept blending deep emerald aluminum gradients, gold-foil ELITE insignia, and bright lime citrus aromatics over crystal ice.",
    image: LOCAL_ASSETS.eliteSoftDrinkEmerald,
    aspectClass: "aspect-[4/4.3] lg:aspect-auto lg:min-h-[340px]",
    spanClass: "lg:col-span-5",
  },
];

const BRAND_PILLARS = [
  {
    num: "01",
    category: "Formulation · Serve Chilled",
    title: "Crisp Botanical Clarity",
    summary:
      "Balanced dark botanical cola and lime-citrus notes brightened with cold-pressed aromatics, calibrated to pour clean over ice without heavy syrupy residue.",
  },
  {
    num: "02",
    category: "Packaging · 330 ml Aluminum",
    title: "Dual-Finish Can System",
    summary:
      "Frosted silver and emerald-obsidian 330 ml silhouettes anchored by the ELITE geometric emblem for unmistakable shelf and hospitality authority.",
  },
  {
    num: "03",
    category: "Distribution · 2027–2028",
    title: "Staged Corridor Rollout",
    summary:
      "Guided by ELITE GROUP's future project roadmap, launching pilot hospitality and direct-to-consumer drops across Dhaka, Saudi Arabia, and Dubai.",
  },
];

const LAUNCH_PHASES = [
  {
    period: "Phase 01 · 2026",
    title: "Sensory Benchmarking & Formulation Lock",
    detail:
      "Finalizing ingredient ratios, carbonation pressure curves, and cold-serve stability benchmarks with beverage formulation specialists.",
  },
  {
    period: "Phase 02 · 2027",
    title: "Can Production & Quality Certification",
    detail:
      "Securing food-grade canning partners, metallic ink finishing tests, and GCC / South Asian regulatory compliance clearances.",
  },
  {
    period: "Phase 03 · 2027 – 2028",
    title: "Pilot Drops & Official Storefront Release",
    detail:
      "Launching curated tasting packs alongside partner hospitality placements and online pre-orders through our connected Shopify portal.",
  },
];

export default function EliteSoftDrink() {
  usePageSeo({
    title: "ELITE SOFT DRINKS — Redefine Refreshment | GLOBAL ELITE 1M TEAM",
    description:
      "ELITE SOFT DRINK by GLOBAL ELITE 1M TEAM (ELITE GROUP) — upcoming luxury craft beverage lineup featuring Silver Reserve and Emerald Lime Reserve editions.",
    path: "/elite-soft-drink",
    image: LOCAL_ASSETS.eliteSoftDrinkHero,
  });

  const { config } = useSiteConfig();
  const { openChat } = useExecutiveChat();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [lightboxEdition, setLightboxEdition] = useState<BeverageEdition | null>(null);

  const safeShopUrl = sanitizeHref(config.shopUrl, "");

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !isMuted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);
  };

  return (
    <div className="relative w-full bg-[#050507] overflow-x-clip">
      {/* Full-Bleed Sticky Background Video */}
      <div
        className="sticky top-0 h-screen w-full overflow-hidden pointer-events-none z-0 -mt-16"
        aria-hidden="true"
      >
        <video
          ref={videoRef}
          src={LOCAL_ASSETS.eliteSoftDrinkVideo}
          poster={LOCAL_ASSETS.eliteSoftDrinkHero}
          autoPlay
          loop
          muted={isMuted}
          playsInline
          preload="auto"
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          className="w-full h-full object-cover object-center scale-[1.01]"
        />
        {/* Measured Contrast Scrims */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#050507]/90 via-[#050507]/55 to-[#050507]/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050507] via-[#050507]/25 to-[#050507]/65" />
      </div>

      {/* Foreground Content Layered Over Video Background */}
      <div className="relative z-10 -mt-[100vh]">
        {/* 1. Full-Viewport Hero Stage */}
        <section className="min-h-screen max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-12 flex flex-col justify-between gap-10">
          <div>
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-2 text-xs font-medium text-zinc-300 hover:text-primary transition-colors min-h-[40px]"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to Project Portfolio
            </Link>
          </div>

          <div className="max-w-2xl space-y-6 my-auto py-6">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
              className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs"
            >
              <span className="font-semibold uppercase tracking-[0.2em] text-primary">
                ELITE GROUP
              </span>
              <span aria-hidden="true" className="text-zinc-500">·</span>
              <span className="text-zinc-200">Future Consumer Venture</span>
              <span aria-hidden="true" className="text-zinc-500">·</span>
              <span className="text-zinc-300">02 Signature Editions</span>
            </motion.div>

            <div className="space-y-2.5">
              <h1
                className="font-heading font-semibold tracking-tight leading-[1.04] gold-gradient"
                style={{ fontSize: "clamp(2.5rem, 5.2vw, 4.75rem)" }}
              >
                <TextMaskReveal immediate delay={0.04}>
                  ELITE SOFT DRINKS
                </TextMaskReveal>
              </h1>
              <p className="text-sm sm:text-base font-medium tracking-[0.18em] uppercase text-zinc-200">
                Redefine Refreshment · Crafted for the Extraordinary
              </p>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.14, ease: EASE_OUT_EXPO }}
              className="text-base sm:text-lg text-zinc-200/95 leading-relaxed max-w-xl"
            >
              Our upcoming beverage division pairing brushed silver botanical cola and emerald lime citrus cans—engineered for ice-cold clarity and staged regional distribution from 2027 onward.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.22, ease: EASE_OUT_EXPO }}
              className="flex flex-wrap items-center gap-3 pt-2"
            >
              <button
                type="button"
                onClick={() =>
                  openChat(
                    "Share the product blueprint, Silver Reserve and Emerald Lime Reserve editions, and launch roadmap for ELITE SOFT DRINKS."
                  )
                }
                className="inline-flex items-center gap-2 h-11 px-6 rounded-full bg-primary text-zinc-950 hover:brightness-110 text-xs sm:text-sm font-semibold transition-all cursor-pointer whitespace-nowrap shrink-0"
              >
                <Sparkles className="w-4 h-4" />
                Ask AI Strategist
              </button>

              {safeShopUrl ? (
                <a
                  href={safeShopUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 h-11 px-5 rounded-full border border-white/25 bg-black/45 backdrop-blur-md hover:border-primary/60 hover:text-primary text-xs sm:text-sm font-medium text-zinc-100 transition-colors whitespace-nowrap shrink-0"
                >
                  <ShoppingBag className="w-4 h-4" />
                  Official Store
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              ) : (
                <Link
                  to="/vision"
                  className="inline-flex items-center gap-2 h-11 px-5 rounded-full border border-white/25 bg-black/45 backdrop-blur-md hover:border-primary/60 hover:text-primary text-xs sm:text-sm font-medium text-zinc-100 transition-colors whitespace-nowrap shrink-0"
                >
                  View 2030 Vision
                  <ArrowRight className="w-4 h-4" />
                </Link>
              )}
            </motion.div>
          </div>

          {/* Bottom Hero Rail & Video Playback Controls */}
          <div className="pt-6 border-t border-white/15 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-zinc-300">
              <span className="font-medium text-primary">Premium Soft Drink</span>
              <span aria-hidden="true" className="text-zinc-500">·</span>
              <span>Serve Chilled</span>
              <span aria-hidden="true" className="text-zinc-500">·</span>
              <span className="font-mono tabular-nums">Target Launch 2027–2028</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={togglePlayback}
                aria-label={isPlaying ? "Pause background video" : "Play background video"}
                className="inline-flex items-center gap-1.5 h-10 px-3.5 rounded-lg border border-white/20 bg-black/55 backdrop-blur-md text-xs font-medium text-zinc-100 hover:border-primary/50 hover:text-primary transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {isPlaying ? (
                  <>
                    <Pause className="w-3.5 h-3.5" />
                    Pause Video
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5" />
                    Play Video
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={toggleMute}
                aria-label={isMuted ? "Unmute background video" : "Mute background video"}
                className="inline-flex items-center gap-1.5 h-10 px-3.5 rounded-lg border border-white/20 bg-black/55 backdrop-blur-md text-xs font-medium text-zinc-100 hover:border-primary/50 hover:text-primary transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {isMuted ? (
                  <>
                    <VolumeX className="w-3.5 h-3.5" />
                    Muted
                  </>
                ) : (
                  <>
                    <Volume2 className="w-3.5 h-3.5 text-primary" />
                    Sound On
                  </>
                )}
              </button>
            </div>
          </div>
        </section>

        {/* 2. Key Specification Strip */}
        <section className="bg-[#050507]/75 backdrop-blur-md border-y border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
            <div className="space-y-1">
              <p className="font-mono text-2xl sm:text-3xl font-semibold text-zinc-50 tabular-nums">
                330 ml
              </p>
              <p className="text-xs text-zinc-400">Chilled Can Format</p>
            </div>
            <div className="space-y-1">
              <p className="font-mono text-2xl sm:text-3xl font-semibold text-primary tabular-nums">
                02 Cans
              </p>
              <p className="text-xs text-zinc-400">Silver &amp; Emerald Reserve</p>
            </div>
            <div className="space-y-1">
              <p className="font-mono text-2xl sm:text-3xl font-semibold text-zinc-50 tabular-nums">
                2027 – 2028
              </p>
              <p className="text-xs text-zinc-400">Planned Rollout</p>
            </div>
            <div className="space-y-1">
              <p className="font-mono text-2xl sm:text-3xl font-semibold text-primary tabular-nums">
                ELITE 07
              </p>
              <p className="text-xs text-zinc-400">Operating Division</p>
            </div>
          </div>
        </section>

        {/* 3. Signature Editions Showcase (Both Uploaded Visuals) */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 sm:pt-24 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 bg-[#07070a]/75 backdrop-blur-md border border-white/10 rounded-2xl p-6 sm:p-8">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                Packaging &amp; Flavor Lineup
              </p>
              <h2 className="font-heading text-3xl sm:text-4xl font-semibold tracking-tight text-zinc-50">
                Signature Reserve Editions
              </h2>
            </div>
            <p className="max-w-md text-sm text-zinc-300 leading-relaxed">
              Explore our two flagship ELITE SOFT DRINK can designs—crafted for condensation-cold pour presentation and high-contrast visual authority.
            </p>
          </div>

          <div className="grid lg:grid-cols-12 gap-6 items-stretch">
            {BEVERAGE_EDITIONS.map((edition, idx) => (
              <motion.div
                key={edition.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={SCROLL_VIEWPORT}
                transition={{ duration: 0.55, delay: idx * 0.08, ease: EASE_OUT_EXPO }}
                className={`${edition.spanClass} h-full`}
              >
                <SpotlightCard
                  tilt={false}
                  className="h-full p-0 overflow-hidden bg-[#07070a]/85 backdrop-blur-md border-white/10 flex flex-col justify-between group"
                >
                  <button
                    type="button"
                    onClick={() => setLightboxEdition(edition)}
                    aria-label={`Inspect ${edition.name} packaging artwork`}
                    className={`relative w-full ${edition.aspectClass} overflow-hidden bg-[#0b1012] cursor-zoom-in text-left block`}
                  >
                    <img
                      src={sanitizeImageSrc(edition.image, LOCAL_ASSETS.eliteSoftDrinkHero)}
                      alt={edition.name}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        (e.currentTarget as HTMLImageElement).src = LOCAL_ASSETS.eliteSoftDrinkHero;
                      }}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#07070a] via-black/15 to-transparent" />
                    <span className="absolute top-4 right-4 w-9 h-9 rounded-lg border border-white/20 bg-black/55 backdrop-blur-md flex items-center justify-center text-zinc-200 group-hover:text-primary group-hover:border-primary/50 transition-colors">
                      <Maximize2 className="w-4 h-4" />
                    </span>
                  </button>

                  <div className="p-6 sm:p-7 space-y-3 flex-1 flex flex-col justify-between">
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-zinc-400">
                        <span className="font-mono text-primary font-semibold">{edition.code}</span>
                        <span aria-hidden="true" className="text-zinc-600">·</span>
                        <span>{edition.format}</span>
                      </div>
                      <h3 className="font-heading text-xl sm:text-2xl font-semibold text-zinc-50">
                        {edition.name}
                      </h3>
                      <p className="text-xs font-medium text-zinc-400">{edition.flavorNotes}</p>
                      <p className="text-sm text-zinc-300 leading-relaxed pt-1">
                        {edition.summary}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => setLightboxEdition(edition)}
                        className="text-xs font-medium text-zinc-200 hover:text-primary transition-colors cursor-pointer"
                      >
                        Inspect Artwork
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          openChat(`Tell me about ${edition.name} (${edition.flavorNotes}) in the ELITE SOFT DRINKS lineup.`)
                        }
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline cursor-pointer"
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                        Ask Strategist
                      </button>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </section>

        {/* 4. Formulation & Packaging Pillars */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 bg-[#07070a]/75 backdrop-blur-md border border-white/10 rounded-2xl p-6 sm:p-8">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                Beverage Architecture
              </p>
              <h2 className="font-heading text-3xl sm:text-4xl font-semibold tracking-tight text-zinc-50">
                Built for Ice-Cold Precision
              </h2>
            </div>
            <p className="max-w-md text-sm text-zinc-300 leading-relaxed">
              Every aspect of ELITE SOFT DRINKS—from botanical citrus crispness to aluminum silhouette geometry—is structured as a flagship physical consumer division of ELITE GROUP.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {BRAND_PILLARS.map((pillar, idx) => (
              <motion.div
                key={pillar.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={SCROLL_VIEWPORT}
                transition={{ duration: 0.55, delay: idx * 0.08, ease: EASE_OUT_EXPO }}
                className="h-full"
              >
                <SpotlightCard
                  tilt={false}
                  className="p-7 h-full bg-[#07070a]/82 backdrop-blur-md border-white/10 space-y-4"
                >
                  <div className="flex items-center justify-between text-xs text-zinc-400">
                    <span className="font-mono text-primary tabular-nums">{pillar.num}</span>
                    <span>{pillar.category}</span>
                  </div>
                  <h3 className="font-heading text-xl font-semibold text-zinc-50">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-zinc-300 leading-relaxed">{pillar.summary}</p>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </section>

        {/* 5. Launch Chronology & Venture Links */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 rounded-2xl border border-white/10 bg-[#07070a]/82 backdrop-blur-md p-7 sm:p-9 space-y-6">
              <div className="space-y-1.5">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                  Commercialization Plan
                </p>
                <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-zinc-50">
                  Three-Phase Rollout Sequence
                </h2>
              </div>

              <div className="divide-y divide-white/10">
                {LAUNCH_PHASES.map((phase) => (
                  <div key={phase.period} className="py-5 first:pt-2 last:pb-0 space-y-1.5">
                    <p className="font-mono text-xs text-primary tabular-nums">{phase.period}</p>
                    <h3 className="font-heading text-lg font-semibold text-zinc-100">
                      {phase.title}
                    </h3>
                    <p className="text-sm text-zinc-300 leading-relaxed">{phase.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 rounded-2xl border border-white/10 bg-[#07070a]/82 backdrop-blur-md p-7 sm:p-9 space-y-6">
              <div className="space-y-1.5">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                  Connected Ecosystem
                </p>
                <h2 className="font-heading text-2xl font-semibold text-zinc-50">
                  Explore Next
                </h2>
                <p className="text-sm text-zinc-300 leading-relaxed">
                  Review how ELITE SOFT DRINKS integrates into GLOBAL ELITE 1M TEAM&apos;s long-term portfolio and storefront network.
                </p>
              </div>

              <div className="divide-y divide-white/10">
                <Link
                  to="/portfolio"
                  className="py-4 flex items-center justify-between gap-4 group"
                >
                  <div>
                    <p className="text-sm font-semibold text-zinc-100 group-hover:text-primary transition-colors">
                      Future Project Portfolio
                    </p>
                    <p className="text-xs text-zinc-400">View all planned initiatives (2025–2030)</p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-zinc-400 group-hover:text-primary shrink-0 transition-colors" />
                </Link>

                <Link
                  to="/elite-fashion"
                  className="py-4 flex items-center justify-between gap-4 group"
                >
                  <div>
                    <p className="text-sm font-semibold text-zinc-100 group-hover:text-primary transition-colors">
                      ELITE 1M FASHION
                    </p>
                    <p className="text-xs text-zinc-400">Streetwear &amp; footwear venture</p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-zinc-400 group-hover:text-primary shrink-0 transition-colors" />
                </Link>

                <Link
                  to="/elite-smart-online"
                  className="py-4 flex items-center justify-between gap-4 group"
                >
                  <div>
                    <p className="text-sm font-semibold text-zinc-100 group-hover:text-primary transition-colors">
                      ELITE 1M SMART ONLINE সলিউশন
                    </p>
                    <p className="text-xs text-zinc-400">Future project digital productivity OS</p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-zinc-400 group-hover:text-primary shrink-0 transition-colors" />
                </Link>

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
                      <p className="text-xs text-zinc-400">Pre-launch digital commerce portal</p>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-primary shrink-0" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Packaging Artwork Lightbox */}
      <Dialog
        open={Boolean(lightboxEdition)}
        onOpenChange={(open) => {
          if (!open) setLightboxEdition(null);
        }}
      >
        <DialogContent className="max-w-4xl bg-[#09090c] border-white/15 text-zinc-100 p-0 overflow-hidden">
          {lightboxEdition && (
            <div>
              <div className="bg-black flex items-center justify-center max-h-[75vh] overflow-hidden">
                <img
                  src={sanitizeImageSrc(lightboxEdition.image, LOCAL_ASSETS.eliteSoftDrinkHero)}
                  alt={lightboxEdition.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-auto max-h-[75vh] object-contain"
                />
              </div>
              <div className="p-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                <DialogHeader className="text-left space-y-1">
                  <div className="flex items-center gap-2 text-xs text-zinc-400">
                    <span className="font-mono text-primary">{lightboxEdition.code}</span>
                    <span aria-hidden="true">·</span>
                    <span>{lightboxEdition.format}</span>
                  </div>
                  <DialogTitle className="font-heading text-xl font-semibold text-zinc-50">
                    {lightboxEdition.name}
                  </DialogTitle>
                </DialogHeader>
                <button
                  type="button"
                  onClick={() => {
                    const name = lightboxEdition.name;
                    setLightboxEdition(null);
                    openChat(`Explain the positioning and formulation plan for ${name}.`);
                  }}
                  className="inline-flex items-center gap-1.5 h-10 px-4 rounded-full bg-primary text-zinc-950 text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  Ask AI Strategist
                </button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
