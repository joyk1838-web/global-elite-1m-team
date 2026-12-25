import { motion } from "framer-motion";
import { Award, Compass, Globe, Layers, Sparkles } from "lucide-react";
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

const brandPillars = [
  {
    icon: Sparkles,
    title: "Timeless Brand Craft",
    desc: "Every silhouette, bottle, garment tag, and digital interface is crafted to age gracefully rather than chase temporary trends.",
    status: "Core Standard",
  },
  {
    icon: Award,
    title: "Uncompromising Quality",
    desc: "From formulation R&D for Elite Soft Drink to textile curation for ELITE 1M FASHION, quality precedes speed at every milestone.",
    status: "Non-Negotiable",
  },
  {
    icon: Layers,
    title: "Unified House Architecture",
    desc: "Four distinct divisions linked under one recognizable obsidian and champagne-gold identity standard.",
    status: "In Progress",
  },
  {
    icon: Compass,
    title: "Long-Horizon Patience",
    desc: "Begun in 2020 with a deliberate 13-year build window—prioritizing depth, readiness, and trust ahead of our 2033 launch.",
    status: "2020 – 2033",
  },
  {
    icon: Globe,
    title: "Global Cultural Reach",
    desc: "Designed in Dhaka, Malaysia, and Saudi Arabia with international standards ready for Dubai, London, and Singapore.",
    status: "Horizon Goal",
  },
];

export default function Mission() {
  usePageSeo({
    title: "Brand Mission | GLOBAL ELITE 1M TEAM",
    description:
      "Discover the brand-building mission of GLOBAL ELITE 1M TEAM (ELITE GROUP) — crafting enduring global labels from our 2020 origin to full operations launch in 2033.",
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
          Est. 2020 · Purpose &amp; Brand Mandate
        </motion.p>
        <h1 className="font-heading text-4xl md:text-6xl font-semibold tracking-tight gold-gradient">
          <TextMaskReveal immediate delay={0.05}>
            {config.missionHeadline || "Our Brand Mission"}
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

      {/* Three-Phase Brand Building Mandate */}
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
            Brand House Mandate
          </p>
          <h2 className="font-heading text-3xl md:text-4xl font-semibold tracking-tight text-zinc-50">
            Three Chapters From Origin to Launch
          </h2>
          <p className="text-base text-zinc-400 leading-relaxed">
            Real brands earn trust over years of quiet craftsmanship, disciplined prototyping, and consistent delivery.
          </p>
        </div>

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
                horizon: "2020 – 2025",
                phase: "Heritage & Identity",
                desc: "Defining the ELITE monogram, brand philosophy, leadership alignment, and foundational creative archive.",
              },
              {
                num: "02",
                horizon: "2026 – 2031",
                phase: "Craft & Prototyping",
                desc: "Developing interactive digital previews, beverage reserve formulations, footwear drops, and pilot supply chains.",
              },
              {
                num: "03",
                horizon: "2033 Launch",
                phase: "Full Global Operations",
                desc: "Activating all four flagship divisions worldwide under ELITE GROUP with enduring retail and digital presence.",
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
                    <span className="font-mono text-[11px] text-zinc-400 uppercase tracking-wider tabular-nums">
                      {item.horizon}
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

      {/* Core Brand Pillars Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {brandPillars.map((pillar, i) => (
          <motion.div
            key={pillar.title}
            initial={{ opacity: 0, y: 22, scale: 0.97 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={SCROLL_VIEWPORT}
            transition={{ duration: 0.55, delay: i * 0.07, ease: EASE_OUT_EXPO }}
            className="h-full"
          >
            <SpotlightCard className="p-7 space-y-4 h-full">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl border border-primary/25 bg-primary/10 flex items-center justify-center">
                  <pillar.icon className="w-5 h-5 text-primary" />
                </div>
                <span className="text-xs text-zinc-400 font-medium">{pillar.status}</span>
              </div>
              <h3 className="font-heading text-2xl font-semibold text-zinc-100">{pillar.title}</h3>
              <p className="text-sm text-zinc-400 leading-relaxed">{pillar.desc}</p>
            </SpotlightCard>
          </motion.div>
        ))}
      </div>

      {/* Craft Philosophy Split */}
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
              Brand Standard
            </p>
            <h2 className="font-heading text-3xl md:text-4xl font-semibold text-zinc-50">
              Built to Be Remembered
            </h2>
            <div className="space-y-4 text-base text-zinc-400 leading-relaxed">
              <p>
                We are not chasing overnight hype. Since 2020, every choice inside GLOBAL ELITE 1M TEAM has been guided by one question: will this stand proudly on a global shelf in 2033 and beyond?
              </p>
              <p>
                Our promise rests on honest craftsmanship, unmistakable design authority, and a team united by patience and shared purpose.
              </p>
            </div>
            <div className="flex items-center gap-8 pt-4 border-t border-white/10">
              <div>
                <span className="font-mono text-2xl font-semibold gold-text tabular-nums">2020</span>
                <p className="text-xs text-zinc-400 mt-1">Origin Year</p>
              </div>
              <div className="w-px h-10 bg-white/10" />
              <div>
                <span className="font-mono text-2xl font-semibold gold-text tabular-nums">2033</span>
                <p className="text-xs text-zinc-400 mt-1">Full Operations Launch</p>
              </div>
              <div className="w-px h-10 bg-white/10" />
              <div>
                <span className="font-mono text-2xl font-semibold gold-text tabular-nums">04</span>
                <p className="text-xs text-zinc-400 mt-1">Flagship Divisions</p>
              </div>
            </div>
          </div>
          <ParallaxFrame offsetY={16}>
            <div className="relative rounded-2xl overflow-hidden border border-primary/20 shadow-2xl group">
              <img
                src={LOCAL_ASSETS.brandHeritage}
                alt="ELITE GROUP Brand Genesis Atelier established in 2020"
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
