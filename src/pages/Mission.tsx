import { motion } from "framer-motion";
import { Home as HomeIcon, Car, Globe, Heart, Wallet } from "lucide-react";
import { useSiteConfig } from "../context/SiteContext";
import { LOCAL_ASSETS } from "../lib/defaults";
import { usePageSeo } from "../hooks/usePageSeo";
import { SpotlightCard } from "../components/motion/SpotlightCard";
import {
  ArchitecturalDivider,
  EASE_OUT_EXPO,
  InteractiveCapitalCurve,
  ParallaxFrame,
  SCROLL_VIEWPORT,
  TextMaskReveal,
} from "../components/motion/MotionPrimitives";

const missions = [
  {
    icon: Heart,
    title: "Family Security",
    desc: "Clearing legacy obligations and establishing lasting financial security for our families.",
    status: "Priority",
  },
  {
    icon: HomeIcon,
    title: "Foundation Assets",
    desc: "Building enduring real estate and family equity that anchors long-term stability.",
    status: "In Progress",
  },
  {
    icon: Car,
    title: "Executive Mobility",
    desc: "Equipping leadership with operational mobility aligned with international enterprise standards.",
    status: "Upcoming",
  },
  {
    icon: Globe,
    title: "Global Brand Authority",
    desc: "Expanding ELITE GROUP from a regional venture into an internationally recognized standard.",
    status: "Long Term",
  },
  {
    icon: Wallet,
    title: "Financial Sovereignty",
    desc: "Structuring compounding assets that sustain independent growth across market cycles.",
    status: "Core Objective",
  },
];

