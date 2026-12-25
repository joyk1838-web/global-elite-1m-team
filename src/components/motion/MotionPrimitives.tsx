import { useRef, useId, useState, type MouseEvent, type ReactNode } from "react";
import { motion, useMotionValue, useSpring, useScroll, useTransform } from "framer-motion";

export const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];
export const SCROLL_VIEWPORT = { once: true, amount: 0.12 } as const;

interface TextMaskRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  immediate?: boolean;
}

export function TextMaskReveal({
  children,
  className = "",
  delay = 0,
  immediate = false,
}: TextMaskRevealProps) {
  if (immediate) {
    return (
      <span className={`block overflow-hidden ${className}`}>
        <motion.span
          className="block"
          initial={{ y: "105%", opacity: 0, filter: "blur(6px)" }}
          animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
          transition={{ duration: 0.82, delay, ease: EASE_OUT_EXPO }}
        >
          {children}
        </motion.span>
      </span>
    );
  }

  return (
    <span className={`block overflow-hidden ${className}`}>
      <motion.span
        className="block"
        initial={{ y: "105%", opacity: 0, filter: "blur(5px)" }}
        whileInView={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
        viewport={SCROLL_VIEWPORT}
        transition={{ duration: 0.78, delay, ease: EASE_OUT_EXPO }}
      >
        {children}
      </motion.span>
    </span>
  );
}

interface WordStaggerRevealProps {
  text: string;
  className?: string;
  delay?: number;
  immediate?: boolean;
}

export function WordStaggerReveal({
  text,
  className = "",
  delay = 0,
  immediate = false,
}: WordStaggerRevealProps) {
  const words = text.trim().split(/\s+/);

  return (
    <span className={`inline-flex flex-wrap gap-x-[0.28em] ${className}`}>
      {words.map((word, idx) => (
        <span key={`${word}-${idx}`} className="inline-block overflow-hidden align-bottom">
          <motion.span
            className="inline-block"
            initial={{ y: "110%", opacity: 0 }}
            {...(immediate
              ? { animate: { y: "0%", opacity: 1 } }
              : { whileInView: { y: "0%", opacity: 1 }, viewport: SCROLL_VIEWPORT })}
            transition={{
              duration: 0.72,
              delay: delay + idx * 0.055,
              ease: EASE_OUT_EXPO,
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

interface MagneticWrapProps {
  children: ReactNode;
  className?: string;
  strength?: number;
}

export function MagneticWrap({
  children,
  className = "",
  strength = 0.22,
}: MagneticWrapProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 320, damping: 24, mass: 0.5 });
  const y = useSpring(rawY, { stiffness: 320, damping: 24, mass: 0.5 });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    rawX.set(dx * strength);
    rawY.set(dy * strength);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <motion.div
      ref={ref}
      style={{ x, y }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
}

interface ParallaxFrameProps {
  children: ReactNode;
  className?: string;
  offsetY?: number;
}

export function ParallaxFrame({
  children,
  className = "",
  offsetY = 26,
}: ParallaxFrameProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 30,
    restDelta: 0.001,
  });
  const y = useTransform(smoothProgress, [0, 1], [offsetY, -offsetY]);

  return (
    <div ref={containerRef} className={className}>
      <motion.div style={{ y }}>{children}</motion.div>
    </div>
  );
}

export function ArchitecturalDivider({ className = "" }: { className?: string }) {
  return (
    <div className={`relative w-full py-2 flex items-center justify-center ${className}`} aria-hidden="true">
      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={SCROLL_VIEWPORT}
        transition={{ duration: 0.9, ease: EASE_OUT_EXPO }}
        className="w-full h-px bg-gradient-to-r from-transparent via-primary/35 to-transparent origin-center"
      />
      <motion.span
        initial={{ scale: 0, rotate: 45, opacity: 0 }}
        whileInView={{ scale: 1, rotate: 45, opacity: 1 }}
        viewport={SCROLL_VIEWPORT}
        transition={{ duration: 0.5, delay: 0.2, ease: EASE_OUT_EXPO }}
        className="absolute w-2 h-2 border border-primary/60 bg-[#050507]"
      />
    </div>
  );
}

interface RadialProgressRingProps {
  percent: number;
  size?: number;
  strokeWidth?: number;
  label?: string;
  sublabel?: string;
}

export function RadialProgressRing({
  percent,
  size = 168,
  strokeWidth = 10,
  label,
  sublabel,
}: RadialProgressRingProps) {
  const gradId = useId();
  const clamped = Math.max(0, Math.min(100, percent));
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const targetOffset = circumference - (clamped / 100) * circumference;

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90">
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f6e7b2" />
            <stop offset="55%" stopColor="#e2be53" />
            <stop offset="100%" stopColor="#b88e25" />
          </linearGradient>
        </defs>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius - strokeWidth * 0.9}
          fill="none"
          stroke="rgba(226,190,83,0.12)"
          strokeWidth="1"
          strokeDasharray="3 5"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.07)"
          strokeWidth={strokeWidth}
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={`url(#${gradId})`}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: targetOffset }}
          transition={{ duration: 1.35, ease: EASE_OUT_EXPO }}
        />
      </svg>

      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-3">
        {label && (
          <span className="font-mono text-2xl font-semibold text-zinc-50 tabular-nums">
            {label}
          </span>
        )}
        {sublabel && (
          <span className="text-[11px] font-medium text-zinc-400 mt-0.5">{sublabel}</span>
        )}
      </div>
    </div>
  );
}

