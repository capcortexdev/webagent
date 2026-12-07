import type { ReactNode } from "react";

interface ChatMarkdownProps {
  content: string;
}

function isSafeHref(url: string): boolean {
  return /^https?:\/\//i.test(url) || url.startsWith("/");
}

function renderInline(text: string, keyPrefix: string): ReactNode[] {
  // Matches: [label](url), **bold**, `code`, or bare https:// URLs
  const tokenRegex = /\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*|`([^`]+)`|(https?:\/\/[^\s)]+)/g;
  const nodes: ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let idx = 0;

  while ((match = tokenRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }

    const key = `${keyPrefix}-${idx++}`;
    if (match[1] && match[2]) {
      const label = match[1];
      const href = match[2];
      if (isSafeHref(href)) {
        nodes.push(
          <a
            key={key}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="ai-msg__link"
          >
            {label}
          </a>
        );
      } else {
        nodes.push(label);
      }
    } else if (match[3]) {
      nodes.push(<strong key={key}>{match[3]}</strong>);
    } else if (match[4]) {
      nodes.push(<code key={key} className="ai-msg__code">{match[4]}</code>);
    } else if (match[5]) {
      const href = match[5];
      nodes.push(
        <a
          key={key}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="ai-msg__link"
        >
          {href}
        </a>
      );
    }

    lastIndex = tokenRegex.lastIndex;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }

  return nodes;
}

export default function ChatMarkdown({ content }: ChatMarkdownProps) {
  const lines = content.replace(/\r\n/g, "\n").split("\n");
  const blocks: ReactNode[] = [];
  let listItems: string[] = [];
  let listType: "ul" | "ol" | null = null;

  const flushList = (keyIdx: number) => {
    if (!listType || listItems.length === 0) return;
    const items = listItems.map((item, i) => (
      <li key={`li-${keyIdx}-${i}`}>{renderInline(item, `li-${keyIdx}-${i}`)}</li>
    ));
    blocks.push(
      listType === "ul" ? (
        <ul key={`ul-${keyIdx}`} className="ai-msg__list">
          {items}
        </ul>
      ) : (
        <ol key={`ol-${keyIdx}`} className="ai-msg__list ai-msg__list--ordered">
          {items}
        </ol>
      )
    );
    listItems = [];
    listType = null;
  };

  lines.forEach((rawLine, i) => {
    const line = rawLine.trim();
    const ulMatch = line.match(/^[-*•]\s+(.+)$/);
    const olMatch = line.match(/^\d+\.\s+(.+)$/);

    if (ulMatch) {
      if (listType === "ol") flushList(i);
      listType = "ul";
      listItems.push(ulMatch[1]);
      return;
    }

    if (olMatch) {
      if (listType === "ul") flushList(i);
      listType = "ol";
      listItems.push(olMatch[1]);
      return;
    }

    flushList(i);

    if (!line) return;

    blocks.push(
      <p key={`p-${i}`} className="ai-msg__p">
        {renderInline(line, `p-${i}`)}
      </p>
    );
  });

  flushList(lines.length);

  return <div className="ai-msg__text">{blocks}</div>;
}
