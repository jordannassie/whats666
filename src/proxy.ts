import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import blogSlugs from "@/generated/blog-slugs.json";
import { isBlogTopicSlug } from "@/lib/blog/topics";

/**
 * With Cache Components, unknown /blog/[slug] paths stream a PPR shell first.
 * On Netlify that resume path returns HTTP 500. Check a build-time slug list
 * in Proxy (no filesystem — Netlify middleware has no content/blog files)
 * and rewrite missing posts/topics to the not-found page with HTTP 404.
 */
const BLOG_SLUG_RESERVED = new Set(["topic", "rss.xml"]);
const KNOWN_BLOG_SLUGS = new Set(blogSlugs);

function notFound(request: NextRequest) {
  return NextResponse.rewrite(new URL("/_not-found", request.url), {
    status: 404,
  });
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const topicMatch = pathname.match(/^\/blog\/topic\/([^/]+)\/?$/);
  if (topicMatch) {
    const topic = decodeURIComponent(topicMatch[1]);
    if (!isBlogTopicSlug(topic)) return notFound(request);
    return NextResponse.next();
  }

  const postMatch = pathname.match(/^\/blog\/([^/]+)\/?$/);
  if (postMatch) {
    const slug = decodeURIComponent(postMatch[1]);
    if (BLOG_SLUG_RESERVED.has(slug)) return NextResponse.next();
    if (!KNOWN_BLOG_SLUGS.has(slug)) return notFound(request);
    return NextResponse.next();
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/blog/:slug", "/blog/topic/:topic"],
};
