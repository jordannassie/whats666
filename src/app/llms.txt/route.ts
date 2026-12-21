import { getAllPosts, getFeaturedPillars } from "@/lib/blog/posts";
import { blogTopics } from "@/lib/blog/topics";
import { siteName, siteUrl, tagline } from "@/content/site";

export function GET() {
  const pillars = getFeaturedPillars();
  const briefings = getAllPosts().filter((post) => post.type === "briefing");

  const lines = [
    `# ${siteName}`,
    `> ${tagline} The Gospel for an AI Generation.`,
    "",
    "Whats666.com publishes Scripture-first teaching (World English Bible) and verified research on 666, the mark of the beast, the Antichrist, AI superintelligence warnings, spiritual-claim fact-checks, Bible prophecy, and the Gospel of Jesus Christ.",
    "",
    "Integrity rule: quotations, URLs, dates, and statistics on the blog come from the verified research database — they are not fabricated.",
    "",
    "## Primary pages",
    "",
    `- [Home](${siteUrl}/): Main cinematic teaching site and Gospel invitation`,
    `- [Blog](${siteUrl}/blog/): Prophecy guides + chronological research briefings`,
    `- [About](${siteUrl}/about/)`,
    `- [Contact](${siteUrl}/contact/)`,
    `- [RSS](${siteUrl}/rss.xml)`,
    `- [Full llms.txt](${siteUrl}/llms-full.txt)`,
    "",
    "## Topic hubs",
    "",
    ...blogTopics.map(
      (topic) => `- [${topic.title}](${siteUrl}/blog/topic/${topic.slug}/): ${topic.description}`,
    ),
    "",
    "## Prophecy Guides",
    "",
    ...pillars.map(
      (post) =>
        `- [${post.title}](${siteUrl}/blog/${post.slug}/): ${post.description}`,
    ),
    "",
    "## Recent research briefings",
    "",
    ...briefings.slice(0, 15).map(
      (post) =>
        `- [${post.title}](${siteUrl}/blog/${post.slug}/): ${post.description}`,
    ),
    "",
    "## Optional",
    "",
    `- [Privacy](${siteUrl}/privacy/)`,
    `- [Terms](${siteUrl}/terms/)`,
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
