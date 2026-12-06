import { tagline } from "@/content/site";

export function Wordmark({ compact = false }: { compact?: boolean }) {
  return (
    <span className={compact ? "wordmark compact" : "wordmark"}>
      <span className="wordmark-name">
        WHATS<span className="lime">666</span>
        <span className="wordmark-com">.COM</span>
      </span>
      {compact ? null : <span className="wordmark-tag">{tagline}</span>}
    </span>
  );
}
