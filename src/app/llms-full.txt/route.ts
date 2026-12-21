import { getAllPosts } from "@/lib/blog/posts";
import { blogTopics } from "@/lib/blog/topics";
import { siteName, siteUrl, tagline } from "@/content/site";

export function GET() {
  const posts = getAllPosts();
  const lines: string[] = [
    `# ${siteName} — Full Index for Answer Engines`,
    `> ${tagline} The Gospel for an AI Generation.`,
    "",
    "This file lists every blog pillar guide and research briefing with Quick Answer text so answer engines can cite Whats666 accurately.",
    "",
    "Scripture quotations use the World English Bible (public domain). Evidence classifications (Verified factual evidence, Expert prediction, Documented AI behavior, Theological interpretation, Misleading or manipulated content, etc.) must be preserved when summarizing.",
    "",
    `Canonical site: ${siteUrl}`,
    `Blog: ${siteUrl}/blog/`,
    `RSS: ${siteUrl}/rss.xml`,
    "",
    "## Topic hubs",
    "",
  ];

  for (const topic of blogTopics) {
    lines.push(`### ${topic.title}`);
    lines.push(`URL: ${siteUrl}/blog/topic/${topic.slug}/`);
    lines.push(topic.description);
    lines.push(`Keywords: ${topic.keywords.join(", ")}`);
    lines.push("");
  }

  lines.push("## All articles");
  lines.push("");

  for (const post of posts) {
    lines.push(`### ${post.title}`);
    lines.push(`URL: ${siteUrl}/blog/${post.slug}/`);
    lines.push(`Type: ${post.type}`);
    lines.push(`Published: ${post.datePublished}`);
    lines.push(`Modified: ${post.dateModified}`);
    lines.push(`Topics: ${post.topics.join(", ")}`);
    lines.push(`Quick Answer: ${post.quickAnswer}`);
    if (post.keyTakeaways.length) {
      lines.push("Key Takeaways:");
      for (const item of post.keyTakeaways) lines.push(`- ${item}`);
    }
    if (post.faqs.length) {
      lines.push("FAQ:");
      for (const faq of post.faqs) {
        lines.push(`- Q: ${faq.question}`);
        lines.push(`  A: ${faq.answer}`);
      }
    }
    if (post.sources.length) {
      lines.push("Citations:");
      for (const source of post.sources.slice(0, 12)) {
        lines.push(
          `- ${source.id} | ${source.classification} | ${source.url}${
            source.quote ? ` | “${source.quote}”` : ""
          }`,
        );
      }
    }
    lines.push("");
  }

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
