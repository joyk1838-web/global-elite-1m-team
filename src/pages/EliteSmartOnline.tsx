import { useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Pause,
  Play,
  ShoppingBag,
  Sparkles,
  Volume2,
  VolumeX,
} from "lucide-react";
import { Link } from "react-router-dom";
import { sanitizeHref } from "@/lib/utils";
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

interface FilmBeat {
  id: string;
  label: string;
  timeLabel: string;
  startSec: number;
  endSec: number;
  headline: string;
  detail: string;
}

const FILM_BEATS: FilmBeat[] = [
  {
    id: "problem",
    label: "Problem",
    timeLabel: "00s",
    startSec: 0,
    endSec: 5,
    headline: "Too many tasks, fragmented goals, scattered reminders",
    detail:
      "Modern teams lose momentum across disconnected chats, spreadsheets, and missed follow-ups.",
  },
  {
    id: "promise",
    label: "Promise",
    timeLabel: "05s",
    startSec: 5,
    endSec: 8,
    headline: "Give your workflow structured clarity",
    detail:
      "One unified digital workspace engineered to convert daily ambitions into calm, repeatable execution.",
  },
  {
    id: "product",
    label: "Product",
    timeLabel: "08s",
    startSec: 8,
    endSec: 12,
    headline: "ELITE 1M SMART ONLINE সলিউশন",
    detail:
      "Life and business operations simplified—unlocking focus, speed, and transparent team coordination.",
  },
  {
    id: "features",
    label: "Features",
    timeLabel: "12s",
    startSec: 12,
    endSec: 23,
    headline: "Plan your days · Manage tasks · Track progress",
    detail:
      "Interactive calendar planning, priority queues, and live completion telemetry synced across web and mobile.",
  },
  {
    id: "payoff",
    label: "Payoff",
    timeLabel: "23s",
    startSec: 23,
    endSec: 27,
    headline: "Achieve more · Organize smarter",
    detail:
      "Productivity redefined for founders, operators, and emerging online teams scaling toward 2030.",
  },
  {
    id: "outro",
    label: "Outro",
    timeLabel: "27s",
    startSec: 27,
    endSec: 32,
    headline: "Future Project · ELITE GROUP Digital OS",
    detail:
      "Currently in concept and architecture planning under GLOBAL ELITE 1M TEAM (ELITE TEAM 07).",
  },
];

const SOLUTION_PILLARS = [
  {
    num: "01",
    category: "Schedule · Calendar Engine",
    title: "Plan Your Days",
    summary:
      "Structured day-by-day execution timelines that align team deadlines, study blocks, and operational reviews without calendar noise.",
  },
  {
    num: "02",
    category: "Workflow · Priority Queues",
    title: "Manage Your Tasks",
    summary:
      "Focused task lists with clear ownership, instant filtering, and distraction-free status updates built for fast online execution.",
  },
  {
    num: "03",
    category: "Analytics · Real-Time Telemetry",
    title: "Track Your Progress",
    summary:
      "Visual completion metrics, weekly consistency curves, and milestone readiness scoring that keep every objective measurable.",
  },
];

const SOLUTION_PHASES = [
  {
    period: "Phase 01 · 2026",
    title: "Future Project Architecture & Internal Prototype",
    detail:
      "Validating task schemas, mobile-first scheduling flows, and executive telemetry dashboards across ELITE TEAM 07 operations.",
  },
  {
    period: "Phase 02 · 2027",
    title: "Private Beta for Team & Community Operators",
    detail:
      "Rolling out early-access digital workspaces with bilingual Bangla-English workflow templates and milestone tracking.",
  },
  {
    period: "Phase 03 · 2028 – 2030",
    title: "Public Launch & Storefront Integration",
    detail:
      "Opening ELITE 1M SMART ONLINE সলিউশন as a full SaaS productivity suite synchronized with ELITE GROUP's global ecosystem.",
  },
];

