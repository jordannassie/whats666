"use client";

import { useState } from "react";

const WATCH_INDEX_URL = "https://whats666.com/#watch-index";

export function WatchIndexCopyLink() {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(WATCH_INDEX_URL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback for older browsers / denied clipboard
      const input = document.createElement("input");
      input.value = WATCH_INDEX_URL;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  }

  return (
    <button
      type="button"
      className="watch-index-copy"
      onClick={handleCopy}
      aria-live="polite"
    >
      {copied ? "Copied" : "Copy link"}
    </button>
  );
}
