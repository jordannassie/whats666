export type BlogTopicSlug =
  | "666-mark-of-the-beast"
  | "antichrist-beast-system"
  | "ai-superintelligence-warnings"
  | "ai-spiritual-claims-fact-checks"
  | "bible-prophecy-end-times"
  | "gospel-return-of-jesus";

export type BlogTopic = {
  slug: BlogTopicSlug;
  label: string;
  title: string;
  description: string;
  keywords: string[];
};

export const blogTopics: BlogTopic[] = [
  {
    slug: "666-mark-of-the-beast",
    label: "666 & the Mark",
    title: "666, the Mark of the Beast, and Buying and Selling",
    description:
      "What Revelation 13 actually says about 666 and the mark of the beast, and how digital money and IDs relate without forcing the text.",
    keywords: [
      "666",
      "mark of the beast",
      "Revelation 13",
      "buy or sell",
      "CBDC",
      "digital ID",
    ],
  },
  {
    slug: "antichrist-beast-system",
    label: "Antichrist & Beast",
    title: "The Antichrist, the Beast System, and Global Authority",
    description:
      "Bible prophecy on the Antichrist and beast system, with careful distinctions between Scripture, interpretation, and modern technology.",
    keywords: [
      "Antichrist",
      "beast system",
      "Revelation 13",
      "man of lawlessness",
      "2 Thessalonians 2",
    ],
  },
  {
    slug: "ai-superintelligence-warnings",
    label: "AI Warnings",
    title: "AI Superintelligence Warnings from the People Building It",
    description:
      "Verified statements and expert predictions from AI researchers and lab leaders about extinction risk, control, and superintelligence timelines.",
    keywords: [
      "AI extinction risk",
      "superintelligence",
      "Geoffrey Hinton",
      "AI safety",
      "artificial superintelligence",
    ],
  },
  {
    slug: "ai-spiritual-claims-fact-checks",
    label: "AI Fact Checks",
    title: "AI Spiritual Claims Fact-Checked",
    description:
      "Fact-checks of viral Nora, Emma, and “demon AI” clips, plus documented AI deception research and how Scripture teaches us to test spirits.",
    keywords: [
      "AI won't say Jesus",
      "Nora AI",
      "Emma AI",
      "demon AI",
      "AI deception",
      "fact check",
    ],
  },
  {
    slug: "bible-prophecy-end-times",
    label: "End Times Prophecy",
    title: "End Times Bible Prophecy Explained",
    description:
      "Daniel, Matthew 24, 2 Thessalonians 2, and Revelation explained from the World English Bible with honest scholarly counterpoints.",
    keywords: [
      "end times",
      "Bible prophecy",
      "Matthew 24",
      "Daniel",
      "Revelation",
      "last days",
    ],
  },
  {
    slug: "gospel-return-of-jesus",
    label: "Gospel & Jesus",
    title: "The Gospel and the Return of Jesus Christ",
    description:
      "The good news of Jesus Christ for an AI generation: the cross, the empty tomb, and the promise that He is coming again.",
    keywords: [
      "Gospel",
      "Jesus Christ",
      "second coming",
      "salvation",
      "John 3:16",
      "return of Jesus",
    ],
  },
];

export function getTopic(slug: string): BlogTopic | undefined {
  return blogTopics.find((topic) => topic.slug === slug);
}

export function isBlogTopicSlug(value: string): value is BlogTopicSlug {
  return blogTopics.some((topic) => topic.slug === value);
}
