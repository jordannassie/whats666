import type { Metadata } from "next";
import { BlogSearch } from "@/components/blog/BlogSearch";
import { JsonLd } from "@/components/blog/BlogChrome";
import { getAllPosts } from "@/lib/blog/posts";
import { breadcrumbJsonLd } from "@/lib/blog/schema";
import { siteName, siteUrl } from "@/content/site";

export const metadata: Metadata = {
  title: "Blog — AI, Prophecy, 666, and the Gospel",
  description:
    "SEO and AEO research blog from Whats666.com: prophecy guides on 666, the Antichrist, AI extinction warnings, spiritual-claim fact-checks, and daily verified briefings.",
  alternates: {
    canonical: `${siteUrl}/blog`,
    types: {
      "application/rss+xml": `${siteUrl}/rss.xml`,
    },
  },
  openGraph: {
    title: `Blog — ${siteName}`,
    description:
      "Prophecy guides and verified research briefings on Bible prophecy, 666, AI, and the Gospel of Jesus Christ.",
    url: `${siteUrl}/blog`,
    type: "website",
    images: [{ url: "/images/og.jpg", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: `Blog — ${siteName}`,
    description:
      "Prophecy guides and verified research briefings on Bible prophecy, 666, AI, and the Gospel.",
    images: ["/images/og.jpg"],
  },
};

export default function BlogIndexPage() {
  const posts = getAllPosts().map((post) => ({
    slug: post.slug,
    title: post.title,
    description: post.description,
    type: post.type,
    datePublished: post.datePublished,
    topics: post.topics,
    readingMinutes: post.readingMinutes,
    keywords: post.keywords,
    quickAnswer: post.quickAnswer,
    coverImage: post.coverImage,
    coverImageAlt: post.coverImageAlt,
    hasVideo: post.hasVideo,
  }));

  return (
    <main id="content" className="blog-page">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
        ])}
      />
      <header className="blog-hero">
        <p className="blog-label">Research &amp; Guides</p>
        <h1>Whats666 Blog</h1>
        <p className="blog-lead">
          Prophecy guides and verified research briefings on 666, the mark of the
          beast, the Antichrist, AI warnings, Bible prophecy, and the Gospel of
          Jesus Christ.
        </p>
      </header>
      <BlogSearch posts={posts} />
    </main>
  );
}
