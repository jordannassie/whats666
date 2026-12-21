import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ComparisonTable,
  FaqSection,
  GospelInvite,
  JsonLd,
  KeyTakeaways,
  QuickAnswer,
  RelatedPosts,
  ScriptureBlocks,
  SourcesList,
  TopicPills,
} from "@/components/blog/BlogChrome";
import { renderMarkdown } from "@/lib/blog/markdown";
import {
  getPostBySlug,
  getPostSlugs,
  getRelatedPosts,
} from "@/lib/blog/posts";
import {
  blogPostingJsonLd,
  breadcrumbJsonLd,
  faqPageJsonLd,
} from "@/lib/blog/schema";
import { getTopic } from "@/lib/blog/topics";
import { siteName, siteUrl } from "@/content/site";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getPostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  const url = `${siteUrl}/blog/${post.slug}`;
  return {
    title: post.title,
    description: post.description,
    keywords: post.keywords,
    authors: [{ name: siteName, url: siteUrl }],
    alternates: { canonical: url },
    openGraph: {
      title: post.title,
      description: post.description,
      url,
      type: "article",
      publishedTime: post.datePublished,
      modifiedTime: post.dateModified,
      siteName,
      images: [{ url: "/images/og.jpg", width: 1200, height: 630, alt: post.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: ["/images/og.jpg"],
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  // Avoid clashing with the /blog/topic route segment if someone navigates oddly
  if (slug === "topic") notFound();
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const related = getRelatedPosts(post);
  const faqLd = faqPageJsonLd(post);
  const jsonLd = [
    blogPostingJsonLd(post),
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blog" },
      { name: post.title, path: `/blog/${post.slug}` },
    ]),
    ...(faqLd ? [faqLd] : []),
  ];

  return (
    <main id="content" className="blog-page blog-article">
      <JsonLd data={jsonLd} />
      <article className="blog-article-inner">
        <header className="blog-hero">
          <p className="kicker">
            {post.type === "pillar" ? "Pillar guide" : "Research briefing"}
            {post.researchDate ? ` · Researched ${post.researchDate}` : ""}
          </p>
          <h1>{post.title}</h1>
          <p className="blog-post-meta">
            <time dateTime={post.datePublished}>Published {post.datePublished}</time>
            <span aria-hidden="true"> · </span>
            <time dateTime={post.dateModified}>Updated {post.dateModified}</time>
            <span aria-hidden="true"> · </span>
            <span>{post.readingMinutes} min read</span>
          </p>
          <TopicPills active={post.topics[0]} />
          <p className="blog-topic-links">
            Topics:{" "}
            {post.topics.map((topicSlug, index) => {
              const topic = getTopic(topicSlug);
              return (
                <span key={topicSlug}>
                  {index > 0 ? ", " : ""}
                  <Link href={`/blog/topic/${topicSlug}`}>
                    {topic?.label || topicSlug}
                  </Link>
                </span>
              );
            })}
          </p>
        </header>

        <QuickAnswer text={post.quickAnswer} />
        <KeyTakeaways items={post.keyTakeaways} />
        <ScriptureBlocks items={post.scripture} />
        {post.comparisons && post.comparisons.length > 0 ? (
          <ComparisonTable rows={post.comparisons} />
        ) : null}

        <div className="blog-prose">{renderMarkdown(post.body)}</div>

        <FaqSection faqs={post.faqs} />
        <SourcesList sources={post.sources} />
        <GospelInvite />
        <RelatedPosts posts={related} />

        <p className="blog-back">
          <Link href="/blog">← All blog articles</Link>
        </p>
      </article>
    </main>
  );
}
