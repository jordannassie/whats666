/** Format an ISO date string (YYYY-MM-DD) as a readable short date. */
export function formatBlogDate(iso: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso.trim());
  if (!match) return iso;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (!year || !month || !day) return iso;
  const date = new Date(Date.UTC(year, month - 1, day));
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

/**
 * Strip the redundant briefing series prefix so UI surfaces show
 * punchy headlines (date already appears in adjacent meta).
 *
 * Examples:
 * - "AI & Prophecy Research Briefing — 2026-12-20: Headline" → "Headline"
 * - "Whats666 Foundation Research Briefing — December 6, 2026: Headline" → "Headline"
 */
export function displayBriefingTitle(title: string): string {
  const trimmed = title.trim();
  const match =
    /^(?:AI & Prophecy|Whats666 Foundation)\s+Research Briefing\s+[—–-]\s+[^:]+:\s*(.+)$/.exec(
      trimmed,
    );
  const headline = match?.[1]?.trim();
  return headline || trimmed;
}
