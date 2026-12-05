import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
} from "recharts";
import {
  TrendingUp,
  TrendingDown,
  Target,
  BarChart3,
  LineChart,
  Table2,
  Lock,
  ShieldAlert,
  ArrowUpRight,
} from "lucide-react";
import { Link } from "react-router-dom";
import type { DailyProgressEntry } from "../../services/firebase";
import type { SiteConfigData } from "../../lib/defaults";
import {
  computeSeriesMetrics,
  formatSignedUsd,
  formatUsdClean,
  type SeriesDayPoint,
} from "../../lib/seriesStats";
import { SpotlightCard } from "../motion/SpotlightCard";
import { EASE_OUT_EXPO, SCROLL_VIEWPORT } from "../motion/MotionPrimitives";

type SeriesViewMode = "daily-pnl" | "equity" | "table";

interface SeriesProgressTrackerProps {
  config: SiteConfigData;
  dailyEntries: DailyProgressEntry[];
  loading?: boolean;
  showDashboardLink?: boolean;
}

function DailyPnlTooltip({
  active,
  payload,
}: {
  active?: boolean;
  payload?: Array<{ payload: SeriesDayPoint }>;
}) {
  if (!active || !payload || payload.length === 0) return null;
  const pt = payload[0].payload;
  const isProfit = pt.pnl >= 0;

  return (
    <div className="rounded-xl border border-primary/35 bg-[#0b0b10]/95 backdrop-blur-md px-4 py-3 shadow-2xl space-y-1.5 min-w-[190px]">
      <div className="flex items-center justify-between gap-4 text-xs text-zinc-400">
        <span className="font-medium text-zinc-200">Day {pt.dayNumber}</span>
        <span className="font-mono">{pt.date}</span>
      </div>
      <div className="flex items-baseline justify-between gap-4">
        <span className="text-xs text-zinc-400">Daily P&L</span>
        <span
          className={`font-mono text-base font-semibold tabular-nums ${
            isProfit ? "text-emerald-400" : "text-rose-400"
          }`}
        >
          {formatSignedUsd(pt.pnl)}
        </span>
      </div>
      <div className="flex items-baseline justify-between gap-4 border-t border-white/10 pt-1.5">
        <span className="text-xs text-zinc-400">Balance</span>
        <span className="font-mono text-sm font-semibold text-primary tabular-nums">
          {formatUsdClean(pt.balance)}
        </span>
      </div>
      {pt.tradesCount > 0 && (
        <p className="text-[11px] font-mono text-zinc-400 pt-0.5 tabular-nums">
          {pt.tradesCount} Trades · {pt.winsCount}W / {pt.lossesCount}L
        </p>
      )}
      {pt.notes && (
        <p className="text-[11px] text-zinc-400 max-w-[220px] leading-snug pt-0.5">
          {pt.notes}
        </p>
      )}
    </div>
  );
}

function EquityTooltip({
  active,
  payload,
}: {
  active?: boolean;
  payload?: Array<{ payload: { label: string; balance: number; date: string; pnl: number } }>;
}) {
  if (!active || !payload || payload.length === 0) return null;
  const pt = payload[0].payload;

  return (
    <div className="rounded-xl border border-primary/35 bg-[#0b0b10]/95 backdrop-blur-md px-4 py-3 shadow-2xl space-y-1">
      <p className="text-xs text-zinc-400">
        {pt.label} · {pt.date}
      </p>
      <p className="font-mono text-base font-semibold text-primary tabular-nums">
        {formatUsdClean(pt.balance)}
      </p>
      {pt.label !== "Start" && (
        <p
          className={`font-mono text-xs tabular-nums ${
            pt.pnl >= 0 ? "text-emerald-400" : "text-rose-400"
          }`}
        >
          Session: {formatSignedUsd(pt.pnl)}
        </p>
      )}
    </div>
  );
}

