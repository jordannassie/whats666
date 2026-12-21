export type BlogVideo = {
  id: string;
  title: string;
  url: string;
  sourceId?: string;
};

const YOUTUBE_HOSTS = new Set([
  "youtube.com",
  "www.youtube.com",
  "m.youtube.com",
  "music.youtube.com",
  "youtu.be",
  "www.youtu.be",
]);

/** Extract a YouTube video ID from common verified URL shapes. */
export function extractYouTubeId(rawUrl: string): string | null {
  if (!rawUrl || typeof rawUrl !== "string") return null;
  let parsed: URL;
  try {
    parsed = new URL(rawUrl.trim());
  } catch {
    return null;
  }

  const host = parsed.hostname.toLowerCase();
  if (!YOUTUBE_HOSTS.has(host)) return null;

  if (host === "youtu.be" || host === "www.youtu.be") {
    const id = parsed.pathname.split("/").filter(Boolean)[0] ?? "";
    return isValidYouTubeId(id) ? id : null;
  }

  const path = parsed.pathname.replace(/\/+$/, "");
  if (path === "/watch") {
    const id = parsed.searchParams.get("v") ?? "";
    return isValidYouTubeId(id) ? id : null;
  }

  const shortMatch = path.match(/^\/(?:shorts|embed|live|v)\/([^/?#]+)$/i);
  if (shortMatch?.[1] && isValidYouTubeId(shortMatch[1])) {
    return shortMatch[1];
  }

  return null;
}

export function isValidYouTubeId(id: string): boolean {
  return /^[\w-]{11}$/.test(id);
}

export function youtubeWatchUrl(id: string): string {
  return `https://www.youtube.com/watch?v=${id}`;
}

export function youtubeThumbnailUrl(id: string): string {
  return `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
}

export function youtubeEmbedUrl(id: string, autoplay = false): string {
  const params = new URLSearchParams({
    rel: "0",
    modestbranding: "1",
  });
  if (autoplay) params.set("autoplay", "1");
  return `https://www.youtube-nocookie.com/embed/${id}?${params.toString()}`;
}

export function isYouTubeUrl(url: string): boolean {
  return extractYouTubeId(url) !== null;
}
