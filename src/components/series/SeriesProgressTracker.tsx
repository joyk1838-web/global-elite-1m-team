import { useMemo } from "react";
import { motion } from "framer-motion";
import { Target, Lock } from "lucide-react";
import type { DailyProgressEntry } from "../../services/firebase";
import type { SiteConfigData } from "../../lib/defaults";
import {
  computeSeriesMetrics,
  formatSignedUsd,
  formatUsdClean,
} from "../../lib/seriesStats";
import { SpotlightCard } from "../motion/SpotlightCard";
import { EASE_OUT_EXPO, SCROLL_VIEWPORT } from "../motion/MotionPrimitives";

interface SeriesProgressTrackerProps {
  config: SiteConfigData;
  dailyEntries?: DailyProgressEntry[];
  loading?: boolean;
  showDashboardLink?: boolean;
}

export function SeriesProgressTracker({
  config,
  dailyEntries = [],
}: SeriesProgressTrackerProps) {
  const series2 = useMemo(
    () =>
      computeSeriesMetrics(
        dailyEntries,
        "series-2",
        Number(config.series2Start ?? 5000),
        Number(config.series2Target ?? 100000)
      ),
    [dailyEntries, config.series2Start, config.series2Target]
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={SCROLL_VIEWPORT}
      transition={{ duration: 0.6, delay: 0.06, ease: EASE_OUT_EXPO }}
    >
      <SpotlightCard tilt={false} className="p-6 sm:p-8 bg-[#08080c] border-white/[0.09]">
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-3">
            <div className="flex flex-wrap items-center gap-2.5 text-xs">
              <span className="inline-flex items-center gap-1.5 font-semibold uppercase tracking-[0.2em] text-primary">
                <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                Series 02 · {config.series2Status || "Upcoming"}
              </span>
              <span aria-hidden="true" className="text-zinc-600">·</span>
              <span className="font-mono text-zinc-400">Next Capital Expansion Phase</span>
            </div>
            <h3 className="font-heading text-2xl sm:text-3xl font-semibold text-zinc-50">
              {config.series2Title || "$5K → $100K Capital Expansion"}
            </h3>
            <p className="text-sm text-zinc-400 leading-relaxed max-w-2xl">
              {config.series2Subtitle ||
                "প্রথম সিরিজ ($600 → $5K) সফলভাবে সম্পন্ন হওয়ার পর পরবর্তী ধাপে $5,000 থেকে $100,000 ক্যাপিটাল স্কেলিং সিরিজ।"}
            </p>
            <p className="text-xs text-zinc-500 leading-relaxed">
              {config.series2Note ||
                "Unlocks upon completing Series 01 ($5,000 target) with strict risk management and compounding discipline."}
            </p>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="grid grid-cols-3 gap-4 py-4 border-y border-white/[0.08]">
              <div>
                <p className="font-mono text-lg sm:text-2xl font-semibold text-zinc-100 tabular-nums">
                  {formatUsdClean(series2.startBalance)}
                </p>
                <p className="text-[11px] text-zinc-500">শুরু · Start</p>
              </div>
              <div>
                <p className="font-mono text-lg sm:text-2xl font-semibold text-primary tabular-nums">
                  {formatUsdClean(series2.targetBalance)}
                </p>
                <p className="text-[11px] text-zinc-500">লক্ষ্য · Target</p>
              </div>
              <div>
                <p className="font-mono text-lg sm:text-2xl font-semibold text-zinc-100 tabular-nums">
                  {series2.targetRatio.toFixed(0)}x
                </p>
                <p className="text-[11px] text-zinc-500">Target Ratio</p>
              </div>
            </div>

            {series2.daysLogged > 0 ? (
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-mono tabular-nums">
                  <span className="text-zinc-400 flex items-center gap-1.5">
                    <Target className="w-3.5 h-3.5 text-primary" />
                    Series 02 Live Progress ({series2.daysLogged} Days)
                  </span>
                  <span className="text-primary font-semibold">
                    {series2.progressPct.toFixed(1)}%
                  </span>
                </div>
                <div className="h-2 w-full rounded-full bg-white/[0.07] overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${Math.max(4, series2.progressPct)}%` }}
                    viewport={SCROLL_VIEWPORT}
                    transition={{ duration: 1, ease: EASE_OUT_EXPO }}
                    className="h-full rounded-full bg-gradient-to-r from-primary/60 to-primary"
                  />
                </div>
                <p className="text-[11px] font-mono text-zinc-500 tabular-nums">
                  Current Equity: {formatUsdClean(series2.currentBalance)} · Net P&amp;L:{" "}
                  {formatSignedUsd(series2.totalPnl)}
                </p>
              </div>
            ) : (
              <div className="flex items-center justify-between text-xs font-mono text-zinc-400">
                <span className="flex items-center gap-1.5">
                  <Target className="w-3.5 h-3.5 text-primary" />
                  Upcoming Phase · Series 02
                </span>
                <span className="text-primary">
                  {formatUsdClean(series2.startBalance)} → {formatUsdClean(series2.targetBalance)}
                </span>
              </div>
            )}
          </div>
        </div>
      </SpotlightCard>
    </motion.div>
  );
}
