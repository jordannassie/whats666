import Link from "next/link";
import { TopicPills } from "@/components/blog/BlogChrome";
import { formatBlogDate } from "@/lib/blog/format";
import { getAllPosts } from "@/lib/blog/posts";
import { getTopic } from "@/lib/blog/topics";
import type { BlogPost } from "@/lib/blog/types";

function briefingPosts(limit: number): BlogPost[] {
  return getAllPosts()
    .filter((post) => post.type === "briefing")
    .slice(0, limit);
}

function BriefingCard({
  post,
  featured = false,
}: {
  post: BlogPost;
  featured?: boolean;
}) {
  const topicLabel = post.topics[0] ? getTopic(post.topics[0])?.label : undefined;
  return (
    <article
      className={featured ? "home-card home-card-lead" : "home-card"}
    >
      <Link href={`/blog/${post.slug}`} className="home-card-link">
        {post.coverImage ? (
          <span className="home-card-media">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={post.coverImage}
              alt={post.coverImageAlt || ""}
              width={featured ? 960 : 640}
              height={featured ? 540 : 360}
              loading={featured ? "eager" : "lazy"}
              decoding="async"
            />
            {post.hasVideo ? (
              <span className="home-media-pill">Video</span>
            ) : null}
          </span>
        ) : null}
        <span className="home-card-body">
          <span className="home-card-meta">
            <span className="home-badge">Briefing</span>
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
          <h3>{post.title}</h3>
          <p className={featured ? "home-card-summary home-card-summary-lead" : "home-card-summary"}>
            {post.description}
          </p>
        </span>
      </Link>
    </article>
  );
}

export function LatestNews() {
  const briefings = briefingPosts(5);
  const [lead, ...recent] = briefings;

  return (
    <section
      className="home-section home-news"
      id="presentation"
      aria-labelledby="home-news-title"
    >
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
            <BriefingCard post={lead} featured />
            {recent.length > 0 ? (
              <div className="home-news-recent" aria-label="Recent briefings">
                {recent.slice(0, 4).map((post) => (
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
