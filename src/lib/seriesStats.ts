import type { DailyProgressEntry } from "../services/firebase";

export interface SeriesDayPoint {
  id: string;
  label: string;
  dayNumber: number;
  date: string;
  pnl: number;
  balance: number;
  cumulativePnl: number;
  tradesCount: number;
  winsCount: number;
  lossesCount: number;
  notes: string;
}

export interface SeriesComputedMetrics {
  seriesKey: "series-1" | "series-2";
  startBalance: number;
  targetBalance: number;
  currentBalance: number;
  totalPnl: number;
  remainingToTarget: number;
  progressPct: number;
  targetRatio: number;
  daysLogged: number;
  profitDays: number;
  lossDays: number;
  breakevenDays: number;
  bestDay: number | null;
  worstDay: number | null;
  latestEntry: SeriesDayPoint | null;
  points: SeriesDayPoint[];
  equitySeries: Array<{ label: string; balance: number; date: string; pnl: number }>;
}

export function computeSeriesMetrics(
  entries: DailyProgressEntry[],
  seriesKey: "series-1" | "series-2",
  rawStartBalance: number,
  rawTargetBalance: number
): SeriesComputedMetrics {
  const startBalance = Number.isFinite(rawStartBalance) && rawStartBalance >= 0 ? rawStartBalance : seriesKey === "series-1" ? 600 : 5000;
  const targetBalance =
    Number.isFinite(rawTargetBalance) && rawTargetBalance > startBalance
      ? rawTargetBalance
      : seriesKey === "series-1"
      ? 5000
      : 100000;

  const filtered = (entries || [])
    .filter((e) => (e.series || "series-1") === seriesKey)
    .slice()
    .sort((a, b) => (a.dayNumber ?? a.order ?? 0) - (b.dayNumber ?? b.order ?? 0));

  let runningBalance = startBalance;
  let totalPnl = 0;
  let profitDays = 0;
  let lossDays = 0;
  let breakevenDays = 0;
  let bestDay: number | null = null;
  let worstDay: number | null = null;

  const points: SeriesDayPoint[] = filtered.map((entry, idx) => {
    const dayNum = Number(entry.dayNumber) || idx + 1;
    const pnl = Number(entry.pnl) || 0;
    runningBalance += pnl;
    totalPnl += pnl;

    if (pnl > 0) profitDays += 1;
    else if (pnl < 0) lossDays += 1;
    else breakevenDays += 1;

    if (bestDay === null || pnl > bestDay) bestDay = pnl;
    if (worstDay === null || pnl < worstDay) worstDay = pnl;

    return {
      id: entry.id,
      label: `D${String(dayNum).padStart(2, "0")}`,
      dayNumber: dayNum,
      date: String(entry.date || ""),
      pnl,
      balance: Number(runningBalance.toFixed(2)),
      cumulativePnl: Number(totalPnl.toFixed(2)),
      tradesCount: Number(entry.tradesCount) || 0,
      winsCount: Number(entry.winsCount) || 0,
      lossesCount: Number(entry.lossesCount) || 0,
      notes: String(entry.notes || ""),
    };
  });

  const equitySeries = [
    {
      label: "Start",
      balance: startBalance,
      date: "Baseline",
      pnl: 0,
    },
    ...points.map((p) => ({
      label: p.label,
      balance: p.balance,
      date: p.date,
      pnl: p.pnl,
    })),
  ];

  const requiredGain = Math.max(1, targetBalance - startBalance);
  const gained = runningBalance - startBalance;
  const progressPct = Math.max(0, Math.min(100, (gained / requiredGain) * 100));
  const remainingToTarget = Math.max(0, targetBalance - runningBalance);
  const targetRatio = startBalance > 0 ? targetBalance / startBalance : 0;

  return {
    seriesKey,
    startBalance,
    targetBalance,
    currentBalance: Number(runningBalance.toFixed(2)),
    totalPnl: Number(totalPnl.toFixed(2)),
    remainingToTarget: Number(remainingToTarget.toFixed(2)),
    progressPct,
    targetRatio,
    daysLogged: points.length,
    profitDays,
    lossDays,
    breakevenDays,
    bestDay,
    worstDay,
    latestEntry: points.length > 0 ? points[points.length - 1] : null,
    points,
    equitySeries,
  };
}

export function formatSignedUsd(value: number): string {
  const abs = Math.abs(value).toLocaleString("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  });
  if (value > 0) return `+$${abs}`;
  if (value < 0) return `-$${abs}`;
  return `$${abs}`;
}

export function formatUsdClean(value: number): string {
  const abs = Math.abs(value).toLocaleString("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  });
  return value < 0 ? `-$${abs}` : `$${abs}`;
}
