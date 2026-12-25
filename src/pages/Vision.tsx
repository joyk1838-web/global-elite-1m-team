import { motion } from "framer-motion";
import { Crown, Layers, Sparkles } from "lucide-react";
import { useSiteConfig } from "../context/SiteContext";
import { LOCAL_ASSETS } from "../lib/defaults";
import { usePageSeo } from "../hooks/usePageSeo";
import { AnimatedCounter } from "../components/motion/AnimatedCounter";
import { SpotlightCard } from "../components/motion/SpotlightCard";
import {
  ArchitecturalDivider,
  EASE_OUT_EXPO,
  InteractiveCapitalCurve,
  OrbitalCorridorMap,
  ParallaxFrame,
  RadialProgressRing,
  SCROLL_VIEWPORT,
  TextMaskReveal,
} from "../components/motion/MotionPrimitives";

export default function Vision() {
  usePageSeo({
    title: "Vision 2033 | Global Brand House",
    description:
      "Our long-term Vision 2033 — launching full global operations for ELITE GROUP across fashion, beverages, digital productivity, and brand holdings after 13 years of dedicated building.",
    path: "/vision",
  });
  const { config } = useSiteConfig();

  const currentYear = new Date().getFullYear();
  const originYear = 2020;
  const launchYear = 2033;
  const elapsedYears = Math.max(1, Math.min(launchYear - originYear, currentYear - originYear));
  const progressPct = Math.round((elapsedYears / (launchYear - originYear)) * 100);

  return (
    <div className="space-y-20 pb-16">
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
          className="text-xs font-semibold uppercase tracking-[0.24em] text-primary"
        >
          2020 Origin → 2033 Full Global Launch
        </motion.p>
        <h1 className="font-heading text-4xl md:text-6xl font-semibold tracking-tight gold-gradient">
          <TextMaskReveal immediate delay={0.05}>
            {config.visionHeadline || "Vision 2033 · Global Brand House"}
          </TextMaskReveal>
        </h1>
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.14, ease: EASE_OUT_EXPO }}
          className="text-base md:text-lg text-zinc-400 leading-relaxed"
        >
          {config.vision}
        </motion.p>
      </div>

      {/* 2033 Launch Horizon Ring + Brand Evolution Curve */}
      <div className="space-y-8">
        <motion.section
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={SCROLL_VIEWPORT}
          transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
          className="max-w-5xl mx-auto"
        >
          <SpotlightCard active className="p-8 sm:p-12 bg-[#0b0b10]">
            <div className="grid md:grid-cols-12 gap-8 items-center">
              <div className="md:col-span-5 flex justify-center">
                <RadialProgressRing
                  percent={progressPct}
                  size={196}
                  strokeWidth={11}
                  label={`${progressPct}%`}
                  sublabel="2020 → 2033 journey"
                />
              </div>
              <div className="md:col-span-7 space-y-5 text-center md:text-left">
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">
                  Full Operations Milestone
                </p>
                <h2 className="font-mono text-5xl sm:text-6xl font-semibold tracking-tight gold-gradient tabular-nums">
                  <AnimatedCounter value="2033" durationMs={1200} />
                </h2>
                <p className="text-xs sm:text-sm uppercase tracking-[0.2em] text-zinc-400">
                  13-Year Brand Building Horizon (Est. 2020)
                </p>
                <div className="space-y-2.5 pt-2">
                  <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.35, ease: EASE_OUT_EXPO }}
                      style={{ width: `${progressPct}%` }}
                      className="h-full bg-gradient-to-r from-primary/80 via-primary to-[#f6e7b2] origin-left rounded-full"
                    />
                  </div>
                  <div className="flex justify-between text-xs text-zinc-400 font-mono tabular-nums">
                    <span>Origin: 2020</span>
                    <span>Year {elapsedYears} of 13</span>
                    <span>Launch: 2033</span>
                  </div>
                </div>
              </div>
            </div>
          </SpotlightCard>
        </motion.section>

        <div className="max-w-5xl mx-auto">
          <InteractiveCapitalCurve />
        </div>
      </div>

      <ArchitecturalDivider />

      {/* Brand House Ecosystem */}
      <section className="space-y-12">
        <div className="text-center space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">
            Multi-Division Ecosystem
          </p>
          <h2 className="font-heading text-3xl md:text-4xl font-semibold text-zinc-50">
            Architecture of an Enduring Brand
          </h2>
          <p className="max-w-2xl mx-auto text-sm md:text-base text-zinc-400">
            Three synergistic pillars driving every consumer product, digital experience, and flagship partnership opening in 2033.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-7">
          {[
            {
              title: "Iconic Consumer Labels",
              desc: "Distinctive physical products led by ELITE 1M FASHION and Elite Soft Drink—engineered for immediate shelf and street recognition.",
              icon: Sparkles,
            },
            {
              title: "Smart Digital Ecosystem",
              desc: "Seamless online flagship, productivity OS, and connected digital experiences built under ELITE 1M SMART ONLINE সলিউশন.",
              icon: Layers,
            },
            {
              title: "ELITE VENTURES Holdings",
              desc: "Long-term stewardship, trademark authority, and strategic global partnerships unifying the entire house under one standard.",
              icon: Crown,
            },
          ].map((eco, i) => (
            <motion.div
              key={eco.title}
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={SCROLL_VIEWPORT}
              transition={{ duration: 0.6, delay: i * 0.09, ease: EASE_OUT_EXPO }}
              className="h-full"
            >
              <SpotlightCard className="p-8 space-y-4 h-full">
                <div className="w-11 h-11 rounded-xl border border-primary/25 bg-primary/10 flex items-center justify-center">
                  <eco.icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-heading text-2xl font-semibold text-zinc-100">{eco.title}</h3>
                <p className="text-sm text-zinc-400 leading-relaxed">{eco.desc}</p>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Global Corridors 2033 Panoramic + Interactive Orbital Map */}
      <div className="space-y-8">
        <ParallaxFrame offsetY={18}>
          <motion.section
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={SCROLL_VIEWPORT}
            transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
            className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#111114] min-h-[380px] flex items-center group"
          >
            <img
              src={LOCAL_ASSETS.brandHorizon2033}
              alt="Vision 2033 futuristic global skyline horizon"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover opacity-65 transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#07070a]/95 via-[#07070a]/72 to-[#07070a]/25" />
            <div className="relative z-10 p-10 sm:p-16 max-w-3xl space-y-6">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">
                International Footprint · 2033
              </p>
              <h2 className="font-heading text-3xl md:text-5xl font-semibold text-white">
                One Brand Across Global Corridors
              </h2>
              <p className="text-base text-zinc-200 leading-relaxed">
                From our 2020 origin in Dhaka and active coordination in Malaysia and Saudi Arabia to flagship retail presence in Dubai, London, and Singapore by 2033.
              </p>
              <p className="text-xs font-mono tracking-[0.18em] text-primary uppercase">
                {config.globalCorridors}
              </p>
            </div>
          </motion.section>
        </ParallaxFrame>

        <OrbitalCorridorMap />
      </div>
    </div>
  );
}
