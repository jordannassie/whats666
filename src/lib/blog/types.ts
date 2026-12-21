import type { BlogTopicSlug } from "@/lib/blog/topics";

export type EvidenceClassification =
  | "Verified factual evidence"
  | "Expert prediction"
  | "Documented AI behavior"
  | "Theological interpretation"
  | "Unverified claim"
  | "Speculation"
  | "Misleading or manipulated content"
  | "Personal testimony"
  | string;

export type BlogPostType = "pillar" | "briefing";

export type BlogScripture = {
  reference: string;
  text: string;
  sourceUrl: string;
};

export type BlogFaq = {
  question: string;
  answer: string;
};

export type BlogSource = {
  id: string;
  title: string;
  url: string;
  classification: EvidenceClassification;
  credibility: number;
  quote?: string;
  speaker?: string;
  org?: string;
  date?: string;
};

export type BlogComparison = {
  claim: string;
  evidence: string;
  verdict: string;
};

export type BlogPostMeta = {
  title: string;
  description: string;
  slug: string;
  datePublished: string;
  dateModified: string;
  type: BlogPostType;
  topics: BlogTopicSlug[];
  featured?: boolean;
  draft?: boolean;
  quickAnswer: string;
  keyTakeaways: string[];
  scripture: BlogScripture[];
  faqs: BlogFaq[];
  sources: BlogSource[];
  comparisons?: BlogComparison[];
  keywords: string[];
  related?: string[];
  researchDate?: string;
  researchIds?: string[];
};

export type BlogPost = BlogPostMeta & {
  body: string;
  readingMinutes: number;
};
