import React from 'react';
import katex from 'katex';

// Matches either markdown `[label](url)` links or inline LaTeX `$...$` (no leading/trailing whitespace).
const TOKEN_PATTERN =
  /\[([^\]]+)\]\((https?:\/\/[^\s)]+|\/[^\s)]*|#[^\s)]+)\)|(?<!\\)\$(?!\s)([^$\n]+?)(?<!\s)(?<!\\)\$/g;

interface RichTextProps {
  text: string;
}

const unescapeDollars = (segment: string) => segment.replace(/\\\$/g, '$');

/**
 * Renders plain text with inline markdown-style `[label](url)` hyperlinks
 * and inline LaTeX `$...$` expressions via KaTeX.
 */
export const RichText: React.FC<RichTextProps> = ({ text }) => {
  const regex = new RegExp(TOKEN_PATTERN.source, 'g');
  const nodes: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(unescapeDollars(text.slice(lastIndex, match.index)));
    }

    const [, linkLabel, linkUrl, mathExpr] = match;

    if (linkLabel !== undefined && linkUrl !== undefined) {
      const isExternal = linkUrl.startsWith('http://') || linkUrl.startsWith('https://');
      nodes.push(
        <a
          key={`${match.index}-${linkUrl}`}
          href={linkUrl}
          target={isExternal ? '_blank' : undefined}
          rel={isExternal ? 'noopener noreferrer' : undefined}
          className="font-medium text-cobalt underline decoration-cobalt/40 underline-offset-4 transition-colors hover:text-oxblood hover:decoration-oxblood dark:text-brass dark:decoration-brass/40 dark:hover:text-night-ink dark:hover:decoration-night-ink"
        >
          {linkLabel}
        </a>
      );
    } else if (mathExpr !== undefined) {
      const html = katex.renderToString(mathExpr, {
        throwOnError: false,
        displayMode: false,
        strict: false,
      });
      nodes.push(
        <span
          key={`math-${match.index}`}
          dangerouslySetInnerHTML={{ __html: html }}
        />
      );
    }

    lastIndex = regex.lastIndex;
  }

  if (lastIndex < text.length) {
    nodes.push(unescapeDollars(text.slice(lastIndex)));
  }

  return <>{nodes}</>;
};
