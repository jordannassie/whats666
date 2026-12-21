import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArticleLeadMedia,
  ComparisonTable,
  FaqSection,
  GospelInvite,
  JsonLd,
  KeyTakeaways,
  QuickAnswer,
  RelatedPosts,
  RelatedVideos,
  ScriptureBlocks,
  SourcesList,
  TopicPills,
} from "@/components/blog/BlogChrome";
import { formatBlogDate } from "@/lib/blog/format";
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
  const ogImage = post.coverImage || "/images/og.jpg";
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
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: post.coverImageAlt || post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: [ogImage],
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
        <header className="blog-hero blog-article-hero">
          <p className="blog-back">
            <Link href="/blog">← Back to Blog</Link>
          </p>
          <p className="blog-label">
            {post.type === "pillar" ? "Prophecy guide" : "Research briefing"}
            {post.researchDate
              ? ` · Researched ${formatBlogDate(post.researchDate)}`
              : ""}
          </p>
          <h1>{post.title}</h1>
          <p className="blog-post-meta">
            <time dateTime={post.datePublished}>
              {formatBlogDate(post.datePublished)}
            </time>
            <span aria-hidden="true"> · </span>
            <span>{post.readingMinutes} min read</span>
            <span aria-hidden="true"> · </span>
            <time dateTime={post.dateModified}>
              Updated {formatBlogDate(post.dateModified)}
            </time>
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

        <ArticleLeadMedia
          coverImage={post.coverImage}
          coverImageAlt={post.coverImageAlt}
          coverImageCaption={post.coverImageCaption}
          featuredVideo={post.featuredVideo}
        />

        <QuickAnswer text={post.quickAnswer} />
        <KeyTakeaways items={post.keyTakeaways} />
        <ScriptureBlocks items={post.scripture} />
        {post.comparisons && post.comparisons.length > 0 ? (
          <ComparisonTable rows={post.comparisons} />
        ) : null}

        <div className="blog-prose">{renderMarkdown(post.body)}</div>

        <RelatedVideos videos={post.videos} />
        <FaqSection faqs={post.faqs} />
        <SourcesList sources={post.sources} />
        <GospelInvite />
        <RelatedPosts
          posts={related.map((item) => ({
            slug: item.slug,
            title: item.title,
            description: item.description,
            type: item.type,
            coverImage: item.coverImage,
            hasVideo: item.hasVideo,
          }))}
        />

        <p className="blog-back blog-back-footer">
          <Link href="/blog">← All blog articles</Link>
        </p>
      </article>
    </main>
  );
}
