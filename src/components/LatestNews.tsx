import Link from "next/link";
import { TopicPills } from "@/components/blog/BlogChrome";
import { displayBriefingTitle, formatBlogDate } from "@/lib/blog/format";
import { getAllPosts } from "@/lib/blog/posts";
import { getTopic } from "@/lib/blog/topics";
import type { BlogPost } from "@/lib/blog/types";

function briefingPosts(limit: number): BlogPost[] {
  return getAllPosts()
    .filter((post) => post.type === "briefing")
    .slice(0, limit);
}

function BriefingMeta({
  post,
  breaking = false,
}: {
  post: BlogPost;
  breaking?: boolean;
}) {
  const topicLabel = post.topics[0] ? getTopic(post.topics[0])?.label : undefined;
  return (
    <span className="home-card-meta">
      {breaking ? (
        <span className="home-badge home-badge-breaking">
          <span className="breaking-live-dot" aria-hidden="true" />
          Breaking News
        </span>
      ) : (
        <span className="home-badge">Briefing</span>
      )}
      {topicLabel ? (
        <>
          <span aria-hidden="true"> · </span>
          <span className="home-card-topic">{topicLabel}</span>
        </>
      ) : null}
      <span aria-hidden="true"> · </span>
      <time dateTime={post.datePublished}>
        {formatBlogDate(post.datePublished)}
      </time>
      <span aria-hidden="true"> · </span>
      <span>{post.readingMinutes} min read</span>
    </span>
  );
}

function LeadBriefingCard({ post }: { post: BlogPost }) {
  const headline = displayBriefingTitle(post.title);
  return (
    <article className="home-card home-card-lead">
      <Link href={`/blog/${post.slug}`} className="home-card-link home-card-link-lead">
        {post.coverImage ? (
          <span className="home-card-media home-card-media-lead">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={post.coverImage}
              alt={post.coverImageAlt || ""}
              width={960}
              height={540}
              loading="eager"
              decoding="async"
            />
            <span className="home-breaking-graphic" aria-hidden="true">
              <span className="breaking-live-dot" />
              <span className="home-breaking-graphic-text">BREAKING NEWS</span>
            </span>
            {post.hasVideo ? (
              <span className="home-media-pill">Video</span>
            ) : null}
          </span>
        ) : null}
        <span className="home-card-body home-card-body-lead">
          <BriefingMeta post={post} breaking />
          <h3>{headline}</h3>
          <p className="home-card-summary home-card-summary-lead">
            {post.description}
          </p>
          <span className="home-card-cta">Read &amp; Watch →</span>
        </span>
      </Link>
    </article>
  );
}

function BriefingCard({ post }: { post: BlogPost }) {
  return (
    <article className="home-card">
      <Link href={`/blog/${post.slug}`} className="home-card-link">
        {post.coverImage ? (
          <span className="home-card-media">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={post.coverImage}
              alt={post.coverImageAlt || ""}
              width={640}
              height={360}
              loading="lazy"
              decoding="async"
            />
            {post.hasVideo ? (
              <span className="home-media-pill">Video</span>
            ) : null}
          </span>
        ) : null}
        <span className="home-card-body">
          <BriefingMeta post={post} />
          <h3>{displayBriefingTitle(post.title)}</h3>
          <p className="home-card-summary">{post.description}</p>
        </span>
      </Link>
    </article>
  );
}

export function LatestNews() {
  // 1 lead + 6 recent briefings for a full-width lead + 2×3 dense grid.
  const briefings = briefingPosts(7);
  const [lead, ...recent] = briefings;

  return (
    <section
      className="home-section home-news"
      id="latest-news"
      aria-labelledby="home-news-title"
    >
      {/* Keep Hero "Discover the Truth" hash target working. */}
      <span id="presentation" className="sr-only" />
      <div className="home-section-inner">
        <header className="home-section-header">
          <div>
            <p className="home-label">Research desk</p>
            <h2 id="home-news-title">Latest News &amp; Briefings</h2>
          </div>
          <Link href="/blog" className="home-section-link">
            View all articles →
          </Link>
        </header>

        <TopicPills />

        {lead ? (
          <div className="home-news-layout">
            <LeadBriefingCard post={lead} />
            {recent.length > 0 ? (
              <div className="home-news-recent" aria-label="Recent briefings">
                {recent.slice(0, 6).map((post) => (
                  <BriefingCard key={post.slug} post={post} />
                ))}
              </div>
            ) : null}
          </div>
        ) : (
          <p className="home-empty">
            Daily research briefings will appear here as they are published.
          </p>
        )}
      </div>
    </section>
  );
}
