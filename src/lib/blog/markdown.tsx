import type { ReactNode } from "react";

function isExternalUrl(href: string): boolean {
  return /^https?:\/\//i.test(href);
}

function renderInline(text: string, keyPrefix: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  const pattern =
    /(\*\*[^*]+\*\*|\*[^*]+\*|\[([^\]]+)\]\(([^)\s]+)\))/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let part = 0;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }

    const token = match[0];
    const key = `${keyPrefix}-${part++}`;

    if (token.startsWith("**") && token.endsWith("**")) {
      nodes.push(<strong key={key}>{token.slice(2, -2)}</strong>);
    } else if (token.startsWith("*") && token.endsWith("*")) {
      nodes.push(<em key={key}>{token.slice(1, -1)}</em>);
    } else if (match[2] !== undefined && match[3] !== undefined) {
      const label = match[2];
      const href = match[3];
      if (isExternalUrl(href)) {
        nodes.push(
          <a
            key={key}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
          >
            {label}
          </a>,
        );
      } else {
        nodes.push(
          <a key={key} href={href}>
            {label}
          </a>,
        );
      }
    }

    lastIndex = match.index + token.length;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }

  return nodes.length > 0 ? nodes : [text];
}

function flushParagraph(
  lines: string[],
  key: string,
  out: ReactNode[],
): void {
  const text = lines.join(" ").trim();
  if (!text) return;
  out.push(<p key={key}>{renderInline(text, key)}</p>);
}

/**
 * Minimal server-safe markdown renderer for blog bodies.
 * Supports paragraphs, ##/### headings, **bold**, *italic*,
 * [links](url), multi-line blockquotes, and unordered lists.
 * Text is rendered as React children (HTML-escaped by React).
 */
export function renderMarkdown(markdown: string): ReactNode {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  const elements: ReactNode[] = [];
  let i = 0;
  let block = 0;

  while (i < lines.length) {
    const line = lines[i] ?? "";
    const trimmed = line.trim();

    if (!trimmed) {
      i += 1;
      continue;
    }

    if (trimmed.startsWith("### ")) {
      const text = trimmed.slice(4);
      elements.push(
        <h3 key={`h3-${block++}`}>{renderInline(text, `h3-${block}`)}</h3>,
      );
      i += 1;
      continue;
    }

    if (trimmed.startsWith("## ")) {
      const text = trimmed.slice(3);
      elements.push(
        <h2 key={`h2-${block++}`}>{renderInline(text, `h2-${block}`)}</h2>,
      );
      i += 1;
      continue;
    }

    if (trimmed.startsWith(">")) {
      const quoteLines: string[] = [];
      while (i < lines.length) {
        const current = (lines[i] ?? "").trim();
        if (!current.startsWith(">")) break;
        quoteLines.push(current.replace(/^>\s?/, ""));
        i += 1;
      }
      const key = `bq-${block++}`;
      elements.push(
        <blockquote key={key} className="blog-blockquote">
          {quoteLines.map((quoteLine, index) =>
            quoteLine.trim() ? (
              <p key={`${key}-p-${index}`}>
                {renderInline(quoteLine, `${key}-p-${index}`)}
              </p>
            ) : (
              <br key={`${key}-br-${index}`} />
            ),
          )}
        </blockquote>,
      );
      continue;
    }

    if (/^[-*]\s+/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length) {
        const current = (lines[i] ?? "").trim();
        if (!/^[-*]\s+/.test(current)) break;
        items.push(current.replace(/^[-*]\s+/, ""));
        i += 1;
      }
      const key = `ul-${block++}`;
      elements.push(
        <ul key={key} className="blog-list">
          {items.map((item, index) => (
            <li key={`${key}-li-${index}`}>
              {renderInline(item, `${key}-li-${index}`)}
            </li>
          ))}
        </ul>,
      );
      continue;
    }

    const paragraphLines: string[] = [];
    while (i < lines.length) {
      const current = lines[i] ?? "";
      const currentTrim = current.trim();
      if (!currentTrim) break;
      if (
        currentTrim.startsWith("## ") ||
        currentTrim.startsWith("### ") ||
        currentTrim.startsWith(">") ||
        /^[-*]\s+/.test(currentTrim)
      ) {
        break;
      }
      paragraphLines.push(currentTrim);
      i += 1;
    }
    flushParagraph(paragraphLines, `p-${block++}`, elements);
  }

  return <>{elements}</>;
}
