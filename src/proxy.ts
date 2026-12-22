import fs from "node:fs";
import path from "node:path";
import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { isBlogTopicSlug } from "@/lib/blog/topics";

/**
 * With Cache Components, unknown /blog/[slug] paths stream a PPR shell first
 * (HTTP 200 soft-404 locally). On Netlify that resume path returns HTTP 500.
 * Validate existence in Proxy before the page renders so missing posts/topics
 * get a real 404. See Next.js loading.md "Status codes" + proxy.md.
 */
const BLOG_SLUG_RESERVED = new Set(["topic", "rss.xml"]);

function blogPostExists(slug: string): boolean | "unknown" {
  try {
    const dir = path.join(process.cwd(), "content", "blog");
    if (!fs.existsSync(dir)) return "unknown";
    return fs.existsSync(path.join(dir, `${slug}.md`));
  } catch {
    return "unknown";
  }
}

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
    const exists = blogPostExists(slug);
    if (exists === false) return notFound(request);
    return NextResponse.next();
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/blog/:slug", "/blog/topic/:topic"],
};
