import Link from "next/link";
import { WatchIndexCopyLink } from "@/components/WatchIndexCopyLink";
import {
  getWatchIndex,
  sevenDayAverage,
  type WatchIndexData,
  type WatchIndexLabel,
} from "@/lib/watch-index";

const BAND_COLORS = [
  { from: 0, to: 24, color: "#34d399" }, // Calm — emerald
  { from: 25, to: 44, color: "#a3e635" }, // Watchful — lime-green
  { from: 45, to: 64, color: "#fbbf24" }, // Elevated — amber
  { from: 65, to: 84, color: "#f97316" }, // High Alert — orange
  { from: 85, to: 100, color: "#ef4444" }, // Critical — crimson
];

function bandColor(label: WatchIndexLabel): string {
  switch (label) {
    case "Calm":
      return BAND_COLORS[0].color;
    case "Watchful":
      return BAND_COLORS[1].color;
    case "Elevated":
      return BAND_COLORS[2].color;
    case "High Alert":
      return BAND_COLORS[3].color;
    case "Critical":
      return BAND_COLORS[4].color;
  }
}

function formatDelta(score: number, previous: number): string {
  const delta = score - previous;
  if (delta === 0) return "unchanged vs yesterday";
  const sign = delta > 0 ? "+" : "";
  return `${sign}${delta} vs yesterday`;
}

function formatShortDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return iso;
  const date = new Date(Date.UTC(y, m - 1, d));
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

/** Polar point on a semicircle opening upward (0° = right, 180° = left). */
function polar(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = (angleDeg * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy - r * Math.sin(rad),
  };
}

function arcPath(
  cx: number,
  cy: number,
  r: number,
  startScore: number,
  endScore: number,
) {
  // Score 0 → 180° (left), score 100 → 0° (right)
  const startAngle = 180 - (startScore / 100) * 180;
  const endAngle = 180 - (endScore / 100) * 180;
  const start = polar(cx, cy, r, startAngle);
  const end = polar(cx, cy, r, endAngle);
  const largeArc = Math.abs(endAngle - startAngle) > 180 ? 1 : 0;
  // Sweep clockwise in SVG y-down coords when going left→right on upward semicircle
  return `M ${start.x} ${start.y} A ${r} ${r} 0 ${largeArc} 1 ${end.x} ${end.y}`;
}

