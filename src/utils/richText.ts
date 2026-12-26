const ALLOWED_INLINE_STYLE_PROPS = new Set(['color', 'background-color', 'text-align']);
const SAFE_COLOR_RE =
  /^(#[0-9a-f]{3,8}|rgba?\(\s*\d{1,3}\s*,\s*\d{1,3}\s*,\s*\d{1,3}(?:\s*,\s*(?:0|1|0?\.\d+))?\s*\)|transparent|inherit|white|black|red|green|blue|yellow|orange|pink|purple|gray|grey)$/i;
const SAFE_ALIGN_RE = /^(left|center|right|justify)$/i;

export function escapeHtml(value: string): string {
  return (value || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function hasRichHtmlTags(input: string): boolean {
  if (!input) return false;
  return /<\/?(?:p|br|h[1-6]|strong|b|em|i|u|s|del|strike|blockquote|ul|ol|li|hr|a|img|span|div)\b[^>]*>/i.test(
    input
  );
}

export function sanitizeSafeUrl(raw: string, allowMailto = false): string | null {
  const trimmed = (raw || '').trim();
  if (!trimmed) return null;
  if (/^mailto:[^\s@]+@[^\s@]+\.[^\s@]+$/i.test(trimmed)) {
    return allowMailto ? trimmed : null;
  }
  const candidate =
    !/^[a-z][a-z0-9+.-]*:/i.test(trimmed) && /^[a-z0-9.-]+\.[a-z]{2,}(?:[/:?#]|$)/i.test(trimmed)
      ? `https://${trimmed}`
      : trimmed;
  try {
    const parsed = new URL(candidate);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

export function sanitizeInlineStyle(styleText: string): string {
  if (!styleText) return '';
  const safeParts: string[] = [];
  for (const decl of styleText.split(';')) {
    const idx = decl.indexOf(':');
    if (idx === -1) continue;
    const prop = decl.slice(0, idx).trim().toLowerCase();
    const val = decl.slice(idx + 1).trim();
    if (!ALLOWED_INLINE_STYLE_PROPS.has(prop)) continue;
    if (prop === 'text-align' && SAFE_ALIGN_RE.test(val)) {
      safeParts.push(`${prop}: ${val.toLowerCase()}`);
    } else if ((prop === 'color' || prop === 'background-color') && SAFE_COLOR_RE.test(val)) {
      safeParts.push(`${prop}: ${val}`);
    }
  }
  return safeParts.join('; ');
}

export function parseSafeStyleObject(styleText: string): Record<string, string> {
  const sanitized = sanitizeInlineStyle(styleText);
  const out: Record<string, string> = {};
  if (!sanitized) return out;
  for (const decl of sanitized.split(';')) {
    const idx = decl.indexOf(':');
    if (idx === -1) continue;
    const prop = decl.slice(0, idx).trim().toLowerCase();
    const val = decl.slice(idx + 1).trim();
    if (prop === 'color') out.color = val;
    else if (prop === 'background-color') out.backgroundColor = val;
    else if (prop === 'text-align') out.textAlign = val;
  }
  return out;
}

export function plainTextToHtml(text: string): string {
  const normalized = (text || '').replace(/\r\n/g, '\n').trim();
  if (!normalized) return '';
  return normalized
    .split(/\n{2,}/)
    .map((block) => `<p>${escapeHtml(block).replace(/\n/g, '<br>')}</p>`)
    .join('');
}

export function ensureEditorHtml(content: string): string {
  if (!content) return '';
  return hasRichHtmlTags(content) ? content : plainTextToHtml(content);
}

export function stripHtmlToText(input: string): string {
  if (!input) return '';
  return input
    .replace(/<br\s*\/?>/gi, ' ')
    .replace(/<\/(?:p|div|h[1-6]|li|blockquote)>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

export function countWords(input: string): number {
  const text = stripHtmlToText(input);
  if (!text) return 0;
  return text.split(/\s+/).filter(Boolean).length;
}

const SAFE_EDITOR_TAGS = new Set([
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
const DROP_EDITOR_TAGS = new Set(['script', 'style', 'iframe', 'object', 'embed', 'svg', 'math']);

function serializeSafeDomNode(node: ChildNode): string {
  if (node.nodeType === Node.TEXT_NODE) {
    return escapeHtml(node.textContent || '');
  }
  if (node.nodeType !== Node.ELEMENT_NODE) return '';

  const el = node as HTMLElement;
  const tag = el.tagName.toLowerCase();
  if (DROP_EDITOR_TAGS.has(tag)) return '';

  const inner = Array.from(el.childNodes).map(serializeSafeDomNode).join('');
  if (!SAFE_EDITOR_TAGS.has(tag)) return inner;

  if (tag === 'br') return '<br>';
  if (tag === 'hr') return '<hr>';

  const safeStyle = sanitizeInlineStyle(el.getAttribute('style') || '');
  const styleAttr = safeStyle ? ` style="${escapeHtml(safeStyle)}"` : '';

  if (tag === 'a') {
    const safeHref = sanitizeSafeUrl(el.getAttribute('href') || '', true);
    if (!safeHref) return inner;
    return `<a href="${escapeHtml(safeHref)}" target="_blank" rel="noopener noreferrer"${styleAttr}>${inner}</a>`;
  }
  if (tag === 'img') {
    const safeSrc = sanitizeSafeUrl(el.getAttribute('src') || '', false);
    if (!safeSrc) return '';
    const alt = escapeHtml((el.getAttribute('alt') || 'Ilustrasi artikel').slice(0, 180));
    return `<img src="${escapeHtml(safeSrc)}" alt="${alt}">`;
  }
  return `<${tag}${styleAttr}>${inner}</${tag}>`;
}

export function sanitizeRichHtml(rawHtml: string): string {
  if (!rawHtml) return '';
  if (typeof DOMParser === 'undefined') {
    return plainTextToHtml(stripHtmlToText(rawHtml));
  }
  const parser = new DOMParser();
  const doc = parser.parseFromString(rawHtml, 'text/html');
  return Array.from(doc.body.childNodes).map(serializeSafeDomNode).join('');
}
