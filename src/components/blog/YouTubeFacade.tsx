"use client";

import { useId, useState } from "react";
import {
  youtubeEmbedUrl,
  youtubeThumbnailUrl,
  youtubeWatchUrl,
} from "@/lib/blog/youtube";

type Props = {
  videoId: string;
  title: string;
  caption?: string;
  priority?: boolean;
};

export function YouTubeFacade({
  videoId,
  title,
  caption,
  priority = false,
}: Props) {
  const [playing, setPlaying] = useState(false);
  const labelId = useId();
  const thumb = youtubeThumbnailUrl(videoId);
  const watchUrl = youtubeWatchUrl(videoId);

  return (
    <figure className="blog-video">
      <div className="blog-video-frame">
        {playing ? (
          <iframe
            title={title}
            src={youtubeEmbedUrl(videoId, true)}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
          />
        ) : (
          <button
            type="button"
            className="blog-video-facade"
            onClick={() => setPlaying(true)}
            aria-labelledby={labelId}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={thumb}
              alt=""
              width={480}
              height={360}
              loading={priority ? "eager" : "lazy"}
              decoding="async"
            />
            <span className="blog-video-play" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
                <path d="M8.5 6.8v10.4L18 12 8.5 6.8z" />
              </svg>
            </span>
            <span id={labelId} className="sr-only">
              Play video: {title}
            </span>
          </button>
        )}
      </div>
      {(caption || title) && (
        <figcaption className="blog-video-caption">
          <a href={watchUrl} target="_blank" rel="noopener noreferrer">
            {caption || title}
          </a>
        </figcaption>
      )}
    </figure>
  );
}
