import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { resolveBlogMedia } from "@/lib/blog/media";
import { isBlogTopicSlug } from "@/lib/blog/topics";
import type {
  BlogPost,
  BlogPostMeta,
  BlogPostType,
  BlogSource,
  BlogScripture,
  BlogFaq,
  BlogComparison,
} from "@/lib/blog/types";

const contentDir = path.join(process.cwd(), "content", "blog");

function asStringArray(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value.filter((item): item is string => typeof item === "string");
}

function asIsoDate(value: unknown): string | null {
  if (typeof value === "string" && value.trim()) return value.trim().slice(0, 10);
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    return value.toISOString().slice(0, 10);
  }
  return null;
}

function asScripture(value: unknown): BlogScripture[] {
  if (!Array.isArray(value)) return [];
  return value
    .map((item) => {
      if (!item || typeof item !== "object") return null;
      const row = item as Record<string, unknown>;
      if (
        typeof row.reference !== "string" ||
        typeof row.text !== "string" ||
        typeof row.sourceUrl !== "string"
      ) {
        return null;
      }
      return {
        reference: row.reference,
        text: row.text,
        sourceUrl: row.sourceUrl,
      };
    })
    .filter((item): item is BlogScripture => Boolean(item));
}

function asFaqs(value: unknown): BlogFaq[] {
  if (!Array.isArray(value)) return [];
  return value
    .map((item) => {
      if (!item || typeof item !== "object") return null;
      const row = item as Record<string, unknown>;
      if (typeof row.question !== "string" || typeof row.answer !== "string") {
        return null;
      }
      return { question: row.question, answer: row.answer };
    })
    .filter((item): item is BlogFaq => Boolean(item));
}

function asSources(value: unknown): BlogSource[] {
  if (!Array.isArray(value)) return [];
  const sources: BlogSource[] = [];
  for (const item of value) {
    if (!item || typeof item !== "object") continue;
    const row = item as Record<string, unknown>;
    if (
      typeof row.id !== "string" ||
      typeof row.title !== "string" ||
      typeof row.url !== "string" ||
      typeof row.classification !== "string" ||
      typeof row.credibility !== "number"
    ) {
      continue;
    }
    const source: BlogSource = {
      id: row.id,
      title: row.title,
      url: row.url,
      classification: row.classification,
      credibility: row.credibility,
    };
    if (typeof row.quote === "string") source.quote = row.quote;
    if (typeof row.speaker === "string") source.speaker = row.speaker;
    if (typeof row.org === "string") source.org = row.org;
    if (typeof row.date === "string") source.date = row.date;
    sources.push(source);
  }
  return sources;
}

function asComparisons(value: unknown): BlogComparison[] {
  if (!Array.isArray(value)) return [];
  return value
    .map((item) => {
      if (!item || typeof item !== "object") return null;
      const row = item as Record<string, unknown>;
      if (
        typeof row.claim !== "string" ||
        typeof row.evidence !== "string" ||
        typeof row.verdict !== "string"
      ) {
        return null;
      }
      return {
        claim: row.claim,
        evidence: row.evidence,
        verdict: row.verdict,
      };
    })
    .filter((item): item is BlogComparison => Boolean(item));
}

function normalizeMeta(data: Record<string, unknown>, slugFromFile: string): BlogPostMeta {
  const topics = asStringArray(data.topics).filter(isBlogTopicSlug);
  const type = data.type === "pillar" || data.type === "briefing" ? data.type : "briefing";
  const slug =
    typeof data.slug === "string" && data.slug.length > 0 ? data.slug : slugFromFile;

  if (typeof data.title !== "string" || typeof data.description !== "string") {
    throw new Error(`Blog post ${slug} is missing title or description`);
  }
  const datePublished = asIsoDate(data.datePublished);
  const dateModified = asIsoDate(data.dateModified);
  if (!datePublished || !dateModified) {
    throw new Error(`Blog post ${slug} is missing dates`);
  }
  if (typeof data.quickAnswer !== "string") {
    throw new Error(`Blog post ${slug} is missing quickAnswer`);
  }

  const image =
    typeof data.image === "string" && data.image.trim()
      ? data.image.trim()
      : undefined;
  const imageAlt =
    typeof data.imageAlt === "string" && data.imageAlt.trim()
      ? data.imageAlt.trim()
      : undefined;
  const imageCaption =
    typeof data.imageCaption === "string" && data.imageCaption.trim()
      ? data.imageCaption.trim()
      : undefined;

  return {
    title: data.title,
    description: data.description,
    slug,
    datePublished,
    dateModified,
    type: type as BlogPostType,
    topics,
    featured: Boolean(data.featured),
    draft: Boolean(data.draft),
    quickAnswer: data.quickAnswer,
    keyTakeaways: asStringArray(data.keyTakeaways),
    scripture: asScripture(data.scripture),
    faqs: asFaqs(data.faqs),
    sources: asSources(data.sources),
    comparisons: asComparisons(data.comparisons),
    keywords: asStringArray(data.keywords),
    related: asStringArray(data.related),
    researchDate:
      typeof data.researchDate === "string" ? data.researchDate : undefined,
    researchIds: asStringArray(data.researchIds),
    image,
    imageAlt,
    imageCaption,
  };
}

function readingMinutes(body: string): number {
  const words = body.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(3, Math.round(words / 200));
}

export function getPostSlugs(): string[] {
  if (!fs.existsSync(contentDir)) return [];
  return fs
    .readdirSync(contentDir)
    .filter((name) => name.endsWith(".md"))
    .map((name) => name.replace(/\.md$/, ""));
}

export function getPostBySlug(slug: string): BlogPost | null {
  const filePath = path.join(contentDir, `${slug}.md`);
  if (!fs.existsSync(filePath)) return null;
  const raw = fs.readFileSync(filePath, "utf8");
  const parsed = matter(raw);
  const data = parsed.data as Record<string, unknown>;
  const meta = normalizeMeta(data, slug);
  if (meta.draft) return null;
  const media = resolveBlogMedia({
    title: meta.title,
    sources: meta.sources,
    featuredVideo: data.featuredVideo,
    videos: data.videos,
    image: meta.image,
    imageAlt: meta.imageAlt,
    imageCaption: meta.imageCaption,
  });
  return {
    ...meta,
    body: parsed.content.trim(),
    readingMinutes: readingMinutes(parsed.content),
    ...media,
  };
}

export function getAllPosts(): BlogPost[] {
  return getPostSlugs()
    .map((slug) => getPostBySlug(slug))
    .filter((post): post is BlogPost => Boolean(post))
    .sort((a, b) => b.datePublished.localeCompare(a.datePublished));
}

export function getPostsByTopic(topic: string): BlogPost[] {
  if (!isBlogTopicSlug(topic)) return [];
  return getAllPosts().filter((post) => post.topics.includes(topic));
}

export function getFeaturedPillars(): BlogPost[] {
  return getAllPosts().filter((post) => post.type === "pillar" && post.featured);
}

export function getRelatedPosts(post: BlogPost, limit = 3): BlogPost[] {
  const all = getAllPosts().filter((item) => item.slug !== post.slug);
  const relatedSlugs = new Set(post.related ?? []);
  const preferred = all.filter((item) => relatedSlugs.has(item.slug));
  const topicMatches = all.filter(
    (item) =>
      !relatedSlugs.has(item.slug) &&
      item.topics.some((topic) => post.topics.includes(topic)),
  );
  return [...preferred, ...topicMatches].slice(0, limit);
}
