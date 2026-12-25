import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Circle,
  Compass,
  Crown,
  Layers,
  Sparkles,
} from "lucide-react";
import { Link } from "react-router-dom";
import { sanitizeImageSrc } from "@/lib/utils";
import { usePageSeo } from "../hooks/usePageSeo";
import { useExecutiveChat } from "../context/ChatContext";
import {
  BRAND_SHOWCASE_SLIDES,
  DEFAULT_GROWTH,
  DEFAULT_MILESTONES,
  DIVISION_READINESS,
  LOCAL_ASSETS,
} from "../lib/defaults";
import { AnimatedCounter } from "../components/motion/AnimatedCounter";
import { SpotlightCard } from "../components/motion/SpotlightCard";
import {
  ArchitecturalDivider,
  EASE_OUT_EXPO,
  InteractiveCapitalCurve,
  MiniSparkline,
  RadialProgressRing,
  SCROLL_VIEWPORT,
  TextMaskReveal,
} from "../components/motion/MotionPrimitives";

type MilestoneFilter = "all" | "completed" | "upcoming";

function ReadinessTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: Array<{ value: number }>;
  label?: string;
}) {
  if (!active || !payload || payload.length === 0) return null;
  const val = Number(payload[0].value || 0);
  return (
    <div className="rounded-xl border border-primary/35 bg-[#0d0d12]/95 backdrop-blur-md px-4 py-3 shadow-2xl space-y-1">
      <p className="text-xs font-medium text-zinc-400">Year {label}</p>
      <p className="font-mono text-lg font-semibold text-zinc-50 tabular-nums">
        {val}% Ready
      </p>
      <p className="text-[11px] text-primary">Projected Launch Readiness</p>
    </div>
  );
}

