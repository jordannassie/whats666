import fs from "node:fs";
import path from "node:path";

export type WatchIndexLabel =
  | "Calm"
  | "Watchful"
  | "Elevated"
  | "High Alert"
  | "Critical";

export type WatchIndexSignal = {
  id: string;
  name: string;
  score: number;
  note: string;
};

export type WatchIndexHistoryPoint = {
  date: string;
  score: number;
};

export type WatchIndexVerse = {
  reference: string;
  text: string;
  sourceUrl?: string;
};

export type WatchIndexData = {
  updatedAt: string;
  score: number;
  previousScore: number;
  label: WatchIndexLabel;
  summary: string;
  briefingSlug: string;
  signals: WatchIndexSignal[];
  history: WatchIndexHistoryPoint[];
  verse: WatchIndexVerse;
};

const BANDS: { max: number; label: WatchIndexLabel }[] = [
  { max: 24, label: "Calm" },
  { max: 44, label: "Watchful" },
  { max: 64, label: "Elevated" },
  { max: 84, label: "High Alert" },
  { max: 100, label: "Critical" },
];

export function labelForScore(score: number): WatchIndexLabel {
  const clamped = Math.max(0, Math.min(100, Math.round(score)));
  for (const band of BANDS) {
    if (clamped <= band.max) return band.label;
  }
  return "Critical";
}

export function averageSignalScores(signals: Pick<WatchIndexSignal, "score">[]): number {
  if (signals.length === 0) return 0;
  const sum = signals.reduce((acc, signal) => acc + signal.score, 0);
  return Math.round(sum / signals.length);
}

export function sevenDayAverage(history: WatchIndexHistoryPoint[]): number {
  if (history.length === 0) return 0;
  const window = history.slice(-7);
  const sum = window.reduce((acc, point) => acc + point.score, 0);
  return Math.round(sum / window.length);
}

export function getWatchIndex(): WatchIndexData {
  const filePath = path.join(process.cwd(), "content", "watch-index.json");
  const raw = fs.readFileSync(filePath, "utf8");
  const data = JSON.parse(raw) as WatchIndexData;

  // Keep published JSON as the source of truth; derive display helpers only.
  return {
    ...data,
    score: Math.max(0, Math.min(100, Math.round(data.score))),
    previousScore: Math.max(0, Math.min(100, Math.round(data.previousScore))),
    label: data.label || labelForScore(data.score),
    signals: Array.isArray(data.signals) ? data.signals : [],
    history: Array.isArray(data.history) ? data.history.slice(-7) : [],
  };
}