interface MiniSparklineProps {
  values: number[];
  className?: string;
}

export function MiniSparkline({ values, className = "" }: MiniSparklineProps) {
  const gradId = useId();
  const safeValues = values.length >= 2 ? values : [1, 2];
  const min = Math.min(...safeValues);
  const max = Math.max(...safeValues);
  const range = Math.max(1, max - min);
  const width = 120;
  const height = 36;
  const padY = 4;

  const points = safeValues.map((v, i) => {
    const x = (i / (safeValues.length - 1)) * width;
    const y = height - padY - ((v - min) / range) * (height - padY * 2);
    return { x, y };
  });

  const linePath = points
    .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(" ");
  const areaPath = `${linePath} L ${width} ${height} L 0 ${height} Z`;
  const last = points[points.length - 1];

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className={`w-full h-9 overflow-visible ${className}`}>
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e2be53" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#e2be53" stopOpacity="0" />
        </linearGradient>
      </defs>
      <motion.path
        d={areaPath}
        fill={`url(#${gradId})`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.9, delay: 0.2 }}
      />
      <motion.path
        d={linePath}
        fill="none"
        stroke="#e2be53"
        strokeWidth="1.85"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0.4 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 1.15, ease: EASE_OUT_EXPO }}
      />
      <motion.circle
        cx={last.x}
        cy={last.y}
        r="5.5"
        fill="rgba(226, 190, 83, 0.22)"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.85, duration: 0.35 }}
      />
      <motion.circle
        cx={last.x}
        cy={last.y}
        r="2.8"
        fill="#f6e7b2"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.85, duration: 0.35 }}
      />
    </svg>
  );
}

interface KineticMarqueeProps {
  items: string[];
  className?: string;
}

