import { Link } from 'react-router-dom';
import type { ReactNode } from 'react';

/** Renders plain text with optional markdown-style links: [label](/path) or [label](https://...). */
export function renderLinkedText(text: string): ReactNode[] {
  const pattern = /\[([^\]]+)\]\((https?:\/\/[^)\s]+|\/[^)\s]*)\)/g;
  const nodes: ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }

    const label = match[1];
    const href = match[2];
    if (href.startsWith('/')) {
      nodes.push(
        <Link key={`link-${key++}`} to={href} className="text-white underline underline-offset-2 hover:text-slate-200">
          {label}
        </Link>,
      );
    } else {
      nodes.push(
        <a
          key={`link-${key++}`}
          href={href}
          className="text-white underline underline-offset-2 hover:text-slate-200"
          target="_blank"
          rel="noopener noreferrer"
        >
          {label}
        </a>,
      );
    }

    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }

  return nodes.length > 0 ? nodes : [text];
}
