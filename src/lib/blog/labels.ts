import type { BlogPostType } from "@/lib/blog/types";

/** User-facing badge for a post type. Internal frontmatter stays `pillar` | `briefing`. */
export function blogTypeBadge(type: BlogPostType): string {
  return type === "pillar" ? "Prophecy" : "Briefing";
}

/** User-facing article-line label (e.g. article meta). */
export function blogTypeLabel(type: BlogPostType): string {
  return type === "pillar" ? "Prophecy guide" : "Research briefing";
}

export const PROPHECY_GUIDES_HEADING = "Prophecy Guides";
export const PROPHECY_GUIDES_BLURB =
  "Prophecy guides and verified research briefings on 666, the mark of the beast, the Antichrist, AI warnings, Bible prophecy, and the Gospel of Jesus Christ.";