export function KineticMarquee({ items, className = "" }: KineticMarqueeProps) {
  const repeated = [...items, ...items];

  return (
    <div
      className={`group/marquee relative overflow-hidden border-y border-white/[0.07] bg-[#06060a] py-4 select-none ${className}`}
      style={{
        maskImage: "linear-gradient(to right, transparent 0%, #000 10%, #000 90%, transparent 100%)",
        WebkitMaskImage:
          "linear-gradient(to right, transparent 0%, #000 10%, #000 90%, transparent 100%)",
      }}
    >
      <div className="flex w-max animate-marquee items-center gap-8">
        {repeated.map((label, idx) => (
          <div key={`${label}-${idx}`} className="flex items-center gap-8 shrink-0">
            <span className="font-heading text-xs sm:text-sm font-medium tracking-[0.2em] uppercase text-zinc-300 whitespace-nowrap">
              {label}
            </span>
            <span className="text-primary/65 text-xs" aria-hidden="true">
              ◆
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

interface CapitalStageNode {
  id: string;
  phase: string;
  capital: string;
  horizon: string;
  detail: string;
  x: number;
  y: number;
}

const BRAND_TRAJECTORY_STAGES: CapitalStageNode[] = [
  {
    id: "origin",
    phase: "Brand Genesis",
    capital: "Origin",
    horizon: "2020",
    detail: "Founding mandate established with a patient 13-year commitment to craft an enduring global brand house.",
    x: 56,
    y: 176,
  },
  {
    id: "identity",
    phase: "Identity & HQ",
    capital: "Concept",
    horizon: "2024–26",
    detail: "Unified visual language, digital flagship portal, and interactive Fashion, Beverage & Digital OS previews.",
    x: 245,
    y: 142,
  },
  {
    id: "prototype",
    phase: "Pilot Readiness",
    capital: "Build",
    horizon: "2029–31",
    detail: "Packaging engineering, regional manufacturing partners, and limited pilot drops across key hubs.",
    x: 475,
    y: 92,
  },
  {
    id: "launch",
    phase: "Full Global Launch",
    capital: "2033",
    horizon: "2033",
    detail: "Simultaneous worldwide activation of ELITE 1M FASHION, Elite Soft Drink, Smart Online OS & ELITE VENTURES.",
    x: 684,
    y: 34,
  },
];

export function InteractiveCapitalCurve({ className = "" }: { className?: string }) {
  const [selectedIdx, setSelectedIdx] = useState(3);
  const gradId = useId();
  const activeStage = BRAND_TRAJECTORY_STAGES[selectedIdx] || BRAND_TRAJECTORY_STAGES[0];

  return (
    <div className={`relative overflow-hidden rounded-2xl border border-white/[0.09] bg-gradient-to-b from-[#0b0b12]/95 to-[#06060a]/95 p-5 sm:p-7 space-y-5 ${className}`}>
      <div
        className="pointer-events-none absolute -top-20 right-10 w-64 h-40 rounded-full blur-3xl opacity-20"
        style={{ background: "radial-gradient(circle, rgba(226, 190, 83, 0.4), transparent 70%)" }}
        aria-hidden="true"
      />
      <div className="flex flex-wrap items-center justify-between gap-3 relative z-10">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            Brand Evolution Blueprint
          </p>
          <p className="font-heading text-lg sm:text-xl font-semibold text-zinc-100 mt-0.5">
            2020 Origin → 2033 Full Global Launch
          </p>
        </div>
        <div className="text-right">
          <span className="font-mono text-lg sm:text-xl font-semibold text-primary tabular-nums">
            {activeStage.horizon}
          </span>
          <p className="text-[11px] font-mono text-zinc-400">
            {activeStage.phase} · {activeStage.capital}
          </p>
        </div>
      </div>

      <div className="relative w-full z-10">
        <svg viewBox="0 0 740 215" className="w-full h-auto overflow-visible" role="img" aria-label="Brand evolution curve from 2020 origin to 2033 full global launch">
          <defs>
            <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#94a3b8" />
              <stop offset="45%" stopColor="#e2be53" />
              <stop offset="100%" stopColor="#f8eab9" />
            </linearGradient>
            <linearGradient id={`${gradId}-fill`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="rgba(226, 190, 83, 0.28)" />
              <stop offset="100%" stopColor="rgba(226, 190, 83, 0)" />
            </linearGradient>
            <filter id={`${gradId}-glow`} x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="4" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {[45, 95, 145, 185].map((yLine) => (
            <line
              key={yLine}
              x1="28"
              y1={yLine}
              x2="712"
              y2={yLine}
              stroke="rgba(255,255,255,0.06)"
              strokeDasharray="4 6"
            />
          ))}

          <motion.path
            d="M 56 176 C 145 168, 175 154, 245 142 C 340 126, 390 112, 475 92 C 570 68, 625 46, 684 34 L 684 195 L 56 195 Z"
            fill={`url(#${gradId}-fill)`}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={SCROLL_VIEWPORT}
            transition={{ duration: 0.9, ease: EASE_OUT_EXPO }}
          />

          <motion.path
            d="M 56 176 C 145 168, 175 154, 245 142 C 340 126, 390 112, 475 92 C 570 68, 625 46, 684 34"
            fill="none"
            stroke={`url(#${gradId})`}
            strokeWidth="3"
            strokeLinecap="round"
            filter={`url(#${gradId}-glow)`}
            initial={{ pathLength: 0, opacity: 0.35 }}
            whileInView={{ pathLength: 1, opacity: 1 }}
            viewport={SCROLL_VIEWPORT}
            transition={{ duration: 1.45, ease: EASE_OUT_EXPO }}
          />

          {BRAND_TRAJECTORY_STAGES.map((stage, idx) => {
            const isSelected = idx === selectedIdx;
            return (
              <g
                key={stage.id}
                onClick={() => setSelectedIdx(idx)}
                onMouseEnter={() => setSelectedIdx(idx)}
                className="cursor-pointer"
              >
                <line
                  x1={stage.x}
                  y1={stage.y}
                  x2={stage.x}
                  y2={195}
                  stroke={isSelected ? "rgba(226, 190, 83, 0.5)" : "rgba(255,255,255,0.08)"}
                  strokeDasharray="3 4"
                />
                {isSelected && (
                  <motion.circle
                    cx={stage.x}
                    cy={stage.y}
                    r="15"
                    fill="rgba(226, 190, 83, 0.16)"
                    stroke="rgba(226, 190, 83, 0.5)"
                    strokeWidth="1"
                    animate={{ scale: [0.92, 1.15, 0.92], opacity: [0.7, 1, 0.7] }}
                    transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
                    style={{ transformOrigin: `${stage.x}px ${stage.y}px` }}
                  />
                )}
                <circle
                  cx={stage.x}
                  cy={stage.y}
                  r={isSelected ? 6.5 : 5}
                  fill={isSelected ? "#f6e7b2" : "#0b0b10"}
                  stroke="#e2be53"
                  strokeWidth="2.2"
                />
                <text
                  x={stage.x}
                  y={stage.y - 16}
                  textAnchor="middle"
                  fill={isSelected ? "#f6e7b2" : "#e4e4e7"}
                  fontSize="12"
                  fontFamily="JetBrains Mono, monospace"
                  fontWeight="600"
                >
                  {stage.capital}
                </text>
                <text
                  x={stage.x}
                  y={210}
                  textAnchor="middle"
                  fill={isSelected ? "#e2be53" : "#71717a"}
                  fontSize="10.5"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {stage.horizon}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="pt-3 border-t border-white/[0.07] flex flex-col sm:flex-row sm:items-center justify-between gap-3 relative z-10">
        <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
          <span className="font-semibold text-primary">{activeStage.phase}:</span>{" "}
          {activeStage.detail}
        </p>
        <div className="flex flex-wrap items-center gap-1.5 shrink-0">
          {BRAND_TRAJECTORY_STAGES.map((stage, idx) => (
            <button
              key={stage.id}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              className={`px-2.5 py-1.5 rounded-md font-mono text-[11px] transition-colors cursor-pointer whitespace-nowrap ${
                idx === selectedIdx
                  ? "bg-primary text-zinc-950 font-semibold"
                  : "bg-white/[0.04] text-zinc-400 hover:text-zinc-100"
              }`}
            >
              {stage.horizon}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

interface CorridorHub {
  id: string;
  city: string;
  role: string;
  status: string;
  x: number;
  y: number;
}

const CORRIDOR_HUBS: CorridorHub[] = [
  { id: "london", city: "London", role: "European Brand Flagship Market", status: "Launch 2033", x: 96, y: 62 },
  { id: "riyadh", city: "Saudi Arabia", role: "Active Operations · ELITE TEAM 07", status: "Active Ops", x: 265, y: 120 },
  { id: "dubai", city: "Dubai", role: "Middle East Showcase & Retail Hub", status: "Planned 2031", x: 356, y: 126 },
  { id: "dhaka", city: "Dhaka Origin", role: "Founding Heritage Base (Est. 2020)", status: "Origin 2020", x: 486, y: 132 },
  { id: "malaysia", city: "Malaysia", role: "Regional HQ & Brand Coordination", status: "Active Base", x: 576, y: 162 },
  { id: "singapore", city: "Singapore", role: "APAC Distribution & Logistics Gateway", status: "Launch 2033", x: 658, y: 174 },
];

export function OrbitalCorridorMap({ className = "" }: { className?: string }) {
  const [selectedHubId, setSelectedHubId] = useState("malaysia");
  const activeHub = CORRIDOR_HUBS.find((h) => h.id === selectedHubId) || CORRIDOR_HUBS[4];

  const arcs = [
    { from: CORRIDOR_HUBS[3], to: CORRIDOR_HUBS[1], ctrlX: 375, ctrlY: 66 },
    { from: CORRIDOR_HUBS[3], to: CORRIDOR_HUBS[2], ctrlX: 422, ctrlY: 78 },
    { from: CORRIDOR_HUBS[3], to: CORRIDOR_HUBS[4], ctrlX: 536, ctrlY: 112 },
    { from: CORRIDOR_HUBS[4], to: CORRIDOR_HUBS[5], ctrlX: 618, ctrlY: 136 },
    { from: CORRIDOR_HUBS[1], to: CORRIDOR_HUBS[0], ctrlX: 178, ctrlY: 32 },
  ];

  return (
    <div className={`rounded-2xl border border-white/[0.08] bg-[#07070c]/85 p-5 sm:p-7 space-y-5 ${className}`}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            Global Corridors Network
          </p>
          <p className="font-heading text-lg sm:text-xl font-semibold text-zinc-100 mt-0.5">
            {activeHub.city} · {activeHub.status}
          </p>
        </div>
        <span className="text-xs text-zinc-400">{activeHub.role}</span>
      </div>

      <div className="relative rounded-xl border border-white/[0.06] bg-[#050508] overflow-hidden p-3 sm:p-4">
        <svg viewBox="0 0 740 220" className="w-full h-auto" role="img" aria-label="Global corridors network linking Dhaka, Saudi Arabia, Dubai, London, and Singapore">
          <defs>
            <radialGradient id="corridorHubGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="rgba(226, 190, 83, 0.36)" />
              <stop offset="100%" stopColor="rgba(226, 190, 83, 0)" />
            </radialGradient>
          </defs>

          {/* Architectural longitude & latitude wireframe */}
          {[40, 85, 130, 175].map((y) => (
            <line key={y} x1="20" y1={y} x2="720" y2={y} stroke="rgba(255,255,255,0.04)" />
          ))}
          {[120, 240, 360, 480, 600].map((x) => (
            <line key={x} x1={x} y1="15" x2={x} y2="205" stroke="rgba(255,255,255,0.04)" />
          ))}

          {arcs.map((arc, idx) => (
            <motion.path
              key={idx}
              d={`M ${arc.from.x} ${arc.from.y} Q ${arc.ctrlX} ${arc.ctrlY} ${arc.to.x} ${arc.to.y}`}
              fill="none"
              stroke="rgba(226, 190, 83, 0.42)"
              strokeWidth="1.5"
              strokeDasharray="4 4"
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={SCROLL_VIEWPORT}
              transition={{ duration: 1.15, delay: idx * 0.12, ease: EASE_OUT_EXPO }}
            />
          ))}

          {CORRIDOR_HUBS.map((hub) => {
            const isSelected = hub.id === selectedHubId;
            return (
              <g
                key={hub.id}
                onClick={() => setSelectedHubId(hub.id)}
                onMouseEnter={() => setSelectedHubId(hub.id)}
                className="cursor-pointer"
              >
                <circle cx={hub.x} cy={hub.y} r={isSelected ? 22 : 13} fill="url(#corridorHubGlow)" />
                <circle
                  cx={hub.x}
                  cy={hub.y}
                  r={isSelected ? 6 : 4.5}
                  fill={isSelected ? "#f6e7b2" : "#e2be53"}
                  stroke="#050508"
                  strokeWidth="2"
                />
                <text
                  x={hub.x}
                  y={hub.y + 20}
                  textAnchor="middle"
                  fill={isSelected ? "#fafafa" : "#a1a1aa"}
                  fontSize="11.5"
                  fontWeight={isSelected ? "600" : "500"}
                  fontFamily="Outfit, sans-serif"
                >
                  {hub.city}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {CORRIDOR_HUBS.map((hub) => {
          const isSelected = hub.id === selectedHubId;
          return (
            <button
              key={hub.id}
              type="button"
              onClick={() => setSelectedHubId(hub.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                isSelected
                  ? "bg-primary text-zinc-950 font-semibold"
                  : "border border-white/10 bg-white/[0.02] text-zinc-300 hover:border-primary/40 hover:text-primary"
              }`}
            >
              {hub.city}
            </button>
          );
        })}
      </div>
    </div>
  );
}
