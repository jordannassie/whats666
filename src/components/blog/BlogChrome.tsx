import Link from "next/link";
import { DecideButton } from "@/components/prayer";
import { blogTopics, type BlogTopic, type BlogTopicSlug } from "@/lib/blog/topics";
import type {
  BlogComparison,
  BlogFaq,
  BlogPost,
  BlogPostType,
  BlogScripture,
  BlogSource,
} from "@/lib/blog/types";

export function QuickAnswer({ text }: { text: string }) {
  return (
    <aside className="blog-quick-answer" aria-label="Quick answer">
      <p className="kicker">Quick answer</p>
      <p>{text}</p>
    </aside>
  );
}

export function KeyTakeaways({ items }: { items: string[] }) {
  if (items.length === 0) return null;
  return (
    <section className="blog-takeaways" aria-labelledby="blog-takeaways-title">
      <h2 id="blog-takeaways-title" className="blog-section-title">
        Key takeaways
      </h2>
      <ul>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}

export function ScriptureBlocks({ items }: { items: BlogScripture[] }) {
  if (items.length === 0) return null;
  return (
    <section className="blog-scripture-list" aria-label="Scripture">
      {items.map((item) => (
        <blockquote key={item.reference} className="scripture blog-scripture">
          <p>{item.text}</p>
          <cite>
            <a href={item.sourceUrl} target="_blank" rel="noopener noreferrer">
              {item.reference}
            </a>
          </cite>
        </blockquote>
      ))}
    </section>
  );
}

export function ComparisonTable({ rows }: { rows: BlogComparison[] }) {
  if (rows.length === 0) return null;
  return (
    <section className="blog-comparison" aria-labelledby="blog-comparison-title">
      <h2 id="blog-comparison-title" className="blog-section-title">
        Claim check
      </h2>
      <div className="blog-comparison-scroll">
        <table>
          <thead>
            <tr>
              <th scope="col">Claim</th>
              <th scope="col">Evidence</th>
              <th scope="col">Verdict</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={`${row.claim}-${row.verdict}`}>
                <td>{row.claim}</td>
                <td>{row.evidence}</td>
                <td>{row.verdict}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export function FaqSection({ faqs }: { faqs: BlogFaq[] }) {
  if (faqs.length === 0) return null;
  return (
    <section className="blog-faq" aria-labelledby="blog-faq-title">
      <h2 id="blog-faq-title" className="blog-section-title">
        Frequently asked questions
      </h2>
      {faqs.map((faq) => (
        <details key={faq.question} className="blog-faq-item">
          <summary>{faq.question}</summary>
          <p>{faq.answer}</p>
        </details>
      ))}
    </section>
  );
}

export function SourcesList({ sources }: { sources: BlogSource[] }) {
  if (sources.length === 0) return null;
  return (
    <section className="blog-sources" aria-labelledby="blog-sources-title">
      <h2 id="blog-sources-title" className="blog-section-title">
        Sources
      </h2>
      <ol>
        {sources.map((source) => (
          <li key={source.id} id={`source-${source.id}`}>
            <a href={source.url} target="_blank" rel="noopener noreferrer">
              {source.title}
            </a>
            <span className="blog-source-meta">
              {source.id} · {source.classification} · Credibility{" "}
              {source.credibility}/10
            </span>
            {source.quote ? (
              <blockquote className="blog-source-quote">{source.quote}</blockquote>
            ) : null}
          </li>
        ))}
      </ol>
    </section>
  );
}

export function GospelInvite() {
  return (
    <aside className="blog-gospel-invite" aria-labelledby="blog-gospel-invite-title">
      <p className="kicker">The hope</p>
      <h2 id="blog-gospel-invite-title" className="blog-section-title">
        Jesus still saves
      </h2>
      <p>
        Prophecy and headlines are not the end of the story. Read{" "}
        <Link href="/#gospel">the gospel</Link>, then make{" "}
        <Link href="/#decision">your decision</Link> before the world demands
        another lord.
      </p>
      <DecideButton className="angle-btn angle-btn-sm">
        I want to follow Jesus
      </DecideButton>
    </aside>
  );
}

type RelatedPostCard = {
  slug: string;
  title: string;
  description: string;
  type: BlogPostType;
};

export function RelatedPosts({ posts }: { posts: RelatedPostCard[] }) {
  if (posts.length === 0) return null;
  return (
    <section className="blog-related" aria-labelledby="blog-related-title">
      <h2 id="blog-related-title" className="blog-section-title">
        Related reading
      </h2>
      <ul className="blog-related-list">
        {posts.map((post) => (
          <li key={post.slug}>
            <Link href={`/blog/${post.slug}`} className="blog-post-card">
              <span className="kind">{post.type === "pillar" ? "Pillar" : "Briefing"}</span>
              <strong>{post.title}</strong>
              <span>{post.description}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function TopicPills({
  topics = blogTopics,
  active = "all",
}: {
  topics?: BlogTopic[];
  active?: BlogTopicSlug | "all";
}) {
  return (
    <nav className="blog-topic-pills" aria-label="Blog topics">
      <Link
        href="/blog"
        className={
          !active || active === "all"
            ? "blog-topic-pill is-active"
            : "blog-topic-pill"
        }
      >
        All
      </Link>
      {topics.map((topic) => (
        <Link
          key={topic.slug}
          href={`/blog/topic/${topic.slug}`}
          className={
            active === topic.slug
              ? "blog-topic-pill is-active"
              : "blog-topic-pill"
          }
        >
          {topic.label}
        </Link>
      ))}
    </nav>
  );
}

export function PostCard({
  post,
}: {
  post: Pick<
    BlogPost,
    "slug" | "title" | "description" | "type" | "datePublished" | "readingMinutes"
  >;
}) {
  return (
    <article className="blog-post-card-wrap">
      <Link href={`/blog/${post.slug}`} className="blog-post-card">
        <span className="kind">{post.type === "pillar" ? "Pillar" : "Briefing"}</span>
        <h2>{post.title}</h2>
        <p>{post.description}</p>
        <p className="blog-post-meta">
          <time dateTime={post.datePublished}>{post.datePublished}</time>
          <span aria-hidden="true"> · </span>
          <span>{post.readingMinutes} min read</span>
        </p>
      </Link>
    </article>
  );
}

export function JsonLd({ data }: { data: Record<string, unknown> | Record<string, unknown>[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
