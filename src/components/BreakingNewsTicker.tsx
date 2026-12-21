import Link from "next/link";
import { displayBriefingTitle } from "@/lib/blog/format";
import { getAllPosts } from "@/lib/blog/posts";
import type { BlogPost } from "@/lib/blog/types";

function latestBriefings(limit: number): BlogPost[] {
  return getAllPosts()
    .filter((post) => post.type === "briefing")
    .slice(0, limit);
}

export function BreakingNewsTicker() {
  const posts = latestBriefings(8);
  if (posts.length === 0) return null;

  // Duplicate the sequence so the CSS marquee can loop seamlessly.
  const loop = [...posts, ...posts];

  return (
    <div
      className="breaking-ticker"
      role="region"
      aria-label="Breaking news headlines"
    >
      <div className="breaking-ticker-inner">
        <span className="breaking-ticker-badge" aria-hidden="true">
          <span className="breaking-live-dot" />
          <span className="breaking-ticker-badge-text">BREAKING</span>
        </span>
        <span className="sr-only">Breaking news:</span>

        <div className="breaking-ticker-viewport">
          <div className="breaking-ticker-track">
            {loop.map((post, index) => (
              <span
                className="breaking-ticker-item"
                key={`${post.slug}-${index}`}
                aria-hidden={index >= posts.length ? true : undefined}
              >
                <Link
                  href={`/blog/${post.slug}`}
                  className="breaking-ticker-link"
                  tabIndex={index >= posts.length ? -1 : undefined}
                >
                  {displayBriefingTitle(post.title)}
                </Link>
                <span className="breaking-ticker-sep" aria-hidden="true">
                  ·
                </span>
              </span>
            ))}
          </div>
        </div>

        <Link href="#latest-news" className="breaking-ticker-latest">
          Latest →
        </Link>
      </div>
    </div>
  );
}
