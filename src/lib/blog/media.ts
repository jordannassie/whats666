import {
  extractYouTubeId,
  youtubeThumbnailUrl,
  youtubeWatchUrl,
  type BlogVideo,
} from "@/lib/blog/youtube";
import type { BlogSource } from "@/lib/blog/types";

const MAX_EMBEDDED_VIDEOS = 3;

export type BlogMedia = {
  videos: BlogVideo[];
  featuredVideo: BlogVideo | null;
  coverImage: string | null;
  coverImageAlt: string | null;
  coverImageCaption: string | null;
  hasVideo: boolean;
};

function asVideoFromUnknown(
  value: unknown,
  fallbackTitle: string,
): BlogVideo | null {
  if (typeof value === "string") {
    const id = extractYouTubeId(value);
    if (!id) return null;
    return {
      id,
      title: fallbackTitle,
      url: youtubeWatchUrl(id),
    };
  }
  if (!value || typeof value !== "object") return null;
  const row = value as Record<string, unknown>;
  const url =
    typeof row.url === "string"
      ? row.url
      : typeof row.id === "string" && extractYouTubeId(row.id)
        ? youtubeWatchUrl(row.id)
        : typeof row.id === "string"
          ? `https://www.youtube.com/watch?v=${row.id}`
          : null;
  if (!url) return null;
  const id =
    (typeof row.id === "string" && /^[\w-]{11}$/.test(row.id) ? row.id : null) ||
    extractYouTubeId(url);
  if (!id) return null;
  const title =
    typeof row.title === "string" && row.title.trim()
      ? row.title.trim()
      : fallbackTitle;
  return {
    id,
    title,
    url: youtubeWatchUrl(id),
    sourceId: typeof row.sourceId === "string" ? row.sourceId : undefined,
  };
}

function videosFromSources(sources: BlogSource[]): BlogVideo[] {
  const seen = new Set<string>();
  const videos: BlogVideo[] = [];
  for (const source of sources) {
    const id = extractYouTubeId(source.url);
    if (!id || seen.has(id)) continue;
    seen.add(id);
    videos.push({
      id,
      title: source.title,
      url: youtubeWatchUrl(id),
      sourceId: source.id,
    });
  }
  return videos;
}

/**
 * Resolve cover image + playable videos for a post.
 * Priority: explicit frontmatter → verified YouTube sources.
 * Never invents URLs — only verified/optional fields and extractable YouTube IDs.
 */
export function resolveBlogMedia(input: {
  title: string;
  sources: BlogSource[];
  featuredVideo?: unknown;
  videos?: unknown;
  image?: unknown;
  imageAlt?: unknown;
  imageCaption?: unknown;
}): BlogMedia {
  const fromSources = videosFromSources(input.sources);
  const explicitFeatured = asVideoFromUnknown(
    input.featuredVideo,
    input.title,
  );

  const explicitList: BlogVideo[] = [];
  if (Array.isArray(input.videos)) {
    for (const item of input.videos) {
      const video = asVideoFromUnknown(item, input.title);
      if (video) explicitList.push(video);
    }
  }

  const merged: BlogVideo[] = [];
  const seen = new Set<string>();
  const push = (video: BlogVideo | null | undefined) => {
    if (!video || seen.has(video.id)) return;
    seen.add(video.id);
    merged.push(video);
  };

  push(explicitFeatured);
  for (const video of explicitList) push(video);
  for (const video of fromSources) push(video);

  const videos = merged.slice(0, MAX_EMBEDDED_VIDEOS);
  const featuredVideo = videos[0] ?? null;

  const explicitImage =
    typeof input.image === "string" && input.image.trim()
      ? input.image.trim()
      : null;
  const coverImage =
    explicitImage ||
    (featuredVideo ? youtubeThumbnailUrl(featuredVideo.id) : null);

  const coverImageAlt =
    typeof input.imageAlt === "string" && input.imageAlt.trim()
      ? input.imageAlt.trim()
      : featuredVideo
        ? featuredVideo.title
        : null;

  const coverImageCaption =
    typeof input.imageCaption === "string" && input.imageCaption.trim()
      ? input.imageCaption.trim()
      : null;

  return {
    videos,
    featuredVideo,
    coverImage,
    coverImageAlt,
    coverImageCaption,
    hasVideo: videos.length > 0,
  };
}