export default function Mission() {
  usePageSeo({
    title: "Corporate Mission",
    description:
      "Explore the strategic mandate, three-phase framework, and operating standards of GLOBAL ELITE 1M TEAM.",
    path: "/mission",
  });
  const { config } = useSiteConfig();

  return (
    <div className="space-y-20 pb-16">
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
          className="text-xs font-semibold uppercase tracking-[0.24em] text-primary"
        >
          Future Project · Purpose &amp; Mandate
        </motion.p>
        <h1 className="font-heading text-4xl md:text-6xl font-semibold tracking-tight gold-gradient">
          <TextMaskReveal immediate delay={0.05}>
            {config.missionHeadline || "Future Project Mission"}
          </TextMaskReveal>
        </h1>
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.14, ease: EASE_OUT_EXPO }}
          className="text-base md:text-lg text-zinc-400 leading-relaxed"
        >
          {config.mission}
        </motion.p>
      </div>

      {/* ELITE TEAM 07 Mandate */}
      <motion.section
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={SCROLL_VIEWPORT}
        transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
        className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-[#111117] to-[#0a0a0e] p-8 sm:p-12 lg:p-16 space-y-10"
      >
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/45 to-transparent"
          aria-hidden="true"
        />
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">
            Strategic Mandate
          </p>
          <h2 className="font-heading text-3xl md:text-4xl font-semibold tracking-tight text-zinc-50">
            ELITE TEAM 07 Three-Phase Framework
          </h2>
          <p className="text-base text-zinc-400 leading-relaxed">
            Transforming our capital trajectory through disciplined sequencing and compounding enterprise execution.
          </p>
        </div>

        {/* Visual Phase Connector Beam */}
        <div className="relative">
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={SCROLL_VIEWPORT}
            transition={{ duration: 1.0, ease: EASE_OUT_EXPO }}
            className="hidden md:block absolute top-10 left-[12%] right-[12%] h-px bg-gradient-to-r from-primary/20 via-primary/65 to-primary/20 origin-left pointer-events-none"
            aria-hidden="true"
          />

          <div className="grid md:grid-cols-3 gap-6 relative z-10">
            {[
              {
                num: "01",
                phase: "Foundation Zero",
                desc: "Eliminating structural liabilities and establishing profitable unit economics.",
              },
              {
                num: "02",
                phase: "Asset Accumulation",
                desc: "Deploying cashflow into scalable consumer, financial, and lifestyle ventures.",
              },
              {
                num: "03",
                phase: "Generational Scale",
                desc: "Transitioning into an autonomous, globally diversified holding institution by 2030.",
              },
            ].map((item, idx) => (
              <motion.div
                key={item.phase}
                initial={{ opacity: 0, y: 20, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={SCROLL_VIEWPORT}
                transition={{ duration: 0.55, delay: idx * 0.08, ease: EASE_OUT_EXPO }}
                className="h-full"
              >
                <SpotlightCard className="p-7 bg-[#07070b]/90 space-y-4 h-full">
                  <div className="flex items-center justify-between">
                    <span className="w-8 h-8 rounded-lg border border-primary/40 bg-primary/10 font-mono text-xs font-semibold text-primary flex items-center justify-center tabular-nums">
                      {item.num}
                    </span>
                    <span className="font-mono text-[11px] text-zinc-500 uppercase tracking-wider">
                      Phase {item.num}
                    </span>
                  </div>
                  <h3 className="font-heading text-xl font-semibold text-zinc-100">{item.phase}</h3>
                  <p className="text-sm text-zinc-400 leading-relaxed">{item.desc}</p>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      <ArchitecturalDivider />

      {/* Core Pillars Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {missions.map((mission, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 22, scale: 0.97 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={SCROLL_VIEWPORT}
            transition={{ duration: 0.55, delay: i * 0.07, ease: EASE_OUT_EXPO }}
            className="h-full"
          >
            <SpotlightCard className="p-7 space-y-4 h-full">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl border border-primary/25 bg-primary/10 flex items-center justify-center">
                  <mission.icon className="w-5 h-5 text-primary" />
                </div>
                <span className="text-xs text-zinc-400 font-medium">{mission.status}</span>
              </div>
              <h3 className="font-heading text-2xl font-semibold text-zinc-100">{mission.title}</h3>
              <p className="text-sm text-zinc-400 leading-relaxed">{mission.desc}</p>
            </SpotlightCard>
          </motion.div>
        ))}
      </div>

      {/* Philosophy Split with Sovereign Vault Visual */}
      <motion.section
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={SCROLL_VIEWPORT}
        transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
        className="rounded-3xl border border-white/10 bg-gradient-to-b from-[#111117] to-[#0a0a0e] p-8 sm:p-12 lg:p-16"
      >
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">
              Operating Standard
            </p>
            <h2 className="font-heading text-3xl md:text-4xl font-semibold text-zinc-50">
              Discipline Before Scale
            </h2>
            <div className="space-y-4 text-base text-zinc-400 leading-relaxed">
              <p>
                Sustainable enterprise value is never built on short-term noise. It requires
                consistent operational rigor, clear accountability, and patient capital stewardship.
              </p>
              <p>
                Every milestone reached reflects a shared commitment across our team to build
                institutions that endure for decades.
              </p>
            </div>
            <div className="flex items-center gap-8 pt-4 border-t border-white/10">
              <div>
                <span className="font-mono text-2xl font-semibold gold-text tabular-nums">100%</span>
                <p className="text-xs text-zinc-400 mt-1">Execution Focus</p>
              </div>
              <div className="w-px h-10 bg-white/10" />
              <div>
                <span className="font-mono text-2xl font-semibold gold-text tabular-nums">2030</span>
                <p className="text-xs text-zinc-400 mt-1">Horizon Target</p>
              </div>
            </div>
          </div>
          <ParallaxFrame offsetY={16}>
            <div className="relative rounded-2xl overflow-hidden border border-primary/20 shadow-2xl group">
              <img
                src={LOCAL_ASSETS.ecosystemVault}
                alt="ELITE GROUP sovereign architectural vault"
                loading="lazy"
                decoding="async"
                className="w-full aspect-video object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0e]/75 via-transparent to-transparent" />
            </div>
          </ParallaxFrame>
        </div>
      </motion.section>

      <InteractiveCapitalCurve />
    </div>
  );
}
