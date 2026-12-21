"use client";

import { useDeferredValue, useMemo, useState } from "react";
import { PostCard, TopicPills } from "@/components/blog/BlogChrome";
import type { BlogPost } from "@/lib/blog/types";

type SearchPost = Pick<
  BlogPost,
  | "slug"
  | "title"
  | "description"
  | "type"
  | "datePublished"
  | "topics"
  | "readingMinutes"
  | "keywords"
  | "quickAnswer"
>;

export function BlogSearch({
  posts,
  initialQuery = "",
}: {
  posts: SearchPost[];
  initialQuery?: string;
}) {
  const [query, setQuery] = useState(initialQuery);
  const deferredQuery = useDeferredValue(query);

  const filtered = useMemo(() => {
    const needle = deferredQuery.trim().toLowerCase();
    if (!needle) return posts;
    return posts.filter((post) => {
      const haystack = [
        post.title,
        post.description,
        post.quickAnswer,
        post.keywords.join(" "),
        post.topics.join(" "),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(needle);
    });
  }, [posts, deferredQuery]);

  const pillars = filtered.filter((post) => post.type === "pillar");
  const briefings = filtered.filter((post) => post.type === "briefing");

  return (
    <div className="blog-search-shell">
      <div className="blog-toolbar">
        <label className="blog-search-label" htmlFor="blog-search">
          Search the blog
        </label>
        <input
          id="blog-search"
          className="blog-search-input"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search 666, Antichrist, AI warnings, Gospel…"
          autoComplete="off"
        />
        <TopicPills active="all" />
      </div>

      <p className="blog-result-count" aria-live="polite">
        {filtered.length} article{filtered.length === 1 ? "" : "s"}
        {deferredQuery.trim() ? ` matching “${deferredQuery.trim()}”` : ""}
      </p>

      {pillars.length > 0 ? (
        <section className="blog-index-section" aria-labelledby="pillars-title">
          <h2 id="pillars-title" className="blog-section-title">
            Pillar guides
          </h2>
          <div className="blog-card-grid">
            {pillars.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        </section>
      ) : null}

      <section className="blog-index-section" aria-labelledby="briefings-title">
        <h2 id="briefings-title" className="blog-section-title">
          Research briefings
        </h2>
        {briefings.length > 0 ? (
          <div className="blog-card-grid">
            {briefings.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        ) : (
          <p className="blog-empty">No matching research briefings.</p>
        )}
      </section>
    </div>
  );
}