export function SeriesProgressTracker({
  config,
  dailyEntries,
  loading = false,
  showDashboardLink = false,
}: SeriesProgressTrackerProps) {
  const [viewMode, setViewMode] = useState<SeriesViewMode>("daily-pnl");

  const series1 = useMemo(
    () =>
      computeSeriesMetrics(
        dailyEntries,
        "series-1",
        Number(config.series1Start ?? 600),
        Number(config.series1Target ?? 5000)
      ),
    [dailyEntries, config.series1Start, config.series1Target]
  );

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

  const readinessToSeries2 = Math.min(
    100,
    Math.max(0, (series1.currentBalance / Math.max(1, series1.targetBalance)) * 100)
  );

  return (
    <div className="space-y-6">
      {/* Series 01 Daily Profit & Loss Chart + Live Progress */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={SCROLL_VIEWPORT}
        transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
      >
        <SpotlightCard active tilt={false} className="p-6 sm:p-8 space-y-6 bg-[#0a0a0f]">
          {/* Header & View Switcher */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-white/[0.08] pb-5">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2.5 text-xs">
                <span className="font-semibold uppercase tracking-[0.2em] text-primary">
                  Series 01 · {config.series1Status || "Active"}
                </span>
                <span aria-hidden="true" className="text-zinc-600">·</span>
                <span className="font-mono text-zinc-400 tabular-nums">
                  {formatUsdClean(series1.startBalance)} → {formatUsdClean(series1.targetBalance)}
                </span>
                <span aria-hidden="true" className="text-zinc-600">·</span>
                <span className="text-zinc-400">
                  {series1.daysLogged} {series1.daysLogged === 1 ? "Day Logged" : "Days Logged"}
                </span>
              </div>
              <h3 className="font-heading text-2xl sm:text-3xl font-semibold text-zinc-50">
                Series 01 Daily Profit &amp; Loss Chart
              </h3>
              <p className="text-xs sm:text-sm text-zinc-400">
                প্রতিদিনের প্রফিট ও লস অনুযায়ী সরাসরি একাউন্ট ব্যালেন্স এবং $5,000 লক্ষ্যের লাইভ প্রোগ্রেস হিসাব হয়।
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 self-start lg:self-auto">
              <div
                className="inline-flex items-center gap-1 p-1 rounded-xl border border-white/10 bg-[#060609]"
                role="tablist"
                aria-label="Series 01 chart mode"
              >
                {(
                  [
                    { id: "daily-pnl", label: "Daily P&L", icon: BarChart3 },
                    { id: "equity", label: "Equity Curve", icon: LineChart },
                    { id: "table", label: "Daily Log", icon: Table2 },
                  ] as const
                ).map((tab) => {
                  const isActive = viewMode === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setViewMode(tab.id)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                        isActive
                          ? "bg-primary text-zinc-950 font-semibold"
                          : "text-zinc-400 hover:text-zinc-100"
                      }`}
                    >
                      <tab.icon className="w-3.5 h-3.5" />
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {showDashboardLink && (
                <Link
                  to="/dashboard"
                  className="inline-flex items-center gap-1.5 h-9 px-4 rounded-xl border border-white/15 hover:border-primary/50 hover:text-primary text-xs font-medium text-zinc-200 transition-colors whitespace-nowrap shrink-0"
                >
                  Full Dashboard
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              )}
            </div>
          </div>

          {/* Series 01 Real-Time KPI Summary */}
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-3.5">
            <div className="rounded-xl border border-white/[0.07] bg-[#07070b] p-4 space-y-1">
              <p className="text-[11px] text-zinc-500">Starting Capital</p>
              <p className="font-mono text-lg sm:text-xl font-semibold text-zinc-100 tabular-nums">
                {formatUsdClean(series1.startBalance)}
              </p>
            </div>
            <div className="rounded-xl border border-primary/25 bg-primary/[0.04] p-4 space-y-1">
              <p className="text-[11px] text-zinc-400">Current Balance</p>
              <p className="font-mono text-lg sm:text-xl font-semibold text-primary tabular-nums">
                {formatUsdClean(series1.currentBalance)}
              </p>
            </div>
            <div className="rounded-xl border border-white/[0.07] bg-[#07070b] p-4 space-y-1">
              <p className="text-[11px] text-zinc-500">Total Daily P&amp;L</p>
              <p
                className={`font-mono text-lg sm:text-xl font-semibold tabular-nums flex items-center gap-1.5 ${
                  series1.totalPnl >= 0 ? "text-emerald-400" : "text-rose-400"
                }`}
              >
                {series1.totalPnl >= 0 ? (
                  <TrendingUp className="w-4 h-4 shrink-0" />
                ) : (
                  <TrendingDown className="w-4 h-4 shrink-0" />
                )}
                {formatSignedUsd(series1.totalPnl)}
              </p>
            </div>
            <div className="rounded-xl border border-white/[0.07] bg-[#07070b] p-4 space-y-1">
              <p className="text-[11px] text-zinc-500">Profit / Loss Days</p>
              <p className="font-mono text-base sm:text-lg font-semibold text-zinc-100 tabular-nums">
                <span className="text-emerald-400">{series1.profitDays}W</span>
                <span className="text-zinc-600 mx-1.5">/</span>
                <span className="text-rose-400">{series1.lossDays}L</span>
              </p>
            </div>
            <div className="col-span-2 lg:col-span-1 rounded-xl border border-white/[0.07] bg-[#07070b] p-4 space-y-1">
              <p className="text-[11px] text-zinc-500">Remaining to Target</p>
              <p className="font-mono text-lg sm:text-xl font-semibold text-zinc-100 tabular-nums">
                {formatUsdClean(series1.remainingToTarget)}
              </p>
            </div>
          </div>

          {/* Live Auto-Calculated Goal Progress Bar */}
          <div className="space-y-2 rounded-xl border border-white/[0.07] bg-[#060609] p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-medium text-zinc-300">
                Series 01 Target Progress ({formatUsdClean(series1.startBalance)} → {formatUsdClean(series1.targetBalance)})
              </span>
              <span className="font-mono font-semibold text-primary tabular-nums">
                {series1.progressPct.toFixed(1)}% Completed
              </span>
            </div>
            <div className="h-2.5 w-full rounded-full bg-white/[0.07] overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${Math.max(series1.daysLogged > 0 ? 2 : 0, series1.progressPct)}%` }}
                transition={{ duration: 0.9, ease: EASE_OUT_EXPO }}
                className="h-full rounded-full bg-gradient-to-r from-primary/80 via-primary to-emerald-400"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-zinc-500 tabular-nums">
              <span>Baseline: {formatUsdClean(series1.startBalance)}</span>
              {series1.latestEntry ? (
                <span>
                  Latest Session (Day {series1.latestEntry.dayNumber}):{" "}
                  <strong className={series1.latestEntry.pnl >= 0 ? "text-emerald-400" : "text-rose-400"}>
                    {formatSignedUsd(series1.latestEntry.pnl)}
                  </strong>
                </span>
              ) : (
                <span>Awaiting Day 01 session log</span>
              )}
              <span>Target: {formatUsdClean(series1.targetBalance)}</span>
            </div>
          </div>

          {/* Chart / Log Viewport */}
          {loading ? (
            <div className="h-[290px] w-full rounded-xl bg-white/[0.03] animate-pulse" />
          ) : series1.points.length === 0 ? (
            <div className="rounded-xl border border-dashed border-white/15 bg-[#060609] p-8 sm:p-10 text-center space-y-3">
              <BarChart3 className="w-8 h-8 text-primary/70 mx-auto" />
              <div className="space-y-1 max-w-lg mx-auto">
                <p className="text-sm font-medium text-zinc-200">
                  Series 01 Daily Profit &amp; Loss Chart Ready (${series1.startBalance.toLocaleString("en-US")} Baseline)
                </p>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  এখনো কোনো দিনের প্রফিট বা লস এন্ট্রি যুক্ত করা হয়নি। Admin Panel থেকে Daily Progress আপডেট করার সাথে সাথে এখানে প্রতিদিনের প্রফিট/লস বার ও প্রোগ্রেস গ্রাফ স্বয়ংক্রিয়ভাবে দেখানো হবে।
                </p>
              </div>
            </div>
          ) : viewMode === "table" ? (
            <div className="overflow-x-auto rounded-xl border border-white/[0.08]">
              <table className="w-full text-left text-xs">
                <thead className="bg-white/[0.03] text-zinc-400 border-b border-white/[0.08]">
                  <tr>
                    <th className="py-3 px-4 font-medium">Day</th>
                    <th className="py-3 px-4 font-medium">Date</th>
                    <th className="py-3 px-4 font-medium text-right">Daily P&amp;L</th>
                    <th className="py-3 px-4 font-medium text-right">Ending Balance</th>
                    <th className="py-3 px-4 font-medium text-right">Trades (W/L)</th>
                    <th className="py-3 px-4 font-medium">Notes</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.05]">
                  {series1.points
                    .slice()
                    .reverse()
                    .map((pt) => (
                      <tr key={pt.id} className="hover:bg-white/[0.02]">
                        <td className="py-2.5 px-4 font-mono text-zinc-200 whitespace-nowrap">
                          Day {String(pt.dayNumber).padStart(2, "0")}
                        </td>
                        <td className="py-2.5 px-4 font-mono text-zinc-400 whitespace-nowrap">
                          {pt.date}
                        </td>
                        <td
                          className={`py-2.5 px-4 font-mono text-right font-semibold tabular-nums whitespace-nowrap ${
                            pt.pnl >= 0 ? "text-emerald-400" : "text-rose-400"
                          }`}
                        >
                          {formatSignedUsd(pt.pnl)}
                        </td>
                        <td className="py-2.5 px-4 font-mono text-right text-primary tabular-nums whitespace-nowrap">
                          {formatUsdClean(pt.balance)}
                        </td>
                        <td className="py-2.5 px-4 font-mono text-right text-zinc-300 tabular-nums whitespace-nowrap">
                          {pt.tradesCount > 0 ? `${pt.tradesCount} (${pt.winsCount}W/${pt.lossesCount}L)` : "—"}
                        </td>
                        <td className="py-2.5 px-4 text-zinc-400 max-w-xs truncate">
                          {pt.notes || "—"}
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          ) : viewMode === "equity" ? (
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={series1.equitySeries}>
                  <defs>
                    <linearGradient id="series1EquityArea" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#e2be53" stopOpacity={0.35} />
                      <stop offset="95%" stopColor="#e2be53" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.06)" />
                  <XAxis dataKey="label" stroke="#71717a" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis
                    stroke="#71717a"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(v) => `$${v}`}
                    domain={["auto", "auto"]}
                  />
                  <Tooltip content={<EquityTooltip />} />
                  <ReferenceLine
                    y={series1.startBalance}
                    stroke="rgba(255,255,255,0.22)"
                    strokeDasharray="4 4"
                  />
                  <Area
                    type="monotone"
                    dataKey="balance"
                    stroke="#e2be53"
                    strokeWidth={2.5}
                    fillOpacity={1}
                    fill="url(#series1EquityArea)"
                    activeDot={{ r: 5, fill: "#f3df9b", stroke: "#050507", strokeWidth: 2 }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={series1.points}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.06)" />
                  <XAxis dataKey="label" stroke="#71717a" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis
                    stroke="#71717a"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(v) => `${v < 0 ? "-" : ""}$${Math.abs(v)}`}
                  />
                  <ReferenceLine y={0} stroke="rgba(255,255,255,0.25)" />
                  <Tooltip cursor={{ fill: "rgba(255,255,255,0.04)" }} content={<DailyPnlTooltip />} />
                  <Bar dataKey="pnl" radius={[5, 5, 5, 5]} maxBarSize={44}>
                    {series1.points.map((pt) => (
                      <Cell
                        key={pt.id}
                        fill={pt.pnl >= 0 ? "#10b981" : "#f43f5e"}
                        fillOpacity={0.9}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}

          {/* Risk Notice */}
          <div className="pt-2 border-t border-white/[0.07] flex items-start gap-2.5 text-[11px] text-zinc-400 leading-relaxed">
            <ShieldAlert className="w-3.5 h-3.5 text-primary/80 shrink-0 mt-0.5" aria-hidden="true" />
            <span>
              Risk Disclaimer: Trading involves substantial financial risk. Past performance does not guarantee future results. Visitors should make independent financial decisions.
            </span>
          </div>
        </SpotlightCard>
      </motion.div>

      {/* Upcoming Series 02 Card ($5K -> $100K) */}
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

              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-mono tabular-nums">
                  <span className="text-zinc-400 flex items-center gap-1.5">
                    <Target className="w-3.5 h-3.5 text-primary" />
                    {series2.daysLogged > 0
                      ? `Series 02 Live Progress (${series2.daysLogged} Days)`
                      : "Series 02 Launch Readiness (via Series 01)"}
                  </span>
                  <span className="text-primary font-semibold">
                    {(series2.daysLogged > 0 ? series2.progressPct : readinessToSeries2).toFixed(1)}%
                  </span>
                </div>
                <div className="h-2 w-full rounded-full bg-white/[0.07] overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{
                      width: `${Math.max(
                        4,
                        series2.daysLogged > 0 ? series2.progressPct : readinessToSeries2
                      )}%`,
                    }}
                    viewport={SCROLL_VIEWPORT}
                    transition={{ duration: 1, ease: EASE_OUT_EXPO }}
                    className="h-full rounded-full bg-gradient-to-r from-primary/60 to-primary"
                  />
                </div>
                <p className="text-[11px] font-mono text-zinc-500 tabular-nums">
                  {series2.daysLogged > 0
                    ? `Current Equity: ${formatUsdClean(series2.currentBalance)} · Net P&L: ${formatSignedUsd(series2.totalPnl)}`
                    : `Series 01 Equity: ${formatUsdClean(series1.currentBalance)} / ${formatUsdClean(series1.targetBalance)} required to launch`}
                </p>
              </div>
            </div>
          </div>
        </SpotlightCard>
      </motion.div>
    </div>
  );
}