export default function EliteSmartOnline() {
  usePageSeo({
    title: "ELITE 1M SMART ONLINE সলিউশন — Future Project | GLOBAL ELITE 1M TEAM",
    description:
      "ELITE 1M SMART ONLINE সলিউশন — an upcoming Future Project by GLOBAL ELITE 1M TEAM (ELITE GROUP) redefining online task management, daily planning, and progress analytics.",
    path: "/elite-smart-online",
  });

  const { config } = useSiteConfig();
  const { openChat } = useExecutiveChat();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [activeBeatIndex, setActiveBeatIndex] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);

  const safeShopUrl = sanitizeHref(config.shopUrl, "");
  const activeBeat = FILM_BEATS[activeBeatIndex] || FILM_BEATS[0];

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video) return;
    const t = video.currentTime;
    setCurrentTime(t);
    const matchedIndex = FILM_BEATS.findIndex(
      (b) => t >= b.startSec && t < b.endSec
    );
    if (matchedIndex !== -1 && matchedIndex !== activeBeatIndex) {
      setActiveBeatIndex(matchedIndex);
    }
  };

  const handleSelectBeat = (index: number) => {
    setActiveBeatIndex(index);
    const beat = FILM_BEATS[index];
    const video = videoRef.current;
    if (!video || !beat) return;
    video.currentTime = beat.startSec;
    setCurrentTime(beat.startSec);
    if (video.paused) {
      video.play().then(() => setIsPlaying(true)).catch(() => {});
    }
  };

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
          src={LOCAL_ASSETS.eliteSmartOnlineVideo}
          autoPlay
          loop
          muted={isMuted}
          playsInline
          preload="auto"
          onTimeUpdate={handleTimeUpdate}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          className="w-full h-full object-cover object-center scale-[1.01]"
        />
        {/* Measured Contrast Scrims matching Obsidian + Subtle Cobalt Atmospheric Glow */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#050507]/92 via-[#050507]/68 to-[#050507]/38" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050507] via-[#050507]/25 to-[#050507]/72" />
      </div>

      {/* Foreground Content Layered Over Video Background */}
      <div className="relative z-10 -mt-[100vh]">
        {/* 1. Full-Viewport Hero Stage + Beat-by-Beat Interactive Scrubber */}
        <section className="min-h-screen max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-10 flex flex-col justify-between gap-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-2 text-xs font-medium text-zinc-300 hover:text-primary transition-colors min-h-[40px]"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to Project Portfolio
            </Link>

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
                    Pause
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5" />
                    Play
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

          <div className="max-w-3xl space-y-5 my-auto py-4">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
              className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs"
            >
              <span className="font-semibold uppercase tracking-[0.2em] text-primary">
                FUTURE PROJECT
              </span>
              <span aria-hidden="true" className="text-zinc-500">·</span>
              <span className="text-zinc-200">GLOBAL ELITE 1M TEAM</span>
              <span aria-hidden="true" className="text-zinc-500">·</span>
              <span className="text-zinc-300">Digital Productivity OS</span>
            </motion.div>

            <div className="space-y-2.5">
              <h1
                className="font-heading font-semibold tracking-tight leading-[1.06] gold-gradient"
                style={{ fontSize: "clamp(2.15rem, 4.6vw, 4.15rem)" }}
              >
                <TextMaskReveal immediate delay={0.04}>
                  ELITE 1M SMART ONLINE সলিউশন
                </TextMaskReveal>
              </h1>
              <p className="text-sm sm:text-base font-medium tracking-[0.16em] uppercase text-zinc-200">
                Future Project · Productivity Redefined, Beat by Beat
              </p>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.14, ease: EASE_OUT_EXPO }}
              className="text-base sm:text-lg text-zinc-200/95 leading-relaxed max-w-2xl"
            >
              An upcoming smart digital productivity and operations platform designed to help founders, teams, and learners plan daily schedules, manage complex tasks, and track measurable progress in one unified online workspace.
            </motion.p>

            {/* Active Beat Narrative Readout */}
            <div className="rounded-2xl border border-blue-400/25 bg-[#070b14]/80 backdrop-blur-md p-5 sm:p-6 max-w-2xl space-y-1.5">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-blue-400 uppercase tracking-[0.16em]">
                  {activeBeat.label} · Future Concept
                </span>
                <span className="font-mono text-zinc-400 tabular-nums">
                  {Math.floor(currentTime).toString().padStart(2, "0")}s / 30s
                </span>
              </div>
              <p className="font-heading text-lg sm:text-xl font-semibold text-zinc-50">
                {activeBeat.headline}
              </p>
              <p className="text-sm text-zinc-300 leading-relaxed">{activeBeat.detail}</p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.22, ease: EASE_OUT_EXPO }}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <button
                type="button"
                onClick={() =>
                  openChat(
                    "Explain the Future Project architecture and workflow modules of ELITE 1M SMART ONLINE সলিউশন."
                  )
                }
                className="inline-flex items-center gap-2 h-11 px-6 rounded-full bg-primary text-zinc-950 hover:brightness-110 text-xs sm:text-sm font-semibold transition-all cursor-pointer whitespace-nowrap shrink-0"
              >
                <Sparkles className="w-4 h-4" />
                Ask AI Strategist
              </button>

              <Link
                to="/dashboard"
                className="inline-flex items-center gap-2 h-11 px-5 rounded-full border border-white/25 bg-black/45 backdrop-blur-md hover:border-primary/60 hover:text-primary text-xs sm:text-sm font-medium text-zinc-100 transition-colors whitespace-nowrap shrink-0"
              >
                Live Series 01 Tracker
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </div>

          {/* Interactive 6-Chapter Timeline Strip (matching film structure) */}
          <div className="pt-4 border-t border-white/15 space-y-2.5">
            <div className="flex items-center justify-between text-[11px] text-zinc-400">
              <span>Interactive Concept Timeline — Click any beat to jump</span>
              <span className="font-mono tabular-nums text-blue-300">0s — 30s</span>
            </div>
            <div
              className="grid grid-cols-3 sm:grid-cols-6 gap-2"
              role="tablist"
              aria-label="Solution concept timeline chapters"
            >
              {FILM_BEATS.map((beat, idx) => {
                const isSelected = idx === activeBeatIndex;
                return (
                  <button
                    key={beat.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => handleSelectBeat(idx)}
                    className={`min-h-[44px] px-3 py-2 rounded-xl border text-left transition-all cursor-pointer flex items-center justify-between gap-2 ${
                      isSelected
                        ? "border-blue-400 bg-blue-500/25 text-white shadow-[0_0_24px_rgba(59,130,246,0.28)]"
                        : "border-white/15 bg-black/55 backdrop-blur-md text-zinc-300 hover:border-white/35 hover:text-white"
                    }`}
                  >
                    <span className="text-xs font-semibold truncate">{beat.label}</span>
                    <span className="font-mono text-[10px] text-zinc-400 tabular-nums shrink-0">
                      {beat.timeLabel}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* 2. Key Specification Strip */}
        <section className="bg-[#050507]/75 backdrop-blur-md border-y border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
            <div className="space-y-1">
              <p className="font-mono text-2xl sm:text-3xl font-semibold text-primary tabular-nums">
                Future Project
              </p>
              <p className="text-xs text-zinc-400">Current Initiative Stage</p>
            </div>
            <div className="space-y-1">
              <p className="font-mono text-2xl sm:text-3xl font-semibold text-zinc-50 tabular-nums">
                2026 – 2030
              </p>
              <p className="text-xs text-zinc-400">Build &amp; Launch Horizon</p>
            </div>
            <div className="space-y-1">
              <p className="font-mono text-2xl sm:text-3xl font-semibold text-blue-400 tabular-nums">
                03 Pillars
              </p>
              <p className="text-xs text-zinc-400">Days · Tasks · Progress</p>
            </div>
            <div className="space-y-1">
              <p className="font-mono text-2xl sm:text-3xl font-semibold text-zinc-50 tabular-nums">
                ELITE 07
              </p>
              <p className="text-xs text-zinc-400">Engineering Division</p>
            </div>
          </div>
        </section>

        {/* 3. Smart Online Solution Capabilities */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 bg-[#07070a]/78 backdrop-blur-md border border-white/10 rounded-2xl p-6 sm:p-8">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                Future Project Blueprint
              </p>
              <h2 className="font-heading text-3xl sm:text-4xl font-semibold tracking-tight text-zinc-50">
                Organized From Day One
              </h2>
            </div>
            <p className="max-w-md text-sm text-zinc-300 leading-relaxed">
              Designed around the three core pillars previewed above—calendar clarity, structured task control, and transparent goal progress tracking.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {SOLUTION_PILLARS.map((pillar, idx) => (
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

        {/* 4. Development Sequence & Connected Ecosystem */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 rounded-2xl border border-white/10 bg-[#07070a]/82 backdrop-blur-md p-7 sm:p-9 space-y-6">
              <div className="space-y-1.5">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                  Future Project Roadmap
                </p>
                <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-zinc-50">
                  Engineering &amp; Rollout Sequence
                </h2>
              </div>

              <div className="divide-y divide-white/10">
                {SOLUTION_PHASES.map((phase) => (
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
                  Navigate across our active trading education hub and upcoming ELITE GROUP ventures.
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
                    <p className="text-xs text-zinc-400">All planned initiatives (2025–2030)</p>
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
                    <p className="text-xs text-zinc-400">Pre-launch streetwear &amp; footwear</p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-zinc-400 group-hover:text-primary shrink-0 transition-colors" />
                </Link>

                <Link
                  to="/elite-soft-drink"
                  className="py-4 flex items-center justify-between gap-4 group"
                >
                  <div>
                    <p className="text-sm font-semibold text-zinc-100 group-hover:text-primary transition-colors">
                      ELITE SOFT DRINK
                    </p>
                    <p className="text-xs text-zinc-400">Flagship beverage division showcase</p>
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
                      <p className="text-xs text-zinc-400">Pre-launch commerce portal</p>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-primary shrink-0" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
