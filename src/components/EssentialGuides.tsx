import Link from "next/link";
import { formatBlogDate } from "@/lib/blog/format";
import { getAllPosts, getPostBySlug } from "@/lib/blog/posts";
import type { BlogPost } from "@/lib/blog/types";

/** Four evergreen prophecy guides featured on the homepage (`type: pillar` in frontmatter). */
const ESSENTIAL_GUIDE_SLUGS = [
  "what-is-666-in-the-bible-revelation-13-mark-of-the-beast",
  "who-is-the-antichrist-bible-prophecy-beast-system-ai",
  "could-artificial-superintelligence-cause-human-extinction",
  "did-ai-really-refuse-to-say-jesus-fact-check",
] as const;

/** Chapter IDs the header/footer/search still scroll to after Chapters was removed. */
const PRESERVED_CHAPTER_ANCHORS = [
  "rise",
  "warnings",
  "control",
  "deception",
  "antichrist",
  "beast",
  "war",
  "image",
  "mark",
  "counterfeit",
  "return",
  "featured",
] as const;

function loadEssentialGuides(): BlogPost[] {
  const fromSlugs = ESSENTIAL_GUIDE_SLUGS.map((slug) => getPostBySlug(slug)).filter(
    (post): post is BlogPost => Boolean(post),
  );
  if (fromSlugs.length === ESSENTIAL_GUIDE_SLUGS.length) return fromSlugs;

  const pillars = getAllPosts().filter((post) => post.type === "pillar");
  const seen = new Set(fromSlugs.map((post) => post.slug));
  for (const post of pillars) {
    if (seen.has(post.slug)) continue;
    fromSlugs.push(post);
    seen.add(post.slug);
    if (fromSlugs.length >= 4) break;
  }
  return fromSlugs.slice(0, 4);
}

function pillarCount(): number {
  return getAllPosts().filter((post) => post.type === "pillar").length;
}

export function EssentialGuides() {
  const guides = loadEssentialGuides();
  const totalPillars = pillarCount();

  return (
    <section
      className="home-section home-guides"
      aria-labelledby="home-guides-title"
    >
      <div className="home-section-inner">
        {/* Keep nav/search hash targets working without the old Chapters accordion. */}
        <div className="home-chapter-anchors" aria-hidden="true">
          {PRESERVED_CHAPTER_ANCHORS.map((id) => (
            <span key={id} id={id} className="home-anchor" />
          ))}
        </div>

        <header className="home-section-header">
          <div>
            <p className="home-label">Start here</p>
            <h2 id="home-guides-title">Prophecy Guides</h2>
            <p className="home-section-lead">
              Clear prophecy reading on 666, the Antichrist, AI warnings, and
              viral spiritual claims — grounded in Scripture and verified
              sources.
            </p>
          </div>
          <Link href="/blog" className="home-section-link">
            Browse all {totalPillars || 8} guides →
          </Link>
        </header>

        <div className="home-guides-grid">
          {guides.map((post) => (
            <article key={post.slug} className="home-card">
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
                  <span className="home-badge">Prophecy</span>
                  <h3>{post.title}</h3>
                  <p className="home-card-summary">{post.description}</p>
                  <p className="home-card-meta">
                    <time dateTime={post.datePublished}>
                      {formatBlogDate(post.datePublished)}
                    </time>
                    <span aria-hidden="true"> · </span>
                    <span>{post.readingMinutes} min read</span>
                  </p>
                </span>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
