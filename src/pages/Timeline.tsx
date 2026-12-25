import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { Milestone, Flag, Rocket, Shield, Crown } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { getTimeline } from "../services/firebase";
import { DEFAULT_TIMELINE } from "../lib/defaults";
import { usePageSeo } from "../hooks/usePageSeo";
import { SpotlightCard } from "../components/motion/SpotlightCard";
import {
  ArchitecturalDivider,
  EASE_OUT_EXPO,
  InteractiveCapitalCurve,
  SCROLL_VIEWPORT,
  TextMaskReveal,
} from "../components/motion/MotionPrimitives";

const iconMap: Record<string, any> = {
  Rocket,
  Shield,
  Milestone,
  Flag,
  Crown,
};

function isLegacyTimeline(items: any[]): boolean {
  if (!Array.isArray(items) || items.length === 0) return true;
  return items.some((ev) => {
    const text = `${ev?.year || ""} ${ev?.title || ""} ${ev?.desc || ""}`.toLowerCase();
    return text.includes("2025") || text.includes("2030") || text.includes("trading") || text.includes("funder");
  });
}

export default function Timeline() {
  usePageSeo({
    title: "2020–2033 Brand Roadmap | GLOBAL ELITE 1M TEAM",
    description:
      "Multi-year brand chronology of GLOBAL ELITE 1M TEAM (ELITE GROUP) from our 2020 origin to full global operations launch in 2033.",
    path: "/timeline",
  });

  const [events, setEvents] = useState<any[]>(DEFAULT_TIMELINE);
  const timelineRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 80%"],
  });
  const spineScaleY = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
    restDelta: 0.001,
  });
  const beaconTop = useTransform(spineScaleY, [0, 1], ["0%", "100%"]);

  useEffect(() => {
    getTimeline().then((data) => {
      if (data && data.length > 0 && !isLegacyTimeline(data)) {
        setEvents(data);
      } else {
        setEvents(DEFAULT_TIMELINE);
      }
    });
  }, []);

  return (
    <div className="space-y-16 pb-16">
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
          className="text-xs font-semibold uppercase tracking-[0.24em] text-primary"
        >
          13-Year Brand Chronology · 2020 – 2033
        </motion.p>
        <h1 className="font-heading text-4xl md:text-6xl font-semibold tracking-tight gold-gradient">
          <TextMaskReveal immediate delay={0.05}>
            2020–2033 Roadmap
          </TextMaskReveal>
        </h1>
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.14, ease: EASE_OUT_EXPO }}
          className="text-base md:text-lg text-zinc-400 leading-relaxed"
        >
          Every milestone from our founding origin in 2020 through prototyping, pilot releases, and full global operations launch in 2033.
        </motion.p>
      </div>

      <ArchitecturalDivider />

      <div ref={timelineRef} className="relative max-w-4xl mx-auto">
        {/* Static Track */}
        <div className="absolute left-6 md:left-1/2 md:-translate-x-px top-0 bottom-0 w-px bg-white/10" />
        {/* Scroll-Driven Luminous Gold Spine */}
        <motion.div
          style={{ scaleY: spineScaleY }}
          className="absolute left-6 md:left-1/2 md:-translate-x-px top-0 bottom-0 w-[2px] bg-gradient-to-b from-primary via-[#f6e7b2] to-primary/25 origin-top pointer-events-none"
        />
        {/* Scroll-Tracked Specular Beacon */}
        <motion.div
          style={{ top: beaconTop }}
          className="hidden md:block absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full bg-[#f6e7b2] shadow-[0_0_20px_rgba(226,190,83,0.95)] pointer-events-none z-20"
          aria-hidden="true"
        />

        <div className="space-y-10">
          {events.map((event, i) => {
            const Icon = iconMap[event.icon] || Milestone;
            const isActive = event.status === "current";
            const isCompleted = event.status === "completed";
            const isEven = i % 2 === 0;

            return (
              <div
                key={event.id || i}
                className={`relative flex flex-col md:flex-row items-start md:items-center gap-6 ${
                  isEven ? "md:flex-row-reverse" : ""
                }`}
              >
                <motion.div
                  initial={{ opacity: 0, y: 24, x: isEven ? 24 : -24 }}
                  whileInView={{ opacity: 1, y: 0, x: 0 }}
                  viewport={SCROLL_VIEWPORT}
                  transition={{ duration: 0.65, delay: 0.05, ease: EASE_OUT_EXPO }}
                  className="pl-16 md:pl-0 w-full md:w-[45%]"
                >
                  <SpotlightCard active={isActive} className="p-7 space-y-3">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-mono font-semibold text-primary tabular-nums">{event.year}</span>
                      <span className="capitalize text-zinc-400 font-medium">
                        {isActive ? "Current Phase" : event.status}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-9 h-9 rounded-lg border flex items-center justify-center shrink-0 ${
                          isActive || isCompleted
                            ? "border-primary/40 bg-primary/10 text-primary"
                            : "border-white/10 bg-white/[0.03] text-zinc-500"
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                      <h3 className="font-heading text-2xl font-semibold text-zinc-100">
                        {event.title}
                      </h3>
                    </div>
                    <p className="text-sm text-zinc-400 leading-relaxed">
                      {event.desc}
                    </p>
                  </SpotlightCard>
                </motion.div>

                {/* Kinetic Timeline Node */}
                <motion.div
                  initial={{ scale: 0.6, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ type: "spring", stiffness: 320, damping: 20, delay: 0.08 }}
                  className="absolute left-6 md:static md:w-[10%] -translate-x-1/2 md:translate-x-0 flex justify-center z-10 top-7"
                >
                  <div className="relative flex items-center justify-center">
                    {isActive && (
                      <motion.span
                        animate={{ scale: [1, 1.9, 1], opacity: [0.6, 0, 0.6] }}
                        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute w-7 h-7 rounded-full bg-primary/35 pointer-events-none"
                        aria-hidden="true"
                      />
                    )}
                    <div
                      className={`w-4 h-4 rounded-full border-2 bg-[#09090b] relative z-10 ${
                        isActive || isCompleted ? "border-primary bg-primary/35" : "border-zinc-700"
                      }`}
                    />
                  </div>
                </motion.div>

                <div className="hidden md:block md:w-[45%]" />
              </div>
            );
          })}
        </div>
      </div>

      <div className="max-w-5xl mx-auto pt-4">
        <InteractiveCapitalCurve />
      </div>
    </div>
  );
}