export default function Dashboard() {
  usePageSeo({
    title: "Brand Launch Hub (2020–2033) | GLOBAL ELITE 1M TEAM",
    description:
      "Executive brand readiness overview tracking GLOBAL ELITE 1M TEAM from our 2020 origin toward full global operations launch in 2033 across four flagship divisions.",
    path: "/dashboard",
  });

  const { openChat } = useExecutiveChat();
  const [milestoneFilter, setMilestoneFilter] = useState<MilestoneFilter>("all");
  const [activeSlideIdx, setActiveSlideIdx] = useState(0);

  const currentYear = new Date().getFullYear();
  const yearsTotal = 2033 - 2020;
  const yearsCompleted = Math.max(1, Math.min(yearsTotal, currentYear - 2020));
  const timelinePct = Math.round((yearsCompleted / yearsTotal) * 100);
  const yearsRemaining = Math.max(0, 2033 - currentYear);

  const avgDivisionReadiness = Math.round(
    DIVISION_READINESS.reduce((sum, d) => sum + d.readiness, 0) / DIVISION_READINESS.length
  );

  const chartData = useMemo(
    () =>
      DEFAULT_GROWTH.map((pt) => ({
        year: pt.month,
        readiness: pt.amount,
      })),
    []
  );

  const filteredMilestones = useMemo(() => {
    if (milestoneFilter === "completed") return DEFAULT_MILESTONES.filter((m) => m.completed);
    if (milestoneFilter === "upcoming") return DEFAULT_MILESTONES.filter((m) => !m.completed);
    return DEFAULT_MILESTONES;
  }, [milestoneFilter]);

  const completedCount = DEFAULT_MILESTONES.filter((m) => m.completed).length;
  const activeSlide = BRAND_SHOWCASE_SLIDES[activeSlideIdx] || BRAND_SHOWCASE_SLIDES[0];

  return (
    <div className="space-y-12 pb-20">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-white/[0.08] pb-8">
        <div className="space-y-2.5 max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-primary">
            Global Brand House · 2020 – 2033
          </p>
          <h1 className="font-heading text-4xl sm:text-5xl font-semibold tracking-tight gold-gradient">
            <TextMaskReveal immediate delay={0.04}>
              Brand Launch Hub
            </TextMaskReveal>
          </h1>
          <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
            Tracking creative development, identity standards, and operational readiness across all four flagship divisions ahead of full global launch in 2033.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 self-start lg:self-auto">
          <Link
            to="/portfolio"
            className="inline-flex items-center gap-2 h-11 px-5 rounded-full border border-white/15 hover:border-primary/45 hover:text-primary text-xs font-semibold text-zinc-200 transition-colors whitespace-nowrap"
          >
            Explore Divisions
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <button
            type="button"
            onClick={() => openChat("Summarize our 2020 to 2033 brand readiness across all divisions.")}
            className="inline-flex items-center gap-2 h-11 px-5 rounded-full bg-primary text-zinc-950 hover:brightness-110 text-xs font-semibold transition-all cursor-pointer whitespace-nowrap"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Ask Brand Advisor
          </button>
        </div>
      </div>

      {/* Primary Readiness Bento */}
      <div className="grid lg:grid-cols-12 gap-6 items-stretch">
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
          className="lg:col-span-5 h-full"
        >
          <SpotlightCard active className="p-7 sm:p-8 h-full flex flex-col justify-between gap-7">
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1">
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-primary">
                  13-Year Journey
                </p>
                <h2 className="font-heading text-2xl font-semibold text-zinc-50">
                  Launch Countdown
                </h2>
              </div>
              <span className="font-mono text-xs text-zinc-400 tabular-nums">
                2020 → 2033
              </span>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-7 py-2">
              <RadialProgressRing
                percent={timelinePct}
                size={156}
                strokeWidth={10}
                label={`${timelinePct}%`}
                sublabel="journey elapsed"
              />

              <div className="flex-1 w-full space-y-4">
                <div className="space-y-1">
                  <p className="text-xs text-zinc-400">Full Operations Target</p>
                  <p className="font-mono text-4xl font-semibold text-zinc-50 tabular-nums">
                    <AnimatedCounter value="2033" />
                  </p>
                </div>

                <div className="space-y-2 pt-3 border-t border-white/[0.08]">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-zinc-400">Years Remaining</span>
                    <span className="font-mono text-primary tabular-nums">{yearsRemaining} yrs</span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-white/[0.08] overflow-hidden">
                    <motion.div
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 1.2, ease: EASE_OUT_EXPO }}
                      style={{ width: `${timelinePct}%` }}
                      className="h-full origin-left rounded-full bg-gradient-to-r from-primary/70 via-primary to-[#f3df9b]"
                    />
                  </div>
                  <p className="font-mono text-[11px] text-zinc-500 tabular-nums">
                    Started 2020 · Year {yearsCompleted} of {yearsTotal}
                  </p>
                </div>
              </div>
            </div>
          </SpotlightCard>
        </motion.div>

        <div className="lg:col-span-7 grid sm:grid-cols-2 gap-5">
          {[
            {
              label: "Origin Year",
              value: "2020",
              note: "Brand journey & mandate established",
              icon: Compass,
              sparkValues: [12, 24, 42, 64, 78, 90, 100],
              highlight: true,
            },
            {
              label: "Flagship Divisions",
              value: "04",
              note: "Fashion · Soft Drink · Smart OS · Ventures",
              icon: Layers,
              sparkValues: null,
              highlight: false,
            },
            {
              label: "Concept Readiness",
              value: `${avgDivisionReadiness}%`,
              note: "Average identity & showcase completion",
              icon: Sparkles,
              sparkValues: DIVISION_READINESS.map((d) => d.readiness),
              highlight: false,
            },
            {
              label: "Global Launch Year",
              value: "2033",
              note: "Full commercial operations activation",
              icon: Crown,
              sparkValues: null,
              highlight: false,
            },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.55, delay: 0.06 + i * 0.06, ease: EASE_OUT_EXPO }}
              className="h-full"
            >
              <SpotlightCard
                active={stat.highlight}
                className="p-6 h-full flex flex-col justify-between gap-4"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-medium text-zinc-400">{stat.label}</span>
                  <stat.icon className="w-4 h-4 text-primary shrink-0" />
                </div>

                <div className="space-y-1">
                  <p className="font-mono text-2xl sm:text-3xl font-semibold text-zinc-50 tabular-nums">
                    {stat.value}
                  </p>
                  <p className="text-xs text-zinc-500">{stat.note}</p>
                </div>

                {stat.sparkValues ? (
                  <div className="pt-1">
                    <MiniSparkline values={stat.sparkValues} />
                  </div>
                ) : (
                  <div className="pt-2 border-t border-white/[0.06] flex items-center justify-between text-xs">
                    <span className="text-zinc-500">Roadmap</span>
                    <Link
                      to="/timeline"
                      className="inline-flex items-center gap-1 text-primary hover:underline whitespace-nowrap shrink-0"
                    >
                      Inspect
                      <ArrowUpRight className="w-3 h-3" />
                    </Link>
                  </div>
                )}
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Multi-Year Readiness Curve Chart */}
      <motion.div
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={SCROLL_VIEWPORT}
        transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
      >
        <SpotlightCard tilt={false} className="p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/[0.07] pb-5">
            <div className="space-y-1">
              <h2 className="font-heading text-2xl font-semibold text-zinc-50">
                Brand Readiness Progression
              </h2>
              <p className="text-xs sm:text-sm text-zinc-400">
                Planned operational maturity from founding concept (2020) to full global launch (2033)
              </p>
            </div>
            <span className="font-mono text-xs uppercase tracking-wider text-primary">
              13-Year Blueprint
            </span>
          </div>

          <div className="h-[320px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="brandReadinessArea" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#e2be53" stopOpacity={0.34} />
                    <stop offset="95%" stopColor="#e2be53" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.06)" />
                <XAxis dataKey="year" stroke="#71717a" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis
                  domain={[0, 100]}
                  stroke="#71717a"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(value) => `${value}%`}
                />
                <Tooltip content={<ReadinessTooltip />} />
                <Area
                  type="monotone"
                  dataKey="readiness"
                  stroke="#e2be53"
                  strokeWidth={2.5}
                  fillOpacity={1}
                  fill="url(#brandReadinessArea)"
                  activeDot={{ r: 5, fill: "#f3df9b", stroke: "#050507", strokeWidth: 2 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </SpotlightCard>
      </motion.div>

      {/* Interactive Brand Showcase Deck */}
      <motion.div
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={SCROLL_VIEWPORT}
        transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
      >
        <SpotlightCard active tilt={false} className="overflow-hidden">
          <div className="grid lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-5 p-7 sm:p-9 flex flex-col justify-between gap-6">
              <div className="space-y-3">
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-primary">
                  {activeSlide.label}
                </p>
                <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-zinc-50 leading-snug">
                  {activeSlide.title}
                </h2>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  {activeSlide.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {BRAND_SHOWCASE_SLIDES.map((slide, idx) => {
                  const active = idx === activeSlideIdx;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => setActiveSlideIdx(idx)}
                      className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                        active
                          ? "border-primary/60 bg-primary/15 text-primary"
                          : "border-white/10 bg-white/[0.02] text-zinc-400 hover:text-zinc-100"
                      }`}
                    >
                      {slide.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-7 bg-[#060609] border-t lg:border-t-0 lg:border-l border-white/[0.08] p-5 sm:p-7 flex items-center justify-center">
              <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-white/10 bg-black">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeSlide.id}
                    src={sanitizeImageSrc(activeSlide.url, LOCAL_ASSETS.brandHeritage)}
                    alt={activeSlide.title}
                    loading="lazy"
                    decoding="async"
                    initial={{ opacity: 0, scale: 1.03, filter: "blur(5px)" }}
                    animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                    exit={{ opacity: 0, scale: 0.99, filter: "blur(4px)" }}
                    transition={{ duration: 0.38, ease: EASE_OUT_EXPO }}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </AnimatePresence>
              </div>
            </div>
          </div>
        </SpotlightCard>
      </motion.div>

      {/* Bottom Split: Division Readiness Bars (7 cols) + Key Milestones Tracker (5 cols) */}
      <div className="grid lg:grid-cols-12 gap-6 items-start">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={SCROLL_VIEWPORT}
          transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
          className="lg:col-span-7"
        >
          <SpotlightCard tilt={false} className="p-6 sm:p-8 space-y-6">
            <div className="space-y-1 border-b border-white/[0.07] pb-5">
              <h2 className="font-heading text-2xl font-semibold text-zinc-50">
                Division Launch Readiness
              </h2>
              <p className="text-xs sm:text-sm text-zinc-400">
                Current concept and pre-launch maturity across our four flagship brands
              </p>
            </div>

            <div className="space-y-6">
              {DIVISION_READINESS.map((div, idx) => (
                <div key={div.id} className="space-y-2.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div className="space-y-0.5">
                      <Link
                        to={div.link}
                        className="text-sm font-semibold text-zinc-100 hover:text-primary transition-colors inline-flex items-center gap-1.5"
                      >
                        {div.name}
                        <ArrowUpRight className="w-3.5 h-3.5 text-primary/75" />
                      </Link>
                      <p className="text-xs text-zinc-500">
                        {div.category} · {div.phase}
                      </p>
                    </div>
                    <span className="font-mono text-xs text-primary font-semibold tabular-nums">
                      {div.readiness}% · {div.launchWindow}
                    </span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-white/[0.06] overflow-hidden">
                    <motion.div
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={SCROLL_VIEWPORT}
                      transition={{ duration: 0.95, delay: idx * 0.08, ease: EASE_OUT_EXPO }}
                      style={{ width: `${div.readiness}%` }}
                      className="h-full origin-left rounded-full bg-gradient-to-r from-primary/80 to-[#f3df9b]"
                    />
                  </div>
                  <p className="text-xs text-zinc-400">{div.milestone}</p>
                </div>
              ))}
            </div>
          </SpotlightCard>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={SCROLL_VIEWPORT}
          transition={{ duration: 0.65, delay: 0.08, ease: EASE_OUT_EXPO }}
          className="lg:col-span-5"
        >
          <SpotlightCard tilt={false} className="p-6 sm:p-8 space-y-6">
            <div className="space-y-4 border-b border-white/[0.07] pb-5">
              <div className="flex items-baseline justify-between gap-3">
                <div>
                  <h2 className="font-heading text-2xl font-semibold text-zinc-50">
                    Key Milestones
                  </h2>
                  <p className="text-xs text-zinc-400 mt-0.5">
                    2020–2033 brand checkpoints
                  </p>
                </div>
                <span className="font-mono text-xs text-primary tabular-nums shrink-0">
                  {completedCount}/{DEFAULT_MILESTONES.length} Done
                </span>
              </div>

              <div className="inline-flex items-center gap-1 p-1 rounded-xl border border-white/10 bg-[#07070a]">
                {(
                  [
                    { id: "all", label: "All" },
                    { id: "completed", label: "Completed" },
                    { id: "upcoming", label: "Upcoming" },
                  ] as const
                ).map((f) => {
                  const active = milestoneFilter === f.id;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setMilestoneFilter(f.id)}
                      className={`relative px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                        active ? "text-zinc-950" : "text-zinc-400 hover:text-zinc-100"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="dash-ms-filter"
                          transition={{ type: "spring", stiffness: 380, damping: 32 }}
                          className="absolute inset-0 rounded-lg bg-primary"
                          aria-hidden="true"
                        />
                      )}
                      <span className="relative z-10">{f.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-5">
              {filteredMilestones.map((ms, i) => (
                <motion.div
                  key={ms.id}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.35, delay: i * 0.04, ease: EASE_OUT_EXPO }}
                  className="flex gap-3.5"
                >
                  <div className="relative pt-0.5 shrink-0">
                    {ms.completed ? (
                      <CheckCircle2 className="w-5 h-5 text-primary" />
                    ) : (
                      <Circle className="w-5 h-5 text-zinc-600" />
                    )}
                    {i !== filteredMilestones.length - 1 && (
                      <div className="absolute top-6 left-2.5 w-px h-10 bg-white/10" />
                    )}
                  </div>
                  <div className="space-y-1 pb-3">
                    <div className="flex flex-wrap items-baseline gap-2">
                      <h3
                        className={`text-sm font-semibold leading-none ${
                          ms.completed ? "text-zinc-100" : "text-zinc-400"
                        }`}
                      >
                        {ms.title}
                      </h3>
                      <span className="text-[11px] font-mono text-primary/80 tabular-nums">
                        · {ms.date}
                      </span>
                    </div>
                    <p className="text-xs text-zinc-400 leading-relaxed">{ms.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </SpotlightCard>
        </motion.div>
      </div>

      <ArchitecturalDivider />

      <InteractiveCapitalCurve />
    </div>
  );
}