function WatchIndexGauge({ data }: { data: WatchIndexData }) {
  // Arc sits in the upper half; score lives in HTML below so the needle never
  // crosses the digits (Fear & Greed–style clarity).
  const cx = 160;
  const cy = 142;
  const r = 124;
  const trackR = 124;
  const needleAngle = 180 - (data.score / 100) * 180;
  const tip = polar(cx, cy, r - 14, needleAngle);
  const color = bandColor(data.label);
  const avg7 = sevenDayAverage(data.history);
  const delta = formatDelta(data.score, data.previousScore);

  const spark = data.history;
  const sparkW = 120;
  const sparkH = 26;
  const sparkMin = Math.min(...spark.map((p) => p.score), data.score - 5);
  const sparkMax = Math.max(...spark.map((p) => p.score), data.score + 5);
  const sparkRange = Math.max(sparkMax - sparkMin, 1);
  const sparkPoints = spark
    .map((point, i) => {
      const x = spark.length === 1 ? sparkW / 2 : (i / (spark.length - 1)) * sparkW;
      const y = sparkH - ((point.score - sparkMin) / sparkRange) * (sparkH - 4) - 2;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");

  return (
    <div className="watch-index-gauge">
      <svg
        className="watch-index-gauge-svg"
        viewBox="0 0 320 158"
        role="img"
        aria-label={`AI Superintelligence Watch Index score ${data.score} out of 100, ${data.label}`}
      >
        <defs>
          <linearGradient id="watch-index-glow" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#34d399" stopOpacity="0.18" />
            <stop offset="50%" stopColor="#fbbf24" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#ef4444" stopOpacity="0.18" />
          </linearGradient>
        </defs>

        <path
          d={arcPath(cx, cy, trackR + 8, 0, 100)}
          fill="none"
          stroke="url(#watch-index-glow)"
          strokeWidth="20"
          strokeLinecap="butt"
        />

        <path
          d={arcPath(cx, cy, trackR, 0, 100)}
          fill="none"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth="15"
          strokeLinecap="butt"
        />

        {BAND_COLORS.map((band) => (
          <path
            key={band.color}
            d={arcPath(cx, cy, trackR, band.from, band.to)}
            fill="none"
            stroke={band.color}
            strokeWidth="15"
            strokeLinecap="butt"
            opacity="0.95"
          />
        ))}

        {[0, 25, 45, 65, 85, 100].map((score) => {
          const a = 180 - (score / 100) * 180;
          const outer = polar(cx, cy, r + 9, a);
          const inner = polar(cx, cy, r - 7, a);
          return (
            <line
              key={score}
              x1={inner.x}
              y1={inner.y}
              x2={outer.x}
              y2={outer.y}
              stroke="rgba(255,255,255,0.22)"
              strokeWidth="1.5"
            />
          );
        })}

        <line
          x1={cx}
          y1={cy}
          x2={tip.x}
          y2={tip.y}
          stroke="#f4f4f5"
          strokeWidth="2.75"
          strokeLinecap="round"
        />
        <circle cx={cx} cy={cy} r="6.5" fill="#f4f4f5" />
        <circle cx={cx} cy={cy} r="3.25" fill={color} />
      </svg>

      <div className="watch-index-gauge-meta">
        <p className="watch-index-score-line" aria-hidden="true">
          <span className="watch-index-score-num">{data.score}</span>
          <span className="watch-index-score-den">/100</span>
        </p>
        <span
          className="watch-index-pill"
          style={{
            borderColor: `${color}66`,
            background: `${color}1f`,
            color,
          }}
        >
          {data.label}
        </span>
        <p className="watch-index-delta">
          {delta}
          <span aria-hidden="true"> · </span>
          7d avg {avg7}
        </p>
        {spark.length > 1 ? (
          <svg
            className="watch-index-spark"
            viewBox={`0 0 ${sparkW} ${sparkH}`}
            aria-hidden="true"
          >
            <polyline
              fill="none"
              stroke="rgba(212,240,138,0.55)"
              strokeWidth="1.75"
              strokeLinejoin="round"
              strokeLinecap="round"
              points={sparkPoints}
            />
          </svg>
        ) : null}
        <p className="watch-index-watermark">
          <time dateTime={data.updatedAt}>{formatShortDate(data.updatedAt)}</time>
          <span aria-hidden="true"> · </span>
          whats666.com
        </p>
      </div>
    </div>
  );
}

function SignalBar({
  name,
  score,
  note,
}: {
  name: string;
  score: number;
  note: string;
}) {
  const clamped = Math.max(0, Math.min(100, score));
  const fill =
    clamped <= 24
      ? BAND_COLORS[0].color
      : clamped <= 44
        ? BAND_COLORS[1].color
        : clamped <= 64
          ? BAND_COLORS[2].color
          : clamped <= 84
            ? BAND_COLORS[3].color
            : BAND_COLORS[4].color;

  return (
    <li className="watch-index-signal" title={note}>
      <div className="watch-index-signal-head">
        <span className="watch-index-signal-name">{name}</span>
        <span className="watch-index-signal-score">{clamped}</span>
      </div>
      <div
        className="watch-index-signal-track"
        role="meter"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={clamped}
        aria-label={`${name}: ${clamped} out of 100`}
      >
        <span
          className="watch-index-signal-fill"
          style={{ width: `${clamped}%`, background: fill }}
        />
      </div>
      <p className="watch-index-signal-note">{note}</p>
    </li>
  );
}

export function WatchIndexSection() {
  const data = getWatchIndex();
  const briefingHref = `/blog/${data.briefingSlug}`;

  return (
    <section
      className="home-section home-watch-index"
      id="watch-index"
      aria-labelledby="watch-index-title"
    >
      <div className="home-section-inner">
        <header className="home-section-header">
          <div>
            <p className="home-label">Daily research indicator</p>
            <h2 id="watch-index-title">AI Superintelligence Watch Index</h2>
            <p className="home-section-lead">
              A transparent 0–100 watchfulness gauge from verified research—not
              fear, not date-setting. Stay alert. Stay at peace.
            </p>
          </div>
          <Link href={briefingHref} className="home-section-link">
            Today&apos;s briefing →
          </Link>
        </header>

        <div className="watch-index-card">
          <WatchIndexGauge data={data} />

          <div className="watch-index-detail">
            <div className="watch-index-why">
              <h3>Why it moved today</h3>
              <p>
                {data.summary}{" "}
                <Link href={briefingHref} className="home-section-link">
                  Read the {formatShortDate(data.updatedAt)} briefing →
                </Link>
              </p>
            </div>

            <ul className="watch-index-signals" aria-label="Watch Index signals">
              {data.signals.map((signal) => (
                <SignalBar
                  key={signal.id}
                  name={signal.name}
                  score={signal.score}
                  note={signal.note}
                />
              ))}
            </ul>

            <footer className="watch-index-footer">
              <blockquote className="watch-index-verse">
                <p>&ldquo;{data.verse.text}&rdquo;</p>
                <cite>
                  {data.verse.sourceUrl ? (
                    <a
                      href={data.verse.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {data.verse.reference}
                    </a>
                  ) : (
                    data.verse.reference
                  )}
                </cite>
              </blockquote>

              <div className="watch-index-footer-actions">
                <details className="watch-index-how">
                  <summary>How it&apos;s scored</summary>
                  <p>
                    The headline score is the simple average of four
                    research pillars (AI Frontier Progress, Expert Warnings,
                    Digital Control Tech, Viral Spiritual Claims), each 0–100
                    and grounded only in verified daily briefing items. Bands:{" "}
                    Calm 0–24 · Watchful 25–44 · Elevated 45–64 · High Alert
                    65–84 · Critical 85–100. This is a transparent research
                    indicator for watchfulness—not a prophecy clock and never a
                    date.
                  </p>
                </details>
                <WatchIndexCopyLink />
              </div>
            </footer>
          </div>
        </div>
      </div>
    </section>
  );
}
