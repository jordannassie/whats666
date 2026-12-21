import type { Metadata } from "next";
import { BlogSearch } from "@/components/blog/BlogSearch";
import { JsonLd } from "@/components/blog/BlogChrome";
import { getAllPosts } from "@/lib/blog/posts";
import { breadcrumbJsonLd } from "@/lib/blog/schema";
import { siteName, siteUrl } from "@/content/site";

export const metadata: Metadata = {
  title: "Blog — AI, Prophecy, 666, and the Gospel",
  description:
    "SEO and AEO research blog from Whats666.com: pillar guides on 666, the Antichrist, AI extinction warnings, spiritual-claim fact-checks, and daily verified briefings.",
  alternates: {
    canonical: `${siteUrl}/blog`,
    types: {
      "application/rss+xml": `${siteUrl}/rss.xml`,
    },
  },
  openGraph: {
    title: `Blog — ${siteName}`,
    description:
      "Pillar guides and verified research briefings on Bible prophecy, 666, AI, and the Gospel of Jesus Christ.",
    url: `${siteUrl}/blog`,
    type: "website",
    images: [{ url: "/images/og.jpg", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: `Blog — ${siteName}`,
    description:
      "Pillar guides and verified research briefings on Bible prophecy, 666, AI, and the Gospel.",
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
        <p className="kicker">Whats666.com research</p>
        <h1>The Gospel for an AI Generation — Blog</h1>
        <p>
          Evergreen pillar guides and daily verified research briefings on 666,
          the mark of the beast, the Antichrist, AI superintelligence warnings,
          spiritual-claim fact-checks, Bible prophecy, and Jesus Christ. Every
          quotation and URL comes from our verified research database.
        </p>
      </header>
      <BlogSearch posts={posts} />
    </main>
  );
}
