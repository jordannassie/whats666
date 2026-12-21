import { siteName, siteUrl } from "@/content/site";
import type { BlogPost } from "@/lib/blog/types";
import { getTopic } from "@/lib/blog/topics";

const publisher = {
  "@type": "Organization",
  name: siteName,
  url: siteUrl,
  logo: {
    "@type": "ImageObject",
    url: `${siteUrl}/images/og.jpg`,
  },
};

export function websiteOrganizationJsonLd() {
  return [
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: siteName,
      url: siteUrl,
      description:
        "It Was Foretold. What is 666, what is the mark of the beast, and why Jesus Christ is still the answer.",
      publisher,
      potentialAction: {
        "@type": "SearchAction",
        target: `${siteUrl}/blog?q={search_term_string}`,
        "query-input": "required name=search_term_string",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: siteName,
      url: siteUrl,
      description:
        "The Gospel for an AI Generation. Scripture from the World English Bible.",
      email: "jordannassie@gmail.com",
      sameAs: [],
    },
  ];
}

export function blogPostingJsonLd(post: BlogPost) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.datePublished,
    dateModified: post.dateModified,
    author: {
      "@type": "Organization",
      name: siteName,
      url: siteUrl,
    },
    publisher,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${siteUrl}/blog/${post.slug}`,
    },
    keywords: post.keywords.join(", "),
    about: post.topics.map((slug) => {
      const topic = getTopic(slug);
      return {
        "@type": "Thing",
        name: topic?.title || slug,
        url: `${siteUrl}/blog/topic/${slug}`,
      };
    }),
    citation: post.sources.map((source) => source.url),
    image: post.coverImage || `${siteUrl}/images/og.jpg`,
    inLanguage: "en",
    isAccessibleForFree: true,
    ...(post.featuredVideo
      ? {
          video: {
            "@type": "VideoObject",
            name: post.featuredVideo.title,
            embedUrl: `https://www.youtube-nocookie.com/embed/${post.featuredVideo.id}`,
            contentUrl: post.featuredVideo.url,
            thumbnailUrl: post.coverImage || undefined,
          },
        }
      : {}),
  };
}

export function faqPageJsonLd(post: BlogPost) {
  if (post.faqs.length === 0) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: post.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function breadcrumbJsonLd(
  items: { name: string; path: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${siteUrl}${item.path}`,
    })),
  };
}
