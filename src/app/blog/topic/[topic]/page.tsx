import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  JsonLd,
  PostCard,
  TopicPills,
} from "@/components/blog/BlogChrome";
import { getPostsByTopic } from "@/lib/blog/posts";
import { breadcrumbJsonLd } from "@/lib/blog/schema";
import {
  blogTopics,
  getTopic,
  isBlogTopicSlug,
} from "@/lib/blog/topics";
import { siteName, siteUrl } from "@/content/site";

type Props = {
  params: Promise<{ topic: string }>;
};

export function generateStaticParams() {
  return blogTopics.map((topic) => ({ topic: topic.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { topic: topicSlug } = await params;
  const topic = getTopic(topicSlug);
  if (!topic) return {};
  const url = `${siteUrl}/blog/topic/${topic.slug}`;
  return {
    title: topic.title,
    description: topic.description,
    keywords: topic.keywords,
    alternates: { canonical: url },
    openGraph: {
      title: `${topic.title} — ${siteName}`,
      description: topic.description,
      url,
      type: "website",
      images: [{ url: "/images/og.jpg", width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${topic.title} — ${siteName}`,
      description: topic.description,
      images: ["/images/og.jpg"],
    },
  };
}

export default async function BlogTopicPage({ params }: Props) {
  const { topic: topicSlug } = await params;
  if (!isBlogTopicSlug(topicSlug)) notFound();
  const topic = getTopic(topicSlug);
  if (!topic) notFound();

  const posts = getPostsByTopic(topic.slug);
  const pillars = posts.filter((post) => post.type === "pillar");
  const briefings = posts.filter((post) => post.type === "briefing");

  return (
    <main id="content" className="blog-page">
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
            { name: topic.label, path: `/blog/topic/${topic.slug}` },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: topic.title,
            description: topic.description,
            url: `${siteUrl}/blog/topic/${topic.slug}`,
            isPartOf: { "@type": "Blog", name: `${siteName} Blog`, url: `${siteUrl}/blog` },
          },
        ]}
      />
      <header className="blog-hero">
        <p className="blog-back">
          <Link href="/blog">← Back to Blog</Link>
        </p>
        <p className="blog-label">Topic</p>
        <h1>{topic.title}</h1>
        <p className="blog-lead">{topic.description}</p>
        <TopicPills active={topic.slug} />
      </header>

      {pillars.length > 0 ? (
        <section className="blog-index-section" aria-labelledby="topic-pillars">
          <h2 id="topic-pillars" className="blog-section-title">
            Prophecy Guides
          </h2>
          <div className="blog-card-grid">
            {pillars.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        </section>
      ) : null}

      <section className="blog-index-section" aria-labelledby="topic-briefings">
        <h2 id="topic-briefings" className="blog-section-title">
          Daily briefings
        </h2>
        {briefings.length > 0 ? (
          <div className="blog-card-list">
            {briefings.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        ) : (
          <p className="blog-empty">No briefings in this topic yet.</p>
        )}
      </section>
    </main>
  );
}
