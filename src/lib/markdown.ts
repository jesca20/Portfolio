import { marked } from 'marked';

marked.use({ gfm: true, breaks: false });

function linkify(html: string): string {
  return html.replace(/<a href="([^"]+)"/g, (_match, href: string) => {
    if (/^https?:/i.test(href)) {
      return `<a href="${href}" target="_blank" rel="noopener noreferrer"`;
    }
    return `<a href="${href}"`;
  });
}

export function renderMarkdown(source: string | undefined): string {
  const text = source?.trim();
  if (!text) return '';
  return linkify(marked.parse(text, { async: false }) as string);
}

export function renderInline(source: string | undefined): string {
  const text = source?.replace(/\s+/g, ' ').trim();
  if (!text) return '';
  return linkify(marked.parseInline(text, { async: false }) as string);
}

export function plainText(source: string | undefined): string {
  return (source ?? '')
    .replace(/<[^>]+>/g, '')
    .replace(/\*\*/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}
