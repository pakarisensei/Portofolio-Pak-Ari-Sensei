import React from 'react';
import {
  hasRichHtmlTags,
  parseSafeStyleObject,
  sanitizeSafeUrl,
} from '../utils/richText';

interface SafeRichTextProps {
  content: string;
  className?: string;
  style?: React.CSSProperties;
}

const ALLOWED_TAGS = new Set([
  'p',
  'br',
  'h2',
  'h3',
  'h4',
  'strong',
  'b',
  'em',
  'i',
  'u',
  's',
  'del',
  'strike',
  'blockquote',
  'ul',
  'ol',
  'li',
  'hr',
  'a',
  'img',
  'span',
  'div',
]);

const SKIP_TAGS = new Set(['script', 'style', 'iframe', 'object', 'embed', 'svg', 'math']);

function renderDomNode(node: ChildNode, key: string): React.ReactNode {
  if (node.nodeType === Node.TEXT_NODE) {
    return node.textContent;
  }
  if (node.nodeType !== Node.ELEMENT_NODE) {
    return null;
  }

  const el = node as HTMLElement;
  const tag = el.tagName.toLowerCase();
  if (SKIP_TAGS.has(tag)) return null;

  const children = Array.from(el.childNodes).map((child, idx) =>
    renderDomNode(child, `${key}-${idx}`)
  );

  if (!ALLOWED_TAGS.has(tag)) {
    return React.createElement(React.Fragment, { key }, ...children);
  }

  const safeStyle = parseSafeStyleObject(el.getAttribute('style') || '');

  if (tag === 'br') {
    return React.createElement('br', { key });
  }
  if (tag === 'hr') {
    return React.createElement('hr', {
      key,
      className: 'my-5 border-t border-sky-300/20',
    });
  }
  if (tag === 'a') {
    const safeHref = sanitizeSafeUrl(el.getAttribute('href') || '', true);
    if (!safeHref) {
      return React.createElement(React.Fragment, { key }, ...children);
    }
    return React.createElement(
      'a',
      {
        key,
        href: safeHref,
        target: '_blank',
        rel: 'noopener noreferrer',
        className:
          'text-sky-400 hover:text-sky-300 underline decoration-sky-400/60 underline-offset-2 font-semibold break-words',
        style: Object.keys(safeStyle).length ? safeStyle : undefined,
      },
      ...children
    );
  }
  if (tag === 'img') {
    const safeSrc = sanitizeSafeUrl(el.getAttribute('src') || '', false);
    if (!safeSrc) return null;
    const alt = (el.getAttribute('alt') || 'Ilustrasi artikel').slice(0, 180);
    return React.createElement(
      'figure',
      { key, className: 'my-4' },
      React.createElement('img', {
        src: safeSrc,
        alt,
        loading: 'lazy',
        className:
          'w-full max-h-[420px] object-cover rounded-2xl border border-white/10 shadow-md',
      }),
      alt && alt !== 'Ilustrasi artikel'
        ? React.createElement(
            'figcaption',
            {
              className: 'text-[11px] text-center mt-1.5 opacity-70 italic',
            },
            alt
          )
        : null
    );
  }

  const classMap: Record<string, string> = {
    h2: 'text-lg sm:text-xl font-extrabold font-grotesk mt-5 mb-2 leading-snug',
    h3: 'text-base sm:text-lg font-bold font-grotesk mt-4 mb-1.5 leading-snug',
    h4: 'text-sm sm:text-base font-bold mt-3 mb-1',
    p: 'mb-3 last:mb-0 leading-relaxed',
    blockquote:
      'my-4 pl-4 py-2 pr-3 border-l-4 border-sky-400/70 bg-sky-500/10 rounded-r-xl italic',
    ul: 'list-disc pl-6 my-3 space-y-1.5',
    ol: 'list-decimal pl-6 my-3 space-y-1.5',
    li: 'leading-relaxed',
    strong: 'font-extrabold',
    b: 'font-extrabold',
    em: 'italic',
    i: 'italic',
    u: 'underline underline-offset-2',
    s: 'line-through opacity-80',
    del: 'line-through opacity-80',
    strike: 'line-through opacity-80',
    div: 'mb-2 last:mb-0 leading-relaxed',
  };

  return React.createElement(
    tag,
    {
      key,
      className: classMap[tag] || undefined,
      style: Object.keys(safeStyle).length ? safeStyle : undefined,
    },
    ...children
  );
}

export const SafeRichText: React.FC<SafeRichTextProps> = ({
  content,
  className = '',
  style,
}) => {
  const safeContent = content || '';

  if (!hasRichHtmlTags(safeContent) || typeof DOMParser === 'undefined') {
    return (
      <div className={`whitespace-pre-line ${className}`} style={style}>
        {safeContent}
      </div>
    );
  }

  const parser = new DOMParser();
  const doc = parser.parseFromString(safeContent, 'text/html');
  const nodes = Array.from(doc.body.childNodes).map((node, idx) =>
    renderDomNode(node, `rt-${idx}`)
  );

  return (
    <div className={className} style={style}>
      {nodes}
    </div>
  );
};
