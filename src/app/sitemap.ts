import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/blog/posts";
import { blogTopics } from "@/lib/blog/topics";
import { siteUrl } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = ["", "/about", "/contact", "/privacy", "/terms", "/blog"];
  const staticEntries: MetadataRoute.Sitemap = staticPaths.map((path) => ({
    url: `${siteUrl}${path}`,
    lastModified: new Date("2026-12-20"),
    changeFrequency: path === "" || path === "/blog" ? "daily" : "monthly",
    priority: path === "" ? 1 : path === "/blog" ? 0.9 : 0.5,
  }));

  const topicEntries: MetadataRoute.Sitemap = blogTopics.map((topic) => ({
    url: `${siteUrl}/blog/topic/${topic.slug}`,
    lastModified: new Date("2026-12-20"),
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const postEntries: MetadataRoute.Sitemap = getAllPosts().map((post) => ({
    url: `${siteUrl}/blog/${post.slug}`,
    lastModified: new Date(post.dateModified),
    changeFrequency: post.type === "pillar" ? "monthly" : "weekly",
    priority: post.type === "pillar" ? 0.85 : 0.7,
  }));

  return [...staticEntries, ...topicEntries, ...postEntries];
}
